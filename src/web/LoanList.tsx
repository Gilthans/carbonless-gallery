import { useEffect, useState } from "react";
import type { Loan } from "../db/schema";
import { formatDay } from "../util/dates";
import { formatCents } from "../util/money";
import { getLoans, returnLoan, type MemberFines } from "./api";

export function LoanList({ memberId, fines }: { memberId: string; fines: MemberFines | null }) {
  const [loans, setLoans] = useState<Loan[] | null>(null);

  useEffect(() => {
    getLoans(memberId).then(setLoans);
  }, [memberId]);

  if (loans === null) return <p aria-busy="true">Loading loans…</p>;
  if (loans.length === 0) return <p>No books on loan.</p>;

  return (
    <ul className="loans">
      {loans.map((loan) => {
        const accruing = fines?.accruing.find((a) => a.loanId === loan.id);
        return (
          <li key={loan.id}>
            <span className="due">Due {formatDay(loan.dueAt)}</span>
            {accruing && (
              <span className={accruing.lost ? "badge lost" : "badge overdue"}>
                {accruing.lost ? "Lost" : accruing.days + " days late"} · {formatCents(accruing.amountCents)}
              </span>
            )}
            <button
              type="button"
              onClick={async () => {
                await returnLoan(loan.id);
                setLoans(loans.filter((l) => l.id !== loan.id));
              }}
            >
              Return
            </button>
          </li>
        );
      })}
    </ul>
  );
}
