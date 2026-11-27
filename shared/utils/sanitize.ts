const ALLOWED_LINK_PROTOCOLS = new Set(["http:", "https:", "mailto:", "tel:"])
const SAFE_DATA_IMAGE_RE = /^data:image\/(?:png|jpe?g|webp|gif);base64,[a-z0-9+/=\s]+$/i

/**
 * Escapes HTML special characters to prevent injection when interpolating plain text into HTML strings.
 */
export function escapeHtml(text: string): string {
  return text.replaceAll(/[&<>"']/g, (c) => {
    switch (c) {
      case "&": {
        return "&amp;"
      }
      case "<": {
        return "&lt;"
      }
      case ">": {
        return "&gt;"
      }
      case '"': {
        return "&quot;"
      }
      default: {
        return "&#39;"
      }
    }
  })
}

/**
 * Strips HTML tags and decodes common entities into plain text.
 * Set `preserveNewlines: true` to keep block boundaries as `\n` instead of spaces.
 */
export function stripHtml(html: string, options?: { preserveNewlines?: boolean }): string {
  const preserveNewlines = options?.preserveNewlines ?? false
  const blockSep = preserveNewlines ? "\n" : " "

  const text = html
    .replaceAll(/<\/?(?:p|div|li|br|ul|ol|h[1-6])\b[^>]*>/gi, blockSep)
    .replaceAll(/<[^>]*>/g, "")
    .replaceAll("&nbsp;", " ")
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")

  return preserveNewlines ? text.replaceAll(/\n{2,}/g, "\n").trim() : text.replaceAll(/\s+/g, " ").trim()
}

/**
 * Returns a trimmed URL only if it uses http: or https:.
 */
export function sanitizeHttpUrl(raw?: string | null): string | undefined {
  if (!raw) return undefined
  const trimmed = raw.trim()
  if (!trimmed) return undefined

  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? trimmed : undefined
  } catch {
    return undefined
  }
}

/**
 * Returns a trimmed URL only if it uses an allowed link protocol (http, https, mailto, tel).
 * Rejects javascript:, vbscript:, data:, and malformed URLs.
 */
export function sanitizeLinkUrl(raw?: string | null): string | undefined {
  if (!raw) return undefined
  const trimmed = raw.trim()
  if (!trimmed) return undefined

  try {
    const parsed = new URL(trimmed)
    if (!ALLOWED_LINK_PROTOCOLS.has(parsed.protocol)) return undefined
    return trimmed
  } catch {
    return undefined
  }
}

/**
 * Returns a trimmed image URL only if it is http(s) or a safe base64 raster data URI
 * (excludes SVG data URIs which can embed script payloads).
 */
export function sanitizePhotoUrl(raw?: string | null): string | undefined {
  if (!raw) return undefined
  const trimmed = raw.trim()
  if (!trimmed) return undefined

  if (SAFE_DATA_IMAGE_RE.test(trimmed)) {
    return trimmed
  }

  return sanitizeHttpUrl(trimmed)
}
