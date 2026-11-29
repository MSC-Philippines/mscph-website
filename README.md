# mscph.org: Microsoft Student Community Philippines

A static Next.js 16 site for **MSC PH**. It's currently a single "Coming soon in 2027" landing page, set up for search engines (SEO) and AI answer engines (AISO) so the brand gets indexed and cited correctly before any content exists.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to ./out
npx serve out   # preview the exported site
```

## Where things live

| What | File |
|---|---|
| Name, description, URL, keywords, social links, theme color | `src/lib/site.ts` |
| `<head>` metadata (title, canonical, Open Graph, Twitter, robots) | `src/app/layout.tsx` |
| Structured data (Organization, WebSite, WebPage) | `src/components/JsonLd.tsx` |
| Landing page | `src/app/page.tsx` |
| Hero (built from Figma frame "MSC 1", node `568:1853`) | `src/components/hero/` (`design.ts` has the geometry and tokens) |
| Hero assets (grid, stars, halftone) | `public/hero/` |
| Share image (screenshot of the live hero, 1200×630) | `src/app/opengraph-image.jpg`, `twitter-image.jpg` (+ `.alt.txt`) |
| Favicon and app icons (from the MSC PH logo) | `src/app/favicon.ico` (16/32/48), `src/app/icon.png` (192), `src/app/apple-icon.png` (180, on white), `public/logo-512.png` (manifest and structured-data logo) |
| robots.txt (explicitly allows search and AI crawlers) | `src/app/robots.ts` |
| sitemap.xml / web manifest | `src/app/sitemap.ts`, `src/app/manifest.ts` |
| AI-readable site summary | `public/llms.txt` |
| Build and deploy to GitHub Pages | `.github/workflows/deploy.yml` |

The about text, mission and vision live in `src/lib/site.ts`. They're used only in metadata, structured data and `public/llms.txt` (keep `llms.txt` in sync by hand); they aren't shown on the page.

**Regenerating the share image** (e.g. when the hero changes): run `npm run build`, serve `out/`, and screenshot the page in headless Chrome/Edge at exactly 1200×630 with `--force-device-scale-factor=1`, with the footer hidden and `.hero-float` animation off. Save it as JPEG to both `src/app/opengraph-image.jpg` and `src/app/twitter-image.jpg`.

When you add social profiles, put them in `site.sameAs`. When you add pages, list them in `sitemap.ts` and `public/llms.txt`.

### Hero implementation notes

- The composition is laid out in Figma design pixels on a 7393×7317 artboard. `u(px)` in `design.ts` converts them to container-query units, so the hero scales as one piece. Background layers cover the viewport, and the foreground fits inside it.
- The Figma effects are re-created in CSS and SVG: Texture (rough edges, via SVG displacement filters in `TextureFilters.tsx`), the frame Noise (an overlay), the 45px outside stroke on the labels (`-webkit-text-stroke` with `paint-order: stroke fill`), and the drop shadows.
- `halftone.jpg` is the Figma halftone image, cropped to the area Figma shows and downscaled from 13 MB. It's displayed at 8% opacity with `color-burn`.
- "Coming soon in 2027" sits in the original `#AchieveMore` slot.
- **Star shader.** Each star has Figma's "Dither" effect (Bayer 2x2, 3 levels, pixel size 1). It runs through `@figma/expressive-components` (`ShaderEffect`) and the shader module Figma exported, which is kept verbatim in `src/lib/custom-effects/` and excluded from ESLint. `StarShader.tsx` always renders the plain star, including in the static HTML. Only in browsers with WebGPU and HTML-in-Canvas does it lazy-load the effect (a separate ~25 KB chunk) and stack the shader canvas exactly on top. The canvas is transparent until it draws, so the stars never blink in or go missing if GPU setup is slow or fails.
- **CSS modules don't work here.** The scaffold's Turbopack rule (`"*.css"` → `@tailwindcss/turbopack`) treats `.module.css` files as global CSS, so the hero uses a plain stylesheet with `hero-*` class names.

`cacheComponents` is intentionally **off**. With `output: "export"`, the metadata routes need `export const dynamic = "force-static"`, which Cache Components rejects, and a fully static site gets nothing from Cache Components anyway.

## Deploy (GitHub Pages + Cloudflare DNS)

The site is hosted on GitHub Pages from `MSC-Philippines/mscph-website`. Every push to `main` runs `.github/workflows/deploy.yml`, which lints, builds the static export and publishes `out/`. You can also re-run it from the repo's **Actions** tab ("Run workflow"). The custom domain `mscph.org` is set in **Settings → Pages**.

1. In Cloudflare DNS for `mscph.org`, set these records to **DNS only (grey cloud)**, at least until GitHub has issued the HTTPS certificate:
   - `A` `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `AAAA` `@` → `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `CNAME` `www` → `msc-philippines.github.io`
2. Recommended: verify the domain for the org (GitHub → org **Settings → Pages → Add a domain**). It gives you a `TXT` record to add in Cloudflare, which stops anyone else's Pages site from claiming `mscph.org`.
3. Once the certificate is issued, tick **Enforce HTTPS** in **Settings → Pages**.
4. **Important for AI search:** in Cloudflare → *AI Crawl Control* (Security → Bots), turn **off** "Block AI bots" and the **managed robots.txt**. Either one silently overrides this site's robots.txt and blocks ChatGPT, Claude, Perplexity and others from reading the site.
5. After it's live, verify the domain and submit `https://mscph.org/sitemap.xml` in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters). Bing powers Copilot and ChatGPT search. Then, in Search Console, use **URL Inspection → Request indexing** on `https://mscph.org/`. Google only replaces the grey globe in results with the site's favicon after it recrawls the homepage, which can take days to a few weeks.
6. Check structured data with the [Rich Results Test](https://search.google.com/test/rich-results) or [validator.schema.org](https://validator.schema.org/).
