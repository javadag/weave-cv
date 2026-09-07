import { readFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { LOCAL_FONT_FAMILIES, LOCAL_FONTS_CUTS } from "~/constants/fonts"
import type { TFontStyle, TFontWeight } from "~/utils/schemas/shared.schema"

const publicDirs = [
  path.join(process.cwd(), ".output", "public"),
  path.join(process.cwd(), "public"),
  path.join(path.dirname(fileURLToPath(import.meta.url)), "../../public")
]

const assetCache = new Map<string, string>()

async function readPublicFile(relativePath: string): Promise<Buffer | null> {
  try {
    const storage = useStorage()
    const item = await storage.getItemRaw(`public:${relativePath}`)
    if (item) {
      return Buffer.isBuffer(item) ? item : Buffer.from(item as ArrayBuffer)
    }
  } catch {
    // Fall through to filesystem
  }

  for (const dir of publicDirs) {
    try {
      return await readFile(path.join(dir, relativePath))
    } catch {
      continue
    }
  }

  return null
}

export async function loadTailwindCss(baseUrl?: string): Promise<string> {
  const cacheKey = "tailwind-pdf.css"
  if (assetCache.has(cacheKey)) {
    return assetCache.get(cacheKey)!
  }

  const buffer = await readPublicFile("tailwind-pdf.css")
  if (buffer) {
    const css = buffer.toString("utf8")
    assetCache.set(cacheKey, css)
    return css
  }

  if (baseUrl) {
    try {
      const response = await fetch(`${baseUrl}/tailwind-pdf.css`)
      if (response.ok) {
        const css = await response.text()
        assetCache.set(cacheKey, css)
        return css
      }
    } catch (error) {
      console.warn("Failed to fetch CSS from public URL:", error)
    }
  }

  throw new Error("Could not find tailwind-pdf.css file in any expected location")
}

export async function loadPdfFontCss(family: string, baseUrl?: string): Promise<string> {
  if (!LOCAL_FONT_FAMILIES.has(family)) {
    const encoded = encodeURIComponent(family)
    return `@import url('https://fonts.googleapis.com/css2?family=${encoded}:ital,wght@0,400;0,700;1,400;1,700&display=swap');`
  }

  const cuts = LOCAL_FONTS_CUTS[family]
  if (!cuts) return ""

  const normalized = family.toLowerCase().replaceAll(/\s+/g, "")
  const fontFaces: string[] = []

  for (const cut of cuts) {
    const [weight, style] = cut.split("-") as [TFontWeight, TFontStyle]
    const relativePath = `fonts/${normalized}/${normalized}-${weight}-${style}.woff2`

    let dataUri = assetCache.get(relativePath)
    if (!dataUri) {
      const buffer = await readPublicFile(relativePath)
      if (buffer) {
        // eslint-disable-next-line unicorn/prefer-uint8array-base64
        dataUri = `data:font/woff2;base64,${buffer.toString("base64")}`
        assetCache.set(relativePath, dataUri)
      }
    }

    const src = dataUri || (baseUrl ? `${baseUrl}/${relativePath}` : `/${relativePath}`)

    fontFaces.push(`
      @font-face {
        font-family: '${family}';
        src: url('${src}') format('woff2');
        font-weight: ${weight};
        font-style: ${style};
        font-display: block;
      }
    `)
  }

  return fontFaces.join("\n")
}
