import type { LaunchOptions } from "puppeteer-core"
import { LOCAL_FONT_FAMILIES } from "~/constants/fonts"
import { MM_TO_PX, PAPER_SIZES, type TPaperSize } from "~/constants/papers"
import { requireAuth } from "../utils/auth"
import { loadPdfFontCss, loadTailwindCss } from "../utils/pdfAssets"
import { checkRateLimit } from "../utils/rateLimit"

export default defineEventHandler(async (event) => {
  const user = await requireAuth(event)
  // 10 PDF exports per 10 minutes per user — each spawns a headless browser
  checkRateLimit(`pdf:${user.id}`, 10, 10 * 60 * 1000)

  let browser:
    | Awaited<ReturnType<typeof import("puppeteer").launch>>
    | Awaited<ReturnType<typeof import("puppeteer-core").launch>>
    | undefined

  try {
    const body = (await readBody(event)) as { html: string; format: TPaperSize; fontFamily: string }
    const { html, format, fontFamily } = body

    if (!html) {
      throw createError({
        statusCode: 400,
        statusMessage: "HTML content is required"
      })
    }

    const isVercel = !!process.env.VERCEL_ENV
    let puppeteer: typeof import("puppeteer") | typeof import("puppeteer-core")

    const launchOptions: LaunchOptions = {
      headless: true,
      args: isVercel ? [] : ["--disable-web-security", "--disable-features=IsolateOrigins,site-per-process"]
    }

    if (isVercel) {
      const chromiumModule = await import("@sparticuz/chromium")
      const chromium = chromiumModule.default
      puppeteer = await import("puppeteer-core")
      launchOptions.executablePath = await chromium.executablePath()
      launchOptions.args = [...chromium.args, "--no-sandbox", "--disable-web-security", "--disable-setuid-sandbox"]
    } else {
      puppeteer = await import("puppeteer")
    }

    browser = await puppeteer.launch(launchOptions)
    const page = await browser.newPage()

    const paperSize = PAPER_SIZES[format] || PAPER_SIZES.A4
    const widthPx = Math.round(paperSize.w * MM_TO_PX)
    const heightPx = Math.round(paperSize.h * MM_TO_PX)

    await page.setViewport({
      width: widthPx,
      height: heightPx,
      deviceScaleFactor: 2
    })

    const host = getHeader(event, "host") || "localhost:3000"
    const protocol = getHeader(event, "x-forwarded-proto") || (host.includes("localhost") ? "http" : "https")
    const baseUrl = `${protocol}://${host}`

    const fontCss = await loadPdfFontCss(fontFamily, baseUrl)
    const tailwindCss = await loadTailwindCss(baseUrl)

    const isGoogleFont = !LOCAL_FONT_FAMILIES.has(fontFamily)
    const googleFontLinks = isGoogleFont
      ? `<link rel="preconnect" href="https://fonts.googleapis.com">
         <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
         <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${encodeURIComponent(fontFamily)}:ital,wght@0,400;0,700;1,400;1,700&display=swap">`
      : ""

    const wrappedHtml = `<!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          ${googleFontLinks}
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
        <body>${html}</body>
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
      await browser.close()
    }
  }
})
