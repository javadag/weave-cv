import type { EventHandlerRequest, H3Event } from "h3"

// Sliding-window in-memory rate limiter keyed by an arbitrary string (e.g. "ai:<userId>").
// Suitable for single-process deployments; if you add multiple instances / serverless
// replicas, back this with a shared store (Redis, KV, Supabase) instead.

export function getClientIp(event: H3Event<EventHandlerRequest>): string {
  return (
    getHeader(event, "x-vercel-forwarded-for")?.split(",", 1)[0]?.trim() ||
    getHeader(event, "x-real-ip")?.trim() ||
    getRequestIP(event, { xForwardedFor: true }) ||
    "unknown"
  )
}

interface WindowEntry {
  timestamps: number[]
  expiresAt: number
}

const store = new Map<string, WindowEntry>()
const MAX_STORE_SIZE = 1000

function pruneExpired(now: number): void {
  for (const [key, entry] of store) {
    if (entry.expiresAt <= now) {
      store.delete(key)
    }
  }
}

/**
 * Throws 429 if `key` has exceeded `limit` calls within the last `windowMs` ms.
 * Records the current call on every successful pass.
 */
export function checkRateLimit(key: string, limit: number, windowMs: number): void {
  if (process.env.DISABLE_RATE_LIMIT === "true") return

  const now = Date.now()
  if (store.size >= MAX_STORE_SIZE) {
    pruneExpired(now)
  }

  const cutoff = now - windowMs

  const entry = store.get(key) ?? { timestamps: [], expiresAt: now + windowMs }
  entry.timestamps = entry.timestamps.filter((t) => t > cutoff)

  if (entry.timestamps.length >= limit) {
    const oldestInWindow = entry.timestamps[0]!
    const retryAfterSec = Math.ceil((oldestInWindow - cutoff) / 1000)
    throw createError({
      statusCode: 429,
      statusMessage: `Too many requests. Please wait ${retryAfterSec} seconds and try again.`
    })
  }

  entry.timestamps.push(now)
  entry.expiresAt = now + windowMs
  store.set(key, entry)
}
