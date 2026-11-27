import { existsSync } from "node:fs"
import path from "node:path"
import type { LaunchOptions } from "puppeteer-core"
import { MM_TO_PX, PAPER_SIZES, type TPaperSize } from "~/constants/papers"
import { requireAuth } from "../utils/auth"
import { loadPdfFontCss, loadTailwindCss } from "../utils/pdfAssets"
import { checkRateLimit } from "../utils/rateLimit"

const MAX_HTML_BYTES = 2 * 1024 * 1024 // 2 MB
const ALLOWED_PDF_HOSTS = new Set(["fonts.googleapis.com", "fonts.gstatic.com"])

function resolveLocalChromePath(bundledPath?: string): string | undefined {
  if (process.env.PUPPETEER_EXECUTABLE_PATH && existsSync(process.env.PUPPETEER_EXECUTABLE_PATH)) {
    return process.env.PUPPETEER_EXECUTABLE_PATH
  }
  if (bundledPath && existsSync(bundledPath)) {
    return bundledPath
  }

  const localAppData = process.env.LOCALAPPDATA
  const candidates = [
    // Windows
    String.raw`C:\Program Files\Google\Chrome\Application\chrome.exe`,
    String.raw`C:\Program Files (x86)\Google\Chrome\Application\chrome.exe`,
    ...(localAppData ? [path.join(localAppData, "Google", "Chrome", "Application", "chrome.exe")] : []),
    String.raw`C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`,
    String.raw`C:\Program Files\Microsoft\Edge\Application\msedge.exe`,
    // macOS
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    // Linux
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser"
  ]

  return candidates.find((candidate) => existsSync(candidate))
}

function sanitizePdfHtml(rawHtml: string): string {
  return rawHtml
    .replaceAll(/<(script|iframe|object|embed|applet|meta|base|link|form|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replaceAll(/<(script|iframe|object|embed|applet|meta|base|link|form|noscript)\b[^>]*\/?>/gi, "")
    .replaceAll(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replaceAll(/(href|src)\s*=\s*(['"])\s*(?:javascript|vbscript):[^'"]*\2/gi, '$1=$2#$2')
}

function isAllowedPdfRequest(url: string): boolean {
  if (url.startsWith("data:")) return true
  if (url === "about:blank") return true
  try {
    const parsed = new URL(url)
    return parsed.protocol === "https:" && ALLOWED_PDF_HOSTS.has(parsed.hostname)
  } catch {
    return false
  }
}

export default defineEventHandler(async (event) => {
  const user = await requireAuth(event)
  // 10 PDF exports per 10 minutes per user — each spawns a headless browser
  checkRateLimit(`pdf:${user.id}`, 10, 10 * 60 * 1000)

  let browser:
    | Awaited<ReturnType<typeof import("puppeteer").launch>>
    | Awaited<ReturnType<typeof import("puppeteer-core").launch>>
    | undefined

  try {
    const body = (await readBody(event)) as { html?: unknown; format?: unknown; fontFamily?: unknown } | null
    const html = typeof body?.html === "string" ? body.html : ""

    if (!html) {
      throw createError({
        statusCode: 400,
        statusMessage: "HTML content is required"
      })
    }

    if (Buffer.byteLength(html, "utf8") > MAX_HTML_BYTES) {
      throw createError({
        statusCode: 413,
        statusMessage: "Resume HTML exceeds maximum allowed size"
      })
    }

    const format =
      typeof body?.format === "string" && Object.hasOwn(PAPER_SIZES, body.format) ? (body.format as TPaperSize) : "A4"
    const fontFamily = typeof body?.fontFamily === "string" && body.fontFamily.trim() ? body.fontFamily.trim() : "Inter"

    const isVercel = !!process.env.VERCEL_ENV
    let puppeteer: typeof import("puppeteer") | typeof import("puppeteer-core")

    const launchOptions: LaunchOptions = {
      headless: true,
      args: []
    }

    if (isVercel) {
      const chromiumModule = await import("@sparticuz/chromium")
      const chromium = chromiumModule.default
      puppeteer = await import("puppeteer-core")
      launchOptions.executablePath = await chromium.executablePath()
      launchOptions.args = [...chromium.args, "--no-sandbox", "--disable-setuid-sandbox"]
    } else {
      const fullPuppeteer = await import("puppeteer")
      puppeteer = fullPuppeteer
      let bundledPath: string | undefined
      try {
        bundledPath = fullPuppeteer.executablePath()
      } catch {
        bundledPath = undefined
      }
      const resolvedPath = resolveLocalChromePath(bundledPath)
      if (resolvedPath) {
        launchOptions.executablePath = resolvedPath
      }
    }

    browser = await puppeteer.launch(launchOptions)
    const page = await browser.newPage()

    // Defense in depth: disable page JS execution and restrict outbound network requests to Google Fonts only
    await page.setJavaScriptEnabled(false)
    await page.setRequestInterception(true)
    page.on("request", (req) => {
      if (isAllowedPdfRequest(req.url())) {
        void req.continue()
      } else {
        void req.abort("blockedbyclient")
      }
    })

    const paperSize = PAPER_SIZES[format]
    const widthPx = Math.round(paperSize.w * MM_TO_PX)
    const heightPx = Math.round(paperSize.h * MM_TO_PX)

    await page.setViewport({
      width: widthPx,
      height: heightPx,
      deviceScaleFactor: 2
    })

    const fontCss = await loadPdfFontCss(fontFamily)
    const tailwindCss = await loadTailwindCss()
    const safeHtml = sanitizePdfHtml(html)

    const wrappedHtml = `<!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            ${fontCss}
            ${tailwindCss}
            @page {
              size: ${paperSize.w}mm ${paperSize.h}mm;
              margin: 0;
            }
            html, body {
              margin: 0 !important;
              padding: 0 !important;
              background-color: transparent !important;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            #resumePages {
              margin: 0 !important;
              padding: 0 !important;
            }
            .resumePage {
              margin: 0 !important;
              margin-bottom: 0 !important;
              box-shadow: none !important;
              page-break-after: always;
              break-after: page;
            }
            .resumePage:last-child {
              page-break-after: avoid;
              break-after: avoid;
            }
            * {
              -webkit-font-smoothing: antialiased;
              -moz-osx-font-smoothing: grayscale;
            }
          </style>
        </head>
        <body>${safeHtml}</body>
      </html>`

    await page.setContent(wrappedHtml, {
      waitUntil: "networkidle0",
      timeout: 30_000
    })

    await page.evaluate(async () => {
      if (document.fonts?.ready) await document.fonts.ready
    })

    await new Promise((resolve) => setTimeout(resolve, 500))

    const pdf = await page.pdf({
      width: `${paperSize.w}mm`,
      height: `${paperSize.h}mm`,
      printBackground: true,
      margin: { top: "0mm", right: "0mm", bottom: "0mm", left: "0mm" },
      preferCSSPageSize: true
    })

    setHeader(event, "Content-Type", "application/pdf")
    setHeader(event, "Content-Disposition", `attachment; filename="resume.pdf"`)
    return pdf
  } catch (error: unknown) {
    console.error("PDF generation error:", error)
    const err = error as { statusCode?: number; statusMessage?: string }
    throw createError({
      statusCode: err.statusCode || 500,
      statusMessage: err.statusMessage || "Failed to generate PDF"
    })
  } finally {
    if (browser) {
      try {
        await browser.close()
      } catch {
        // Ignore close errors so original exceptions are preserved
      }
    }
  }
})
