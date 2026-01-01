import { useEffect, useState } from "react";
import type { Loan } from "../db/schema";
import { formatDay } from "../util/dates";
import { getLoans, returnLoan } from "./api";

export function LoanList({ memberId }: { memberId: string }) {
  const [loans, setLoans] = useState<Loan[] | null>(null);

  useEffect(() => {
    getLoans(memberId).then(setLoans);
  }, [memberId]);

  if (loans === null) return <p aria-busy="true">Loading loans…</p>;
  if (loans.length === 0) return <p>No books on loan.</p>;

  return (
    <ul className="loans">
      {loans.map((loan) => {
        return (
          <li key={loan.id}>
            <span className="due">Due {formatDay(loan.dueAt)}</span>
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
