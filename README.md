# Somendra Paul Studio Tools — Hero 10 (Version 1)

Installable PWA with 10 free designer/print tools. Static site, no build step.
All file processing happens in the user's browser — nothing is uploaded.

## Structure
- `index.html` — page shell, SEO/OG meta, CDN script tags (pdf-lib, JSZip, QRious)
- `styles.css` — cream/red/gold festive identity, dark mode, mobile-first
- `app.js` — tool registry, hash routing, all 10 tools
- `manifest.webmanifest`, `sw.js`, `icons/` — PWA install + offline shell
- `sitemap.xml`, `robots.txt` — SEO (domain placeholder: somendra-tools.vercel.app — update if project name differs)

## Tools
1. Image Compressor to KB (20/50/100/200/custom)
2. Passport Photo Maker (35×45mm, zoom/position, A4 print sheet, print)
3. JPG/PNG/WebP Converter (bulk + ZIP)
4. Album Spread Splitter (12×36 → left/right 12×18, cover single, ZIP)
5. Banner Size & DPI Calculator (ft/inch/cm + viewing distance)
6. Image to PDF (reorder, A4 or fit-to-image)
7. PDF Merge (reorder/remove)
8. WhatsApp Link Generator (link + QR)
9. QR Code Generator (colours, up to 2048px PNG)
10. Festival Greeting Maker (6 Bengali templates, 1080×1080 PNG)

## Deploy to Vercel (free)
Option A — GitHub: create repo (e.g. `somendra-tools`), push this folder's contents
to the repo root, then in Vercel: Add New Project → Import repo → Framework: Other →
Root Directory: `./` → Deploy. No build command, no output directory needed.

Option B — Vercel CLI from this folder:
```
vercel --prod
```
Accept defaults; it deploys the folder as a static site.

After deploy: update `sitemap.xml`/`robots.txt` domain if the project name is not
`somendra-tools`, add the site to Google Search Console, and link it from the
portfolio (somendrapaul.vercel.app).

## Known limitations
- PDF merge / image-to-PDF / ZIP / QR need internet on first load (CDN libraries);
  the app shell and other tools work offline after first visit.
- Password-protected PDFs cannot be merged.
- Passport maker does not remove photo backgrounds (no AI segmentation);
  backdrop colour only fills the frame edge. User should use a plain-background photo.
- Compressor targets JPG; extremely small targets (e.g. 5KB for a detailed photo)
  may be unreachable and the tool says so.
- Hash routing (`#tool/...`) means one indexable page for now; per-tool SEO pages
  can be split out in a later phase.
- Bengali greeting text uses device fonts; rendering is best on Android/Chrome.
