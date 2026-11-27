import type { EventHandlerRequest, H3Event } from "h3"
import { requireAuth } from "./auth"

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function requireUuidParam(event: H3Event<EventHandlerRequest>, name = "id"): string {
  const value = getRouterParam(event, name)
  if (!value || !UUID_RE.test(value)) {
    throw createError({
      statusCode: 400,
      statusMessage: `Valid ${name} is required`
    })
  }
  return value
}

export function handleApiError(error: unknown): never {
  if (error && typeof error === "object" && "statusCode" in error) {
    throw error
  }
  const err = error as { statusCode?: number; statusMessage?: string }
  throw createError({
    statusCode: err.statusCode || 500,
    statusMessage: err.statusMessage || "Internal server error"
  })
}

export function defineProtectedEventHandler(
  handler: (event: H3Event<EventHandlerRequest>, user: Awaited<ReturnType<typeof requireAuth>>) => Promise<unknown>
) {
  return defineEventHandler(async (event) => {
    const user = await requireAuth(event)
    return handler(event, user)
  })
}
