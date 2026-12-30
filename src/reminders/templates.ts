import type { Book, Loan, Member } from "../db/schema";
import { formatCents } from "../util/money";
import { formatDay } from "../util/dates";

export type LetterKind = "due-soon" | "overdue" | "final";

export interface Letter {
  kind: LetterKind | "digest";
  subject: string;
  text: string;
  html: string;
}

export const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** What a letter of each kind says about a book due on `due`, and its subject. */
export function sentence(kind: LetterKind, title: string, due: string): [string, string] {
  switch (kind) {
    case "due-soon":
      return ["is due back on " + due + ".", "Due soon: " + title];
    case "overdue":
      return ["was due back on " + due + ".", "Overdue: " + title];
    case "final":
      return ["was due back on " + due + " and will soon be charged as lost.", "Final notice: " + title];
  }
}

/**
 * A reminder letter. The text is the letter; the HTML is the same words
 * with the book's title in bold and a link to the member's loans. Every
 * name and title is escaped: they come from members and the catalogue.
 */
export function letter(
  kind: LetterKind,
  member: Pick<Member, "name">,
  book: Pick<Book, "title">,
  loan: Pick<Loan, "dueAt">,
  fineCents: number,
  loansUrl: string,
): Letter {
  const [what, subject] = sentence(kind, book.title, formatDay(loan.dueAt));
  const fine = fineCents > 0 ? " The fine so far is " + formatCents(fineCents) + "." : "";
  const text =
    "Hi " + member.name + ",\n\n" +
    '"' + book.title + '" ' + what + fine + "\n\n" +
    "Your loans: " + loansUrl + "\n";
  const html =
    "<p>Hi " + escapeHtml(member.name) + ",</p>" +
    "<p><b>" + escapeHtml(book.title) + "</b> " + escapeHtml(what + fine) + "</p>" +
    '<p><a href="' + escapeHtml(loansUrl) + '">Your loans</a></p>';
  return { kind, subject, text, html };
}
