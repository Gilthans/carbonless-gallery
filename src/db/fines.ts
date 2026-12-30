import type { Pool } from "pg";
import type { Fine, ReminderSent } from "./schema";

const row = (r: Record<string, unknown>): Fine => ({
  id: r.id as string,
  loanId: r.loan_id as string,
  memberId: r.member_id as string,
  amountCents: r.amount_cents as number,
  reason: r.reason as Fine["reason"],
  chargedAt: r.charged_at as Date,
  paidAt: (r.paid_at as Date | null) ?? null,
  waivedBy: (r.waived_by as string | null) ?? null,
});

export class FinesRepo {
  constructor(private readonly db: Pool) {}

  /** Charges a fine; a second charge for the same loan and reason is a no-op. */
  async charge(fine: Pick<Fine, "loanId" | "memberId" | "amountCents" | "reason">): Promise<Fine | null> {
    if (fine.amountCents <= 0) return null;
    const { rows } = await this.db.query(
      "INSERT INTO fines (loan_id, member_id, amount_cents, reason) VALUES ($1, $2, $3, $4) " +
        "ON CONFLICT (loan_id, reason) DO NOTHING RETURNING *",
      [fine.loanId, fine.memberId, fine.amountCents, fine.reason],
    );
    return rows[0] ? row(rows[0]) : null;
  }

  async unpaidFor(memberId: string): Promise<Fine[]> {
    const { rows } = await this.db.query(
      "SELECT * FROM fines WHERE member_id = $1 AND paid_at IS NULL AND waived_by IS NULL ORDER BY charged_at",
      [memberId],
    );
    return rows.map(row);
  }

  async pay(id: string, at: Date): Promise<Fine | null> {
    const { rows } = await this.db.query(
      "UPDATE fines SET paid_at = $2 WHERE id = $1 AND paid_at IS NULL AND waived_by IS NULL RETURNING *",
      [id, at],
    );
    return rows[0] ? row(rows[0]) : null;
  }

  async waive(id: string, by: string): Promise<Fine | null> {
    const { rows } = await this.db.query(
      "UPDATE fines SET waived_by = $2 WHERE id = $1 AND paid_at IS NULL RETURNING *",
      [id, by],
    );
    return rows[0] ? row(rows[0]) : null;
  }

  async remindersSent(loanId: string): Promise<ReminderSent["kind"][]> {
    const { rows } = await this.db.query("SELECT kind FROM reminders_sent WHERE loan_id = $1", [loanId]);
    return rows.map((r) => r.kind as ReminderSent["kind"]);
  }

  /** Records a reminder; false when it had already been sent. */
  async recordReminder(loanId: string, kind: ReminderSent["kind"]): Promise<boolean> {
    const { rowCount } = await this.db.query(
      "INSERT INTO reminders_sent (loan_id, kind) VALUES ($1, $2) ON CONFLICT DO NOTHING",
      [loanId, kind],
    );
    return rowCount === 1;
  }
}
