import type { Pool } from "pg";
import type { Loan } from "./schema";

const row = (r: Record<string, unknown>): Loan => ({
  id: r.id as string,
  bookId: r.book_id as string,
  memberId: r.member_id as string,
  borrowedAt: r.borrowed_at as Date,
  dueAt: r.due_at as Date,
  returnedAt: (r.returned_at as Date | null) ?? null,
});

export class LoansRepo {
  constructor(private readonly db: Pool) {}

  async find(id: string): Promise<Loan | null> {
    const { rows } = await this.db.query("SELECT * FROM loans WHERE id = $1", [id]);
    return rows[0] ? row(rows[0]) : null;
  }

  async openFor(memberId: string): Promise<Loan[]> {
    const { rows } = await this.db.query(
      "SELECT * FROM loans WHERE member_id = $1 AND returned_at IS NULL ORDER BY due_at",
      [memberId],
    );
    return rows.map(row);
  }

  async open(): Promise<Loan[]> {
    const { rows } = await this.db.query(
      "SELECT * FROM loans WHERE returned_at IS NULL ORDER BY due_at",
    );
    return rows.map(row);
  }

  async markReturned(id: string, at: Date): Promise<Loan> {
    const { rows } = await this.db.query(
      "UPDATE loans SET returned_at = $2 WHERE id = $1 RETURNING *",
      [id, at],
    );
    return row(rows[0]);
  }
}
