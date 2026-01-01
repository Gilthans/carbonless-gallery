import { describe, expect, it, vi } from "vitest";
import type { Loan } from "../db/schema";
import { DEFAULT_PREFS, type ReminderPrefs } from "./preferences";
import { kindsFor, runReminders, type SchedulerDeps } from "./scheduler";

const day = (s: string) => new Date(s + "T12:00:00Z");

function deps(loans: Loan[], now: string, prefs: ReminderPrefs = DEFAULT_PREFS) {
  const recorded = new Set<string>();
  const sendLetter = vi.fn(async () => {});
  const d = {
    loans: { open: async () => loans },
    fines: {
      recordReminder: async (id: string, kind: string) => {
        const key = id + ":" + kind;
        if (recorded.has(key)) return false;
        recorded.add(key);
        return true;
      },
    },
    transport: { sendLetter },
    book: async () => ({ id: "b", title: "Dune", author: "", isbn: null, replacementCents: 2499 }),
    member: async () => ({ id: "m", name: "Ada", email: "ada@example.com", joinedAt: day("2024-01-01") }),
    prefs: async () => prefs,
    config: {
      publicUrl: "https://lendly.example",
      fines: { centsPerDay: 25, graceDays: 2, capCents: 1000, reminderDays: [-2, 1, 7] },
    },
    now: () => day(now),
  } as unknown as SchedulerDeps;
  return { d, sendLetter, recorded };
}

const loan = (dueAt: string, memberId = "m"): Loan => ({
  id: "loan-" + dueAt,
  bookId: "b",
  memberId,
  borrowedAt: day("2025-02-01"),
  dueAt: day(dueAt),
  returnedAt: null,
});

describe("kindsFor", () => {
  it("calls offsets before the due day due-soon and the last one final", () => {
    expect([...kindsFor([7, -2, 1])]).toEqual([
      [-2, "due-soon"],
      [1, "overdue"],
      [7, "final"],
    ]);
  });
});

describe("runReminders", () => {
  it("sends each reminder whose day has come, once", async () => {
    const { d, sendLetter } = deps([loan("2025-03-05")], "2025-03-06");
    expect(await runReminders(d)).toBe(2);
    expect(await runReminders(d)).toBe(0);
    expect(sendLetter.mock.calls.map(([, l]) => l.kind)).toEqual(["due-soon", "overdue"]);
  });

  it("sends nothing before 9:00 on a reminder's day", async () => {
    const { d, sendLetter } = deps([loan("2025-03-05")], "2025-03-03");
    (d as { now: () => Date }).now = () => new Date("2025-03-03T08:59:00Z");
    expect(await runReminders(d)).toBe(0);
    expect(sendLetter).not.toHaveBeenCalled();
  });

  it("goes on after a failed send", async () => {
    const { d, sendLetter } = deps([loan("2025-03-05"), loan("2025-03-06")], "2025-03-08");
    sendLetter.mockRejectedValueOnce(new Error("smtp down"));
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(await runReminders(d)).toBe(3);
  });

  it("sends a member who opted out nothing, and records nothing for later", async () => {
    const { d, sendLetter, recorded } = deps([loan("2025-03-05")], "2025-03-06", { ...DEFAULT_PREFS, optedOut: true });
    expect(await runReminders(d)).toBe(0);
    expect(sendLetter).not.toHaveBeenCalled();
    expect(recorded.size).toBe(0);
  });

  it("sends one digest for a member who asked for one", async () => {
    const { d, sendLetter } = deps([loan("2025-03-05"), loan("2025-03-06")], "2025-03-08", { ...DEFAULT_PREFS, digest: true });
    expect(await runReminders(d)).toBe(1);
    expect(sendLetter.mock.calls[0]?.[1].kind).toBe("digest");
  });

  it("holds letters until the hour a member chose", async () => {
    const { d, sendLetter } = deps([loan("2025-03-05")], "2025-03-06", { ...DEFAULT_PREFS, sendHour: 18 });
    expect(await runReminders(d)).toBe(0);
    (d as { now: () => Date }).now = () => new Date("2025-03-06T18:00:00Z");
    expect(await runReminders(d)).toBe(2);
    expect(sendLetter).toHaveBeenCalledTimes(2);
  });
});
