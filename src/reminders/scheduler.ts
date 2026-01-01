import pLimit from "p-limit";
import type { Config } from "../config";
import type { FinesRepo } from "../db/fines";
import type { LoansRepo } from "../db/loans";
import type { Book, Loan, Member } from "../db/schema";
import { quoteFine } from "../fines/policy";
import type { LetterSender } from "../mail/transport";
import { reminderAt } from "../util/dates";
import { type DigestItem, digestLetter } from "./digest";
import { maySend, type ReminderPrefs } from "./preferences";
import { type LetterKind, letter } from "./templates";

export interface SchedulerDeps {
  loans: LoansRepo;
  fines: FinesRepo;
  transport: LetterSender;
  book: (id: string) => Promise<Book>;
  member: (id: string) => Promise<Member>;
  prefs: (memberId: string) => Promise<ReminderPrefs>;
  config: Config;
  now?: () => Date;
}

/** The reminder kind for each configured offset: before the due day, after, the last one. */
export function kindsFor(offsets: readonly number[]): Map<number, LetterKind> {
  const sorted = [...offsets].sort((a, b) => a - b);
  const kinds = new Map<number, LetterKind>();
  sorted.forEach((offset, i) => {
    if (offset < 0) kinds.set(offset, "due-soon");
    else if (i === sorted.length - 1) kinds.set(offset, "final");
    else kinds.set(offset, "overdue");
  });
  return kinds;
}

/** The open loans by member, each member's loans in due order. */
function byMember(loans: readonly Loan[]): Map<string, Loan[]> {
  const out = new Map<string, Loan[]>();
  for (const loan of loans) {
    const list = out.get(loan.memberId) ?? [];
    list.push(loan);
    out.set(loan.memberId, list);
  }
  return out;
}

/**
 * One pass over the open loans: sends each reminder whose time has come
 * and that hasn't gone out yet, as the member's preferences say (none,
 * one letter per loan, or one digest). Recording comes first, so two
 * servers running a pass at once send a letter once; a failed send is
 * logged and not retried (the next kind still goes out on its day).
 */
export async function runReminders(deps: SchedulerDeps): Promise<number> {
  const now = deps.now?.() ?? new Date();
  const kinds = kindsFor(deps.config.fines.reminderDays);
  const url = deps.config.publicUrl + "/loans";
  const limit = pLimit(4);
  let sent = 0;
  const send = async (to: string, what: Parameters<LetterSender["sendLetter"]>[1], loans: string[]) => {
    try {
      await deps.transport.sendLetter(to, what);
      sent++;
    } catch (error) {
      console.error("reminder failed", { loans, kind: what.kind, error });
    }
  };
  const remind = async (memberId: string, loans: Loan[]) => {
    const prefs = await deps.prefs(memberId);
    if (!maySend(prefs, now)) return;
    const items: (DigestItem & { loanId: string })[] = [];
    for (const loan of loans) {
      for (const [offset, kind] of kinds) {
        if (reminderAt(loan.dueAt, offset) > now) continue;
        if (!(await deps.fines.recordReminder(loan.id, kind))) continue;
        const book = await deps.book(loan.bookId);
        const fine = quoteFine(loan, book, deps.config.fines, now);
        items.push({ loanId: loan.id, kind, book, loan, fineCents: fine.amountCents });
      }
    }
    if (items.length === 0) return;
    const member = await deps.member(memberId);
    if (prefs.digest && items.length > 1) {
      await send(member.email, digestLetter(member, items, url), items.map((i) => i.loanId));
      return;
    }
    for (const i of items) {
      await send(member.email, letter(i.kind, member, i.book, i.loan, i.fineCents, url), [i.loanId]);
    }
  };
  const members = byMember(await deps.loans.open());
  await Promise.all([...members].map(([memberId, loans]) => limit(() => remind(memberId, loans))));
  return sent;
}

/** Runs a pass every `everyMs` (an hour by default); returns a stop function. */
export function startReminders(deps: SchedulerDeps, everyMs = 60 * 60 * 1000): () => void {
  const timer = setInterval(() => {
    runReminders(deps).catch((error) => console.error("reminder pass failed", error));
  }, everyMs);
  return () => clearInterval(timer);
}
