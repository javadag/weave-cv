interface PdfTextItem {
  str: string
  hasEOL?: boolean
  transform?: number[]
}

const MAX_PDF_PAGES = 20

function extractPageLines(items: unknown[]): string {
  const lines: string[] = []
  let currentLine = ""
  let lastY: number | null = null

  for (const rawItem of items) {
    if (!rawItem || typeof rawItem !== "object" || !("str" in rawItem) || typeof rawItem.str !== "string") continue
    const item = rawItem as PdfTextItem
    const y = Array.isArray(item.transform) && typeof item.transform[5] === "number" ? item.transform[5] : null

    if (lastY !== null && y !== null && Math.abs(y - lastY) > 4 && currentLine.trim()) {
      lines.push(currentLine.trim())
      currentLine = ""
    }

    if (item.str) {
      currentLine += currentLine && !currentLine.endsWith(" ") && !item.str.startsWith(" ") ? ` ${item.str}` : item.str
    }

    if (item.hasEOL && currentLine.trim()) {
      lines.push(currentLine.trim())
      currentLine = ""
    }

    if (y !== null) lastY = y
  }

  if (currentLine.trim()) {
    lines.push(currentLine.trim())
  }

  return lines.join("\n")
}

export async function extractTextFromPdf(file: File): Promise<string> {
  const pdfjsLib = await import("pdfjs-dist")

  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).href

  const arrayBuffer = await file.arrayBuffer()
  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) })

  try {
    const pdf = await loadingTask.promise
    const pageTexts: string[] = []
    const pageLimit = Math.min(pdf.numPages, MAX_PDF_PAGES)

    for (let i = 1; i <= pageLimit; i++) {
      const page = await pdf.getPage(i)
      try {
        const textContent = await page.getTextContent()
        pageTexts.push(extractPageLines(textContent.items))
      } finally {
        page.cleanup()
      }
    }

    return pageTexts.join("\n\n")
  } finally {
    await loadingTask.destroy()
  }
}
