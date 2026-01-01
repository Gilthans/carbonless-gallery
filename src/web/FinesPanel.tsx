import { useEffect, useState } from "react";
import { formatCents } from "../util/money";
import { getFines, type MemberFines, payFine } from "./api";
import { LoanList } from "./LoanList";

/**
 * A member's page: what they owe (charged fines they can pay here), what
 * their open loans are accruing, and the loans themselves. A member at the
 * cap sees why they can't borrow.
 */
export function MemberPage({ memberId }: { memberId: string }) {
  const [fines, setFines] = useState<MemberFines | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    getFines(memberId).then(setFines, (e: Error) => setError(e.message));
  };
  useEffect(load, [memberId]);

  return (
    <main>
      <FinesPanel fines={fines} error={error} onPay={async (id) => {
        await payFine(id);
        load();
      }} />
      <LoanList memberId={memberId} fines={fines} />
    </main>
  );
}

export function FinesPanel({
  fines,
  error,
  onPay,
}: {
  fines: MemberFines | null;
  error: string | null;
  onPay: (fineId: string) => Promise<void>;
}) {
  if (error) return <p role="alert">Fines couldn't be loaded: {error}</p>;
  if (fines === null) return <p aria-busy="true">Loading fines…</p>;
  const accruingCents = fines.accruing.reduce((sum, a) => sum + a.amountCents, 0);
  if (fines.charged.length === 0 && accruingCents === 0) return null;

  return (
    <section className="fines" aria-label="Fines">
      <h2>You owe {formatCents(fines.owedCents)}</h2>
      {fines.blocked && (
        <p className="blocked">Pay what you owe to borrow again.</p>
      )}
      {fines.charged.length > 0 && (
        <ul>
          {fines.charged.map((fine) => (
            <li key={fine.id}>
              {fine.reason === "lost" ? "Lost book" : "Late return"} · {formatCents(fine.amountCents)}
              <button type="button" onClick={() => onPay(fine.id)}>
                Pay
              </button>
            </li>
          ))}
        </ul>
      )}
      {accruingCents > 0 && (
        <p className="accruing">
          Your late books add {formatCents(accruingCents)} if you bring them back today.
        </p>
      )}
    </section>
  );
}
