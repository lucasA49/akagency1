import "server-only";

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes

type Entry = { count: number; firstAttempt: number; lockedUntil?: number };

const attempts = new Map<string, Entry>();

// Periodically forget stale entries so the map doesn't grow unbounded.
function cleanup(now: number) {
  for (const [key, entry] of attempts) {
    const expired = now - entry.firstAttempt > WINDOW_MS && (!entry.lockedUntil || now > entry.lockedUntil);
    if (expired) attempts.delete(key);
  }
}

export function isLockedOut(key: string): number | null {
  const now = Date.now();
  cleanup(now);
  const entry = attempts.get(key);
  if (entry?.lockedUntil && now < entry.lockedUntil) {
    return Math.ceil((entry.lockedUntil - now) / 1000);
  }
  return null;
}

export function recordFailedAttempt(key: string): void {
  const now = Date.now();
  const entry = attempts.get(key);

  if (!entry || now - entry.firstAttempt > WINDOW_MS) {
    attempts.set(key, { count: 1, firstAttempt: now });
    return;
  }

  entry.count += 1;
  if (entry.count >= MAX_ATTEMPTS) {
    entry.lockedUntil = now + WINDOW_MS;
  }
}

export function clearAttempts(key: string): void {
  attempts.delete(key);
}
