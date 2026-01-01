import type { Pool } from "pg";

/** How a member wants their reminders. Fines apply whatever they choose. */
export interface ReminderPrefs {
  /** No reminder letters at all. */
  optedOut: boolean;
  /** One letter a day for every reminder due, not one per loan. */
  digest: boolean;
  /** The UTC hour letters may go out from; null: the library's 9:00. */
  sendHour: number | null;
}

export const DEFAULT_PREFS: ReminderPrefs = { optedOut: false, digest: false, sendHour: null };

/** The library sends no letter before this hour (UTC), whatever a member asks. */
const EARLIEST_HOUR = 9;

/**
 * Preferences from the member's settings form: unknown keys are dropped,
 * a wrong type or an hour outside 0..23 is refused with the field's name.
 */
export function parsePrefs(input: unknown): Partial<ReminderPrefs> {
  if (typeof input !== "object" || input === null) throw new TypeError("preferences: an object");
  const o = input as Record<string, unknown>;
  const out: Partial<ReminderPrefs> = {};
  for (const key of ["optedOut", "digest"] as const) {
    if (o[key] === undefined) continue;
    if (typeof o[key] !== "boolean") throw new TypeError(key + ": true or false");
    out[key] = o[key];
  }
  if (o.sendHour !== undefined) {
    const h = o.sendHour;
    if (h !== null && (typeof h !== "number" || !Number.isInteger(h) || h < 0 || h > 23)) {
      throw new RangeError("sendHour: a whole hour from 0 to 23, or null");
    }
    out.sendHour = h;
  }
  return out;
}

/** Whether a reminder may go out at `now` for a member with these preferences. */
export function maySend(prefs: ReminderPrefs, now: Date): boolean {
  if (prefs.optedOut) return false;
  return now.getUTCHours() >= Math.max(EARLIEST_HOUR, prefs.sendHour ?? EARLIEST_HOUR);
}

export class PrefsRepo {
  constructor(private readonly db: Pool) {}

  async get(memberId: string): Promise<ReminderPrefs> {
    const { rows } = await this.db.query("SELECT * FROM reminder_prefs WHERE member_id = $1", [memberId]);
    if (!rows[0]) return DEFAULT_PREFS;
    return { optedOut: rows[0].opted_out, digest: rows[0].digest, sendHour: rows[0].send_hour };
  }

  async set(memberId: string, change: Partial<ReminderPrefs>): Promise<ReminderPrefs> {
    const next = { ...(await this.get(memberId)), ...change };
    await this.db.query(
      "INSERT INTO reminder_prefs (member_id, opted_out, digest, send_hour) VALUES ($1, $2, $3, $4) " +
        "ON CONFLICT (member_id) DO UPDATE SET opted_out = $2, digest = $3, send_hour = $4, updated_at = now()",
      [memberId, next.optedOut, next.digest, next.sendHour],
    );
    return next;
  }
}
