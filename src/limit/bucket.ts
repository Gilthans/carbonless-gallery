/**
 * A token bucket: holds up to `capacity` tokens and gains
 * `refillPerSecond` of them every second. Each request takes one.
 */
export class TokenBucket {
  private tokens: number;
  private updated: number;

  constructor(
    private readonly capacity: number,
    private readonly refillPerSecond: number,
    private readonly now: () => number = Date.now,
  ) {
    this.tokens = capacity;
    this.updated = now();
  }

  /** Takes `cost` tokens if there are enough; false (and takes none) if not. */
  take(cost = 1): boolean {
    this.refill();
    if (this.tokens < cost) return false;
    this.tokens -= cost;
    return true;
  }

  /** Seconds until `cost` tokens are there (0: now). */
  secondsUntil(cost = 1): number {
    this.refill();
    const missing = cost - this.tokens;
    if (missing <= 0) return 0;
    return Math.ceil(missing / this.refillPerSecond);
  }

  private refill() {
    const at = this.now();
    const gained = ((at - this.updated) / 1000) * this.refillPerSecond;
    this.tokens = Math.min(this.capacity, this.tokens + gained);
    this.updated = at;
  }
}
