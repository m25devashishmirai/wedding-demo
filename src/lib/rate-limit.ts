const hits = new Map<string, number[]>();

/**
 * Simple sliding-window rate limiter keyed by IP/identifier.
 */
export function checkRateLimit(
  key: string,
  limit = Number(process.env.CHAT_RATE_LIMIT_PER_MIN || 20),
  windowMs = 60_000
): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const windowStart = now - windowMs;
  const timestamps = (hits.get(key) || []).filter((ts) => ts > windowStart);

  if (timestamps.length >= limit) {
    hits.set(key, timestamps);
    return { allowed: false, remaining: 0 };
  }

  timestamps.push(now);
  hits.set(key, timestamps);
  return { allowed: true, remaining: Math.max(0, limit - timestamps.length) };
}
