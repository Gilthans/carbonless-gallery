import { Router } from "express";
import type { Pool } from "pg";
import type { Config } from "../../config";
import { FinesRepo } from "../../db/fines";
import { LoansRepo } from "../../db/loans";
import { blocksBorrowing, quoteFine } from "../../fines/policy";
import { sumCents } from "../../util/money";

/**
 * Fines for the desk and for members: what a member owes (charged fines
 * and what their open loans would cost today), paying and waiving. Only
 * the desk waives; `req.staff` is set by the auth middleware.
 */
export function fineRoutes(db: Pool, rules: Config["fines"]): Router {
  const r = Router();
  const fines = new FinesRepo(db);
  const loans = new LoansRepo(db);

  r.get("/members/:id/fines", async (req, res) => {
    const memberId = req.params.id;
    const charged = await fines.unpaidFor(memberId);
    const open = await loans.openFor(memberId);
    const { rows: books } = await db.query(
      "SELECT id, replacement_cents FROM books WHERE id = ANY($1)",
      [open.map((l) => l.bookId)],
    );
    const cost = new Map(books.map((b) => [b.id as string, b.replacement_cents as number]));
    const accruing = open
      .map((loan) => ({
        loanId: loan.id,
        ...quoteFine(loan, { replacementCents: cost.get(loan.bookId) ?? 0 }, rules, new Date()),
      }))
      .filter((q) => q.amountCents > 0);
    const owedCents = sumCents(charged.map((f) => f.amountCents));
    res.json({
      charged,
      accruing,
      owedCents,
      blocked: blocksBorrowing(owedCents, rules),
    });
  });

  r.post("/fines/:id/pay", async (req, res) => {
    const fine = await fines.pay(req.params.id, new Date());
    if (!fine) {
      res.status(409).json({ error: "not payable: paid, waived or unknown" });
      return;
    }
    res.json(fine);
  });

  r.post("/fines/:id/waive", async (req, res) => {
    const staff = (req as { staff?: string }).staff;
    if (!staff) {
      res.status(403).json({ error: "only the desk can waive a fine" });
      return;
    }
    const fine = await fines.waive(req.params.id, staff);
    if (!fine) {
      res.status(409).json({ error: "not waivable: paid or unknown" });
      return;
    }
    res.json(fine);
  });

  return r;
}
