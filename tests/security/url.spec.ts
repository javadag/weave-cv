import { describe, it, expect } from "vitest"
import { sanitizeLinkUrl, sanitizePhotoUrl } from "#shared/utils/sanitize"

describe("sanitizeLinkUrl", () => {
  it("allows http, https, mailto, and tel URLs", () => {
    expect(sanitizeLinkUrl("https://weavecv.app")).toBe("https://weavecv.app")
    // eslint-disable-next-line unicorn/prefer-https
    expect(sanitizeLinkUrl("http://example.com/path")).toBe("http://example.com/path")
    expect(sanitizeLinkUrl("mailto:user@example.com")).toBe("mailto:user@example.com")
    expect(sanitizeLinkUrl("tel:+15551234567")).toBe("tel:+15551234567")
  })

  it("rejects javascript, vbscript, data, and malformed URLs", () => {
    expect(sanitizeLinkUrl("javascript:alert(1)")).toBeUndefined()
    expect(sanitizeLinkUrl("  JAVASCRIPT:alert(1)")).toBeUndefined()
    expect(sanitizeLinkUrl("vbscript:msgbox(1)")).toBeUndefined()
    expect(sanitizeLinkUrl("data:text/html,<script>alert(1)</script>")).toBeUndefined()
    expect(sanitizeLinkUrl("")).toBeUndefined()
    expect(sanitizeLinkUrl("not a url")).toBeUndefined()
  })
})

describe("sanitizePhotoUrl", () => {
  it("allows https, http, and safe raster data URIs", () => {
    expect(sanitizePhotoUrl("https://cdn.example.com/avatar.webp")).toBe("https://cdn.example.com/avatar.webp")
    expect(sanitizePhotoUrl("data:image/png;base64,iVBORw0KGgo=")).toBe("data:image/png;base64,iVBORw0KGgo=")
    expect(sanitizePhotoUrl("data:image/jpeg;base64,/9j/4AAQ")).toBe("data:image/jpeg;base64,/9j/4AAQ")
    expect(sanitizePhotoUrl("data:image/webp;base64,UklGR")).toBe("data:image/webp;base64,UklGR")
  })

  it("rejects SVG data URIs and javascript URLs", () => {
    expect(sanitizePhotoUrl("data:image/svg+xml;base64,PHN2Zy8+")).toBeUndefined()
    expect(sanitizePhotoUrl("javascript:alert(1)")).toBeUndefined()
    expect(sanitizePhotoUrl("")).toBeUndefined()
  })
})
