import { describe, expect, it } from "vitest";
import { DEFAULT_PREFS, maySend, parsePrefs } from "./preferences";

const at = (iso: string) => new Date(iso);

describe("parsePrefs", () => {
  it("keeps the known fields and drops the rest", () => {
    expect(parsePrefs({ digest: true, sendHour: 18, theme: "dark" })).toEqual({ digest: true, sendHour: 18 });
  });

  it("takes null for the library's hour", () => {
    expect(parsePrefs({ sendHour: null })).toEqual({ sendHour: null });
  });

  it("refuses a wrong type or hour, naming the field", () => {
    expect(() => parsePrefs({ optedOut: "yes" })).toThrow("optedOut");
    expect(() => parsePrefs({ sendHour: 24 })).toThrow("sendHour");
    expect(() => parsePrefs({ sendHour: 7.5 })).toThrow("sendHour");
    expect(() => parsePrefs("digest")).toThrow();
  });
});

describe("maySend", () => {
  it("sends from 9:00 UTC by default", () => {
    expect(maySend(DEFAULT_PREFS, at("2025-03-06T08:59:00Z"))).toBe(false);
    expect(maySend(DEFAULT_PREFS, at("2025-03-06T09:00:00Z"))).toBe(true);
  });

  it("waits for a later hour a member chose, never sends earlier than 9:00", () => {
    expect(maySend({ ...DEFAULT_PREFS, sendHour: 18 }, at("2025-03-06T12:00:00Z"))).toBe(false);
    expect(maySend({ ...DEFAULT_PREFS, sendHour: 18 }, at("2025-03-06T18:00:00Z"))).toBe(true);
    expect(maySend({ ...DEFAULT_PREFS, sendHour: 6 }, at("2025-03-06T07:00:00Z"))).toBe(false);
  });

  it("never sends to a member who opted out", () => {
    expect(maySend({ ...DEFAULT_PREFS, optedOut: true }, at("2025-03-06T12:00:00Z"))).toBe(false);
  });
});
