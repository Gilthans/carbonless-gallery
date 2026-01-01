import { describe, expect, it } from "vitest";
import { daysOverdue, reminderAt } from "./dates";

const day = (s: string) => new Date(s + "T12:00:00Z");

describe("daysOverdue", () => {
  it("is 0 on the due day and before", () => {
    expect(daysOverdue(day("2025-03-05"), day("2025-03-05"))).toBe(0);
    expect(daysOverdue(day("2025-03-05"), day("2025-03-01"))).toBe(0);
  });

  it("counts the days since, without Sundays", () => {
    // Due Wednesday 5 March; Sunday 9 March doesn't count.
    expect(daysOverdue(day("2025-03-05"), day("2025-03-08"))).toBe(3);
    expect(daysOverdue(day("2025-03-05"), day("2025-03-10"))).toBe(4);
  });

  it("skips every closed weekday it is given", () => {
    expect(daysOverdue(day("2025-03-05"), day("2025-03-10"), [0, 6])).toBe(3);
  });
});

describe("reminderAt", () => {
  it("is 9:00 UTC on the day, before or after the due day", () => {
    expect(reminderAt(day("2025-03-05"), -2).toISOString()).toBe("2025-03-03T09:00:00.000Z");
    expect(reminderAt(day("2025-03-05"), 7).toISOString()).toBe("2025-03-12T09:00:00.000Z");
  });
});
