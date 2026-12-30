const DAY_MS = 24 * 60 * 60 * 1000;

/** Midnight UTC of the day `d` falls on. */
export function startOfDay(d: Date): Date {
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
}

/** `d` moved by `days` whole days. */
export function addDays(d: Date, days: number): Date {
  return new Date(d.getTime() + days * DAY_MS);
}

/** Whole days from `a` to `b` (negative when `b` is earlier). */
export function daysBetween(a: Date, b: Date): number {
  return Math.round((startOfDay(b).getTime() - startOfDay(a).getTime()) / DAY_MS);
}

/**
 * Days a loan is overdue on `today`: 0 until its due day has passed.
 * Days the library is closed don't count (`closed`: weekdays, 0 = Sunday).
 */
export function daysOverdue(dueAt: Date, today: Date, closed: readonly number[] = [0]): number {
  let days = 0;
  for (let d = addDays(startOfDay(dueAt), 1); d <= startOfDay(today); d = addDays(d, 1)) {
    if (!closed.includes(d.getUTCDay())) days++;
  }
  return days;
}

/** "3 Mar 2025", as the library's letters write dates. */
export function formatDay(d: Date): string {
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

/**
 * When a reminder `offsetDays` from `dueAt` goes out: 9:00 UTC that day,
 * so nobody gets a letter about their books at night.
 */
export function reminderAt(dueAt: Date, offsetDays: number): Date {
  const day = addDays(startOfDay(dueAt), offsetDays);
  return new Date(day.getTime() + 9 * 60 * 60 * 1000);
}
