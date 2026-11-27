import { readFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { LOCAL_FONT_FAMILIES, LOCAL_FONTS_CUTS } from "~/constants/fonts"
import type { TFontStyle, TFontWeight } from "~/utils/schemas/shared.schema"

function getPublicDirs(): string[] {
  const dirs = [path.join(process.cwd(), ".output", "public"), path.join(process.cwd(), "public")]
  try {
    const currentDir = path.dirname(fileURLToPath(import.meta.url))
    dirs.push(path.join(currentDir, "../../public"))
  } catch {
    // Ignore non-file URLs during Nitro prerender / edge bundling
  }
  return dirs
}

const assetCache = new Map<string, string>()

function getTrustedPublicOrigins(): string[] {
  const origins: string[] = []
  const add = (value?: string) => {
    if (!value) return
    const normalized = value.startsWith("http") ? value.replace(/\/+$/, "") : `https://${value.replace(/\/+$/, "")}`
    if (!origins.includes(normalized)) origins.push(normalized)
  }

  add(process.env.NUXT_PUBLIC_SITE_URL || process.env.SITE_URL)
  add(process.env.VERCEL_PROJECT_PRODUCTION_URL)
  add(process.env.VERCEL_URL)
  if (process.env.VERCEL || process.env.VERCEL_ENV) {
    add("https://weavecv.app")
  }
  return origins
}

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

  for (const dir of getPublicDirs()) {
    try {
      return await readFile(path.join(dir, relativePath))
    } catch {
      continue
    }
  }

  // On Vercel serverless, public/ assets live on the Edge CDN rather than /var/task/.
  // Fetch only from platform-trusted origins (never from untrusted request Host headers).
  for (const origin of getTrustedPublicOrigins()) {
    try {
      const response = await fetch(`${origin}/${relativePath}`)
      if (response.ok) {
        return Buffer.from(await response.arrayBuffer())
      }
    } catch (error) {
      console.warn(`Failed to fetch public asset ${relativePath} from ${origin}:`, error)
    }
  }

  return null
}

export async function loadTailwindCss(): Promise<string> {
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

  throw new Error("Could not find tailwind-pdf.css file in any expected location")
}

export async function loadPdfFontCss(family: string): Promise<string> {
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

    if (!dataUri) continue

    fontFaces.push(`
      @font-face {
        font-family: '${family}';
        src: url('${dataUri}') format('woff2');
        font-weight: ${weight};
        font-style: ${style};
        font-display: block;
      }
    `)
  }

  return fontFaces.join("\n")
}
