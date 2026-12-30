import type { Book, Loan, Member } from "../db/schema";
import { formatDay } from "../util/dates";
import { formatCents, sumCents } from "../util/money";
import { escapeHtml, type Letter, type LetterKind, sentence } from "./templates";

export interface DigestItem {
  kind: LetterKind;
  book: Pick<Book, "title">;
  loan: Pick<Loan, "dueAt">;
  fineCents: number;
}

/** Final notices first, then overdue books, then the ones due soon. */
const ORDER: Record<LetterKind, number> = { final: 0, overdue: 1, "due-soon": 2 };

/**
 * One letter for every reminder a member has today, for members who asked
 * for a digest. Its subject says the most urgent thing in it; its body
 * lists each book with what a single letter would have said, and the
 * fines together.
 */
export function digestLetter(member: Pick<Member, "name">, items: readonly DigestItem[], loansUrl: string): Letter {
  if (items.length === 0) throw new Error("a digest needs at least one reminder");
  const sorted = [...items].sort(
    (a, b) => ORDER[a.kind] - ORDER[b.kind] || a.loan.dueAt.getTime() - b.loan.dueAt.getTime(),
  );
  const lines = sorted.map((item) => {
    const [what] = sentence(item.kind, item.book.title, formatDay(item.loan.dueAt));
    return { title: item.book.title, what };
  });
  const finals = sorted.filter((i) => i.kind === "final").length;
  const subject =
    finals > 0
      ? "Final notice: " + finals + (finals === 1 ? " book" : " books") + " about to be charged as lost"
      : items.length + " library books need you";
  const fineCents = sumCents(sorted.map((i) => i.fineCents));
  const fine = fineCents > 0 ? "Fines so far: " + formatCents(fineCents) + "." : "";
  const text =
    "Hi " + member.name + ",\n\n" +
    lines.map((l) => '- "' + l.title + '" ' + l.what).join("\n") + "\n\n" +
    (fine ? fine + "\n\n" : "") +
    "Your loans: " + loansUrl + "\n";
  const html =
    "<p>Hi " + escapeHtml(member.name) + ",</p><ul>" +
    lines.map((l) => "<li><b>" + escapeHtml(l.title) + "</b> " + escapeHtml(l.what) + "</li>").join("") +
    "</ul>" +
    (fine ? "<p>" + escapeHtml(fine) + "</p>" : "") +
    '<p><a href="' + escapeHtml(loansUrl) + '">Your loans</a></p>';
  return { kind: "digest", subject, text, html };
}
