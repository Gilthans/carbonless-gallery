import { describe, expect, it } from "vitest";
import type { Loan } from "../db/schema";
import { blocksBorrowing, LOST_AFTER_DAYS, quoteFine } from "./policy";

const rules = { centsPerDay: 25, graceDays: 2, capCents: 1000, reminderDays: [] };
const book = { replacementCents: 2499 };
const day = (s: string) => new Date(s + "T12:00:00Z");

function loan(dueAt: string, returnedAt: string | null = null): Loan {
  return {
    id: "loan-1",
    bookId: "book-1",
    memberId: "member-1",
    borrowedAt: day("2025-02-01"),
    dueAt: day(dueAt),
    returnedAt: returnedAt ? day(returnedAt) : null,
  };
}

describe("quoteFine", () => {
  it("charges nothing within the grace days", () => {
    expect(quoteFine(loan("2025-03-05"), book, rules, day("2025-03-07")).amountCents).toBe(0);
  });

  it("counts every overdue day once the grace days have passed", () => {
    // Thu 6, Fri 7, Sat 8: three days, 75 cents.
    const q = quoteFine(loan("2025-03-05"), book, rules, day("2025-03-08"));
    expect(q).toEqual({ amountCents: 75, days: 3, capped: false, lost: false });
  });

  it("stops at the cap", () => {
    const q = quoteFine(loan("2025-03-05"), book, rules, day("2025-04-20"));
    expect(q.amountCents).toBe(1000);
    expect(q.capped).toBe(true);
  });

  it("charges the replacement cost, not the fine, for a lost book", () => {
    const q = quoteFine(loan("2025-01-02"), book, rules, day("2025-04-01"));
    expect(q.days).toBeGreaterThanOrEqual(LOST_AFTER_DAYS);
    expect(q).toMatchObject({ amountCents: 2499, lost: true });
  });

  it("quotes a returned book at its return day, never as lost", () => {
    const q = quoteFine(loan("2025-01-02", "2025-01-06"), book, rules, day("2025-06-01"));
    expect(q).toEqual({ amountCents: 75, days: 3, capped: false, lost: false });
  });
});

describe("blocksBorrowing", () => {
  it("blocks from the cap on", () => {
    expect(blocksBorrowing(999, rules)).toBe(false);
    expect(blocksBorrowing(1000, rules)).toBe(true);
  });
});
