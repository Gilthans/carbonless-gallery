import { Router } from "express";
import type { Pool } from "pg";
import { LoansRepo } from "../../db/loans";

export function loanRoutes(db: Pool): Router {
  const r = Router();
  const loans = new LoansRepo(db);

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
    res.json(returned);
  });

  return r;
}
