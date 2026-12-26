// Best-effort, per-instance protection. Use a shared store for multi-instance deployments.
const buckets = new Map<string, { count: number; resetAt: number }>();
const WINDOW = 10 * 60 * 1000;
export function allowInquiry(key: string, now = Date.now()): boolean {
  for (const [id, bucket] of buckets)
    if (bucket.resetAt <= now) buckets.delete(id);
  const bucket = buckets.get(key);
  if (!bucket) {
    if (buckets.size >= 10_000) return false;
    buckets.set(key, { count: 1, resetAt: now + WINDOW });
    return true;
  }
  if (bucket.count >= 5) return false;
  bucket.count += 1;
  return true;
}
