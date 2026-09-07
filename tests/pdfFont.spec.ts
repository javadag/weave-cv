import { describe, it, expect } from "vitest"
import { loadPdfFontCss, loadTailwindCss } from "../server/utils/pdfAssets"

describe("pdfAssets", () => {
  describe("loadPdfFontCss", () => {
    it("inlines local fonts as base64 woff2 data URLs", async () => {
      const css = await loadPdfFontCss("Inter")
      expect(css).toContain("@font-face")
      expect(css).toContain("font-family: 'Inter'")
      expect(css).toContain("data:font/woff2;base64,")
      expect(css).toContain("format('woff2')")
    })

    it("handles Persian/Arabic local fonts like Vazirmatn", async () => {
      const css = await loadPdfFontCss("Vazirmatn")
      expect(css).toContain("@font-face")
      expect(css).toContain("font-family: 'Vazirmatn'")
      expect(css).toContain("data:font/woff2;base64,")
    })

    it("falls back to Google Fonts @import for non-local fonts", async () => {
      const css = await loadPdfFontCss("Poppins")
      expect(css).toContain("@import url('https://fonts.googleapis.com/css2?family=Poppins")
    })

    it("successfully verifies font in Puppeteer without external network requests", async () => {
      const { default: puppeteer } = await import("puppeteer")
      const browser = await puppeteer.launch({
        headless: true,
        args: ["--no-sandbox", "--disable-web-security"]
      })
      try {
        const page = await browser.newPage()
        const fontCss = await loadPdfFontCss("Inter")
        await page.setContent(
          `<!DOCTYPE html><html><head><style>${fontCss}</style></head><body><span style="font-family: 'Inter', sans-serif">Testing</span></body></html>`,
          {
            waitUntil: "domcontentloaded"
          }
        )
        await page.evaluate(async () => {
          if (document.fonts?.ready) await document.fonts.ready
        })
        const isLoaded = await page.evaluate(() => document.fonts.check("16px 'Inter'"))
        expect(isLoaded).toBe(true)
      } finally {
        await browser.close()
      }
    })
  })

  describe("loadTailwindCss", () => {
    it("loads tailwind-pdf.css correctly", async () => {
      const css = await loadTailwindCss()
      expect(css).toBeDefined()
      expect(css.length).toBeGreaterThan(100)
    })
  })
})
