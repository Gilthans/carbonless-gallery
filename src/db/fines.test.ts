import { beforeEach, describe, expect, it } from "vitest";
import { testDb } from "../../test/db";
import { FinesRepo } from "./fines";

describe("FinesRepo", () => {
  let repo: FinesRepo;
  let loanId: string;
  let memberId: string;

  beforeEach(async () => {
    const db = await testDb();
    repo = new FinesRepo(db.pool);
    ({ loanId, memberId } = await db.seedLoan({ dueDaysAgo: 5 }));
  });

  it("charges a fine once per loan and reason", async () => {
    const first = await repo.charge({ loanId, memberId, amountCents: 75, reason: "late" });
    const again = await repo.charge({ loanId, memberId, amountCents: 75, reason: "late" });
    expect(first?.amountCents).toBe(75);
    expect(again).toBeNull();
    expect(await repo.unpaidFor(memberId)).toHaveLength(1);
  });

  it("charges nothing for zero", async () => {
    expect(await repo.charge({ loanId, memberId, amountCents: 0, reason: "late" })).toBeNull();
    expect(await repo.unpaidFor(memberId)).toEqual([]);
  });

  it("drops a paid or waived fine from what is owed", async () => {
    const late = await repo.charge({ loanId, memberId, amountCents: 75, reason: "late" });
    const lost = await repo.charge({ loanId, memberId, amountCents: 1999, reason: "lost" });
    await repo.pay(late!.id, new Date());
    await repo.waive(lost!.id, "desk:anna");
    expect(await repo.unpaidFor(memberId)).toEqual([]);
  });

  it("can't pay a waived fine", async () => {
    const fine = await repo.charge({ loanId, memberId, amountCents: 75, reason: "late" });
    await repo.waive(fine!.id, "desk:anna");
    expect(await repo.pay(fine!.id, new Date())).toBeNull();
  });

  it("records each reminder once", async () => {
    expect(await repo.recordReminder(loanId, "overdue")).toBe(true);
    expect(await repo.recordReminder(loanId, "overdue")).toBe(false);
    expect(await repo.remindersSent(loanId)).toEqual(["overdue"]);
  });
});
