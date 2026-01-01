export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string | null;
  replacementCents: number;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  joinedAt: Date;
}

export interface Loan {
  id: string;
  bookId: string;
  memberId: string;
  borrowedAt: Date;
  dueAt: Date;
  returnedAt: Date | null;
}

/** A fine on a loan: charged once it is returned late, or written off. */
export interface Fine {
  id: string;
  loanId: string;
  memberId: string;
  amountCents: number;
  reason: "late" | "lost";
  chargedAt: Date;
  paidAt: Date | null;
  waivedBy: string | null;
}

/** Which reminders a loan has had, so none goes out twice. */
export interface ReminderSent {
  loanId: string;
  kind: "due-soon" | "overdue" | "final";
  sentAt: Date;
}
