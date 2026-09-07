# PDF Generation

Weave CV renders resumes to PDF server-side with headless Chromium via [Puppeteer](https://pptr.dev/).

## How It Works

1. The client serializes the resume as HTML and POSTs it to the `/api/pdf` route (`server/api/pdf.post.ts`).
2. The route authenticates the user (`requireAuth`), enforces a rate limit (**10 exports per 10 minutes per user**), and launches a headless browser.
3. Assets are loaded server-side via `server/utils/pdfAssets.ts`:
   - **Styles**: Compiled Tailwind CSS (`public/tailwind-pdf.css`) loaded with Nitro storage / disk fallback and in-memory caching.
   - **Fonts**: Local fonts are read directly from disk and embedded as in-memory base64 Data URIs (`data:font/woff2;base64,...`) with `font-display: block`. This prevents flaky loopback HTTP network requests in headless Chromium and ensures fonts render with zero latency. Google Fonts are imported via preconnect and stylesheet links.
4. The page viewport is configured to the exact paper dimensions in pixels using `MM_TO_PX` at `deviceScaleFactor: 2` (Retina resolution).
5. Clean print styling is applied (`@page` zero margins, stripping `.resumePage` editor margins, exact color preservation).
6. The page is printed to a PDF at the requested paper size and streamed back with `Content-Disposition: attachment`.

Regenerate the PDF stylesheet after changing template CSS:

```bash
pnpm build:pdf-css
```

## Environment Switching

The route picks its browser stack automatically based on `VERCEL_ENV` (`server/api/pdf.post.ts:29-45`):

| Environment  | Package            | Notes                                          |
| ------------ | ------------------ | ---------------------------------------------- |
| Local dev    | `puppeteer`        | Downloads a matching Chromium during install   |
| Vercel       | `puppeteer-core` + `@sparticuz/chromium` | Ships a prebuilt Chromium for the Lambda runtime |

## Setup by Operating System

### Windows

Local development works out of the box. `puppeteer` downloads Chromium to the user cache on `pnpm install`.

Known gotchas:

- Long paths can break Chromium's install step — keep the project path short, or enable long paths in the Windows registry (`git config --global core.longpaths true` helps on git operations too).
- If Windows Defender or an antivirus quarantines the downloaded Chromium, reinstall with `pnpm rebuild puppeteer` and add an exclusion for the cache folder.

### macOS

Works out of the box. If you use a company-managed Mac, the first Chromium launch may be blocked by Gatekeeper quarantine on the downloaded binary:

```bash
xattr -cr "$HOME/Library/Caches/puppeteer"
```

### Linux (including CI)

Chromium needs system libraries that are not present on a minimal distro. On Debian/Ubuntu, install them before running the app or tests:

```bash
sudo apt-get update
sudo apt-get install -y \
  libasound2 \
  libatk-bridge2.0-0 \
  libatk1.0-0 \
  libcups2 \
  libdbus-1-3 \
  libdrm2 \
  libgbm1 \
  libnss3 \
  libxcomposite1 \
  libxdamage1 \
  libxrandr2 \
  libxkbcommon0
```

For Docker images, use the `puppeteer/browsers` base image or add the same packages to your `Dockerfile`.

In rootless environments (Docker/CI), add the `--no-sandbox` argument to `launchOptions.args` in `server/api/pdf.post.ts` and run with `--disable-setuid-sandbox`.

## Vercel / Serverless

- The route uses `@sparticuz/chromium` to resolve an executable path and `puppeteer-core` (which does not download a browser) to launch it.
- Chromium runs with `--no-sandbox` and `--disable-setuid-sandbox` (`server/api/pdf.post.ts:42`), which is required in the Lambda sandbox.
- Keep `@sparticuz/chromium`'s major version in sync with the Chromium version bundled for the runtime. Bumping it may change the set of system libs required.

## Troubleshooting

**`Failed to launch the browser process!` on Linux**
Missing shared libraries. Run `ldd` on the Chromium binary to see which ones are absent, then install them (see the Debian/Ubuntu list above).

**`Error: ... requires `--no-sandbox` / cannot be run as root`**
Chromium refuses to run as root without the sandbox. Add `--no-sandbox` to `launchOptions.args` for the affected environment.

**PDF is blank or styles are missing**
The route resolves `tailwind-pdf.css` via Nitro storage and filesystem paths (`server/utils/pdfAssets.ts`), then falls back to fetching it over HTTP. If the stylesheet is stale, run `pnpm build:pdf-css`.

**Fonts are misaligned or fallback fonts render in PDF**
Local fonts are embedded as base64 Data URIs via `server/utils/pdfAssets.ts`. Ensure the font file exists in `public/fonts/<fontname>/` and that `pnpm test tests/pdfFont.spec.ts` passes. If using an external Google Font, ensure headless Chromium has outbound internet access.

**Timeout waiting for the page (`networkidle0`)**
Local fonts load instantly from memory via Data URIs without network wait. If using a Google Font, a slow connection to `fonts.googleapis.com` can stall `networkidle0` or `document.fonts.ready`.

**PDF generation is slow**
Each export spawns a full browser, so requests are rate-limited to 10 per 10 minutes per user (`server/api/pdf.post.ts:11`). Raise `server/utils/rateLimit.ts` limits only if your hosting plan can handle the CPU/memory.
