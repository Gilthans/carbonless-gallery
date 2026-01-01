import { Router } from "express";
import type { Pool } from "pg";
import type { Config } from "../../config";
import { FinesRepo } from "../../db/fines";
import { LoansRepo } from "../../db/loans";
import { quoteFine } from "../../fines/policy";

export function loanRoutes(db: Pool, rules: Config["fines"]): Router {
  const r = Router();
  const loans = new LoansRepo(db);
  const fines = new FinesRepo(db);

  r.get("/members/:id/loans", async (req, res) => {
    res.json(await loans.openFor(req.params.id));
  });

  r.post("/loans/:id/return", async (req, res) => {
    const loan = await loans.find(req.params.id);
    if (!loan) {
      res.status(404).json({ error: "no such loan" });
      return;
    }
    if (loan.returnedAt) {
      res.status(409).json({ error: "already returned" });
      return;
    }
    const returned = await loans.markReturned(loan.id, new Date());
    const { rows } = await db.query("SELECT replacement_cents FROM books WHERE id = $1", [loan.bookId]);
    const quote = quoteFine(returned, { replacementCents: rows[0].replacement_cents }, rules, new Date());
    const fine = await fines.charge({
      loanId: loan.id,
      memberId: loan.memberId,
      amountCents: quote.amountCents,
      reason: "late",
    });
    res.json({ ...returned, fine });
  });

  return r;
}
