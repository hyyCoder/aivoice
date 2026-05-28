const buckets = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(id: string, limit = 30, windowMs = 60_000) {
  const now = Date.now();
  const current = buckets.get(id);
  if (!current || current.resetAt < now) {
    buckets.set(id, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: limit - 1 };
  }
  if (current.count >= limit) return { ok: false, remaining: 0 };
  current.count += 1;
  return { ok: true, remaining: limit - current.count };
}
