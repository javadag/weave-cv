import { Resend } from "resend"
import { escapeHtml } from "#shared/utils/sanitize"
import { checkRateLimit, getClientIp } from "../utils/rateLimit"

type FeedbackBody = {
  type: "bug" | "feedback" | "feature"
  message: string
  email?: string
  website?: string
  url?: string
  userAgent?: string
}

const VALID_TYPES = new Set(["bug", "feedback", "feature"])
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default defineEventHandler(async (event) => {
  checkRateLimit(`feedback:${getClientIp(event)}`, 5, 10 * 60 * 1000)

  const body = await readBody<Partial<FeedbackBody> | null>(event)
  if (!body || typeof body !== "object") {
    throw createError({ statusCode: 400, statusMessage: "Invalid request body" })
  }

  if (body.website && body.website.trim() !== "") {
    return { ok: true }
  }

  const message = (body.message || "").trim()
  if (message.length < 5) {
    throw createError({ statusCode: 400, statusMessage: "Message too short" })
  }
  if (message.length > 5000) {
    throw createError({ statusCode: 400, statusMessage: "Message too long" })
  }
  if (!body.type || !VALID_TYPES.has(body.type)) {
    throw createError({ statusCode: 400, statusMessage: "Invalid type" })
  }
  if (body.email && (body.email.length > 320 || !EMAIL_RE.test(body.email))) {
    throw createError({ statusCode: 400, statusMessage: "Invalid email" })
  }

  const safeUrl = typeof body.url === "string" ? body.url.slice(0, 500) : ""
  const safeUserAgent = typeof body.userAgent === "string" ? body.userAgent.slice(0, 500) : ""

  const config = useRuntimeConfig()

  if (!config.resendApiKey || !config.feedbackToEmail || !config.feedbackFromEmail) {
    throw createError({ statusCode: 500, statusMessage: "Feedback email is not configured" })
  }

  const resend = new Resend(config.resendApiKey)

  const subjectLine = message.replaceAll(/[\r\n]+/g, " ").slice(0, 60)
  const subject = `[Weave CV ${body.type}] ${subjectLine}`
  const html = `
    <p><b>Type:</b> ${escapeHtml(body.type)}</p>
    <p><b>From:</b> ${body.email ? escapeHtml(body.email) : "(anonymous)"}</p>
    <p><b>URL:</b> ${safeUrl ? escapeHtml(safeUrl) : "-"}</p>
    <p><b>User-Agent:</b> ${safeUserAgent ? escapeHtml(safeUserAgent) : "-"}</p>
    <hr/>
    <pre style="white-space:pre-wrap;font-family:inherit">${escapeHtml(message)}</pre>
  `

  const { error } = await resend.emails.send({
    from: config.feedbackFromEmail,
    to: config.feedbackToEmail,
    replyTo: body.email || undefined,
    subject,
    html
  })

  if (error) {
    throw createError({ statusCode: 502, statusMessage: "Email send failed" })
  }

  return { ok: true }
})
