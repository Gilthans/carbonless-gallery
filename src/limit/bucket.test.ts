import { describe, expect, it } from "vitest";
import { TokenBucket } from "./bucket";

function clock(start = 0) {
  let t = start;
  return { now: () => t, advance: (ms: number) => (t += ms) };
}

describe("TokenBucket", () => {
  it("starts full", () => {
    const c = clock();
    const b = new TokenBucket(3, 1, c.now);
    expect([b.take(), b.take(), b.take(), b.take()]).toEqual([
      true,
      true,
      true,
      false,
    ]);
  });

  it("refills over time, never past its capacity", () => {
    const c = clock();
    const b = new TokenBucket(2, 1, c.now);
    b.take();
    b.take();
    c.advance(10_000);
    expect([b.take(), b.take(), b.take()]).toEqual([true, true, false]);
  });

  it("says how long until a token is back", () => {
    const c = clock();
    const b = new TokenBucket(1, 0.5, c.now);
    b.take();
    expect(b.secondsUntil()).toBe(2);
    c.advance(1_000);
    expect(b.secondsUntil()).toBe(1);
  });
});
