import type { Config } from "../config";
import type { Book, Loan } from "../db/schema";
import { daysOverdue } from "../util/dates";

export interface FineQuote {
  /** What the member owes for this loan if it came back today. */
  amountCents: number;
  /** Days counted: overdue days past the grace days. */
  days: number;
  /** The fine reached the cap: more days add nothing. */
  capped: boolean;
  /** Lost: overdue so long the book is charged as lost instead. */
  lost: boolean;
}

/** After this many overdue days a loan counts as lost. */
export const LOST_AFTER_DAYS = 60;

/**
 * The fine for a loan on `today`. Rules, in order:
 * 1. Nothing until the grace days have passed; then every overdue day
 *    counts, the grace days too (a loan 3 days late with 2 grace days pays 3).
 * 2. The fine stops at the cap.
 * 3. A loan overdue LOST_AFTER_DAYS or more is lost: the book's
 *    replacement cost, not the late fine (never both).
 * Returned books are quoted at their return day.
 */
export function quoteFine(
  loan: Loan,
  book: Pick<Book, "replacementCents">,
  rules: Config["fines"],
  today: Date,
): FineQuote {
  const until = loan.returnedAt ?? today;
  const overdue = daysOverdue(loan.dueAt, until);
  if (overdue <= rules.graceDays) {
    return { amountCents: 0, days: 0, capped: false, lost: false };
  }
  if (loan.returnedAt === null && overdue >= LOST_AFTER_DAYS) {
    return { amountCents: book.replacementCents, days: overdue, capped: false, lost: true };
  }
  const uncapped = overdue * rules.centsPerDay;
  const capped = uncapped >= rules.capCents;
  return {
    amountCents: capped ? rules.capCents : uncapped,
    days: overdue,
    capped,
    lost: false,
  };
}

/** A member with this much unpaid can't borrow until they pay. */
export function blocksBorrowing(unpaidCents: number, rules: Config["fines"]): boolean {
  return unpaidCents >= rules.capCents;
}
