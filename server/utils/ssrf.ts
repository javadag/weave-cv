import { lookup } from "node:dns/promises"
import { isIP } from "node:net"

const BLOCKED_HOSTNAMES = new Set(["localhost", "localhost.localdomain", "metadata.google.internal"])

function isPrivateIpv4(ip: string): boolean {
  const parts = ip.split(".").map(Number)
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) return true
  const [a, b] = parts as [number, number, number, number]

  if (a === 0) return true // 0.0.0.0/8 (unspecified)
  if (a === 10) return true // 10.0.0.0/8 (RFC1918)
  if (a === 100 && b >= 64 && b <= 127) return true // 100.64.0.0/10 (CGNAT)
  if (a === 127) return true // 127.0.0.0/8 (loopback)
  if (a === 169 && b === 254) return true // 169.254.0.0/16 (link-local / cloud metadata)
  if (a === 172 && b >= 16 && b <= 31) return true // 172.16.0.0/12 (RFC1918)
  if (a === 192 && b === 168) return true // 192.168.0.0/16 (RFC1918)
  if (a === 198 && (b === 18 || b === 19)) return true // 198.18.0.0/15 (benchmark)
  return a >= 224 // multicast & reserved
}

export function isPrivateIp(ip: string): boolean {
  const normalized = ip.trim().toLowerCase()
  const version = isIP(normalized)
  if (version === 4) return isPrivateIpv4(normalized)
  if (version === 6) {
    if (normalized === "::" || normalized === "::1") return true
    if (normalized.startsWith("::ffff:")) {
      const mapped = normalized.slice("::ffff:".length)
      return isIP(mapped) === 4 ? isPrivateIpv4(mapped) : true
    }
    // Unique local (fc00::/7), link-local (fe80::/10), multicast (ff00::/8)
    const firstHextet = Number.parseInt(normalized.split(":", 1)[0] || "0", 16)
    return (
      (firstHextet & 0xfe_00) === 0xfc_00 ||
      (firstHextet & 0xff_c0) === 0xfe_80 ||
      (firstHextet & 0xff_00) === 0xff_00
    )
  }
  return true
}

/**
 * Validates that a user-supplied external URL is safe to fetch from the server
 * (blocks non-HTTPS schemes, credentials, localhost, and private/link-local/metadata IPs).
 */
export async function assertSafeExternalUrl(rawUrl: string): Promise<URL> {
  let parsed: URL
  try {
    parsed = new URL(rawUrl)
  } catch {
    throw createError({ statusCode: 400, statusMessage: "Invalid base URL" })
  }

  const shouldAllowHttp = process.env.ALLOW_HTTP_AI_BASE_URL === "true"
  if (parsed.protocol !== "https:" && !(shouldAllowHttp && parsed.protocol === "http:")) {
    throw createError({ statusCode: 400, statusMessage: "Base URL must use HTTPS" })
  }

  if (parsed.username || parsed.password) {
    throw createError({ statusCode: 400, statusMessage: "Base URL must not include credentials" })
  }

  const hostname = parsed.hostname.toLowerCase().replaceAll(/^\[|\]$/g, "")
  if (
    !hostname ||
    BLOCKED_HOSTNAMES.has(hostname) ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local") ||
    hostname.endsWith(".internal")
  ) {
    throw createError({ statusCode: 400, statusMessage: "Base URL host is not allowed" })
  }

  if (isIP(hostname)) {
    if (isPrivateIp(hostname)) {
      throw createError({ statusCode: 400, statusMessage: "Base URL IP address is not allowed" })
    }
    return parsed
  }

  let addresses: Array<{ address: string }>
  try {
    addresses = await lookup(hostname, { all: true })
  } catch {
    throw createError({ statusCode: 400, statusMessage: "Could not resolve base URL host" })
  }

  if (addresses.length === 0 || addresses.some((entry) => isPrivateIp(entry.address))) {
    throw createError({ statusCode: 400, statusMessage: "Base URL resolves to a restricted address" })
  }

  return parsed
}
