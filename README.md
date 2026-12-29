# Somendra Paul Studio Tools — 21 tools live

Installable PWA with 21 free designer/print tools (Hero 10 + Wedding Album Maker + Batch 2 image/photo/PDF tools). Static site, no build step.
All file processing happens in the user's browser — nothing is uploaded.

## Structure
- `index.html` — page shell, SEO/OG meta, CDN script tags (pdf-lib, JSZip, QRious)
- `styles.css` — black-and-white identity, dark mode, mobile-first
- `app.js` — tool registry, hash routing, 20 tools (all except Album Maker)
- `album.js` / `album.css` — Wedding Album Maker (auto layout, editing, JPG/PDF/ZIP export, saved project in IndexedDB)
- `manifest.webmanifest`, `sw.js`, `icons/` — PWA install + offline shell
- `sitemap.xml`, `robots.txt` — SEO (domain placeholder: somendra-tools.vercel.app — update if project name differs)

## Tools
1. Wedding Album Maker (12×36 / 12×24 / custom spreads, cover page, auto build, 20 layouts, crop/zoom/rotate, captions, 300 DPI JPG/ZIP/PDF export, project save on device)
2. Image Compressor to KB (20/50/100/200/custom)
3. Passport Photo Maker (35×45mm, zoom/position, A4 print sheet, print)
4. JPG/PNG/WebP Converter (bulk + ZIP)
5. Album Spread Splitter (12×36 → left/right 12×18, cover single, ZIP)
6. Banner Size & DPI Calculator (ft/inch/cm + viewing distance)
7. Image to PDF (reorder, A4 or fit-to-image)
8. PDF Merge (reorder/remove)
9. WhatsApp Link Generator (link + QR)
10. QR Code Generator (colours, up to 2048px PNG)
11. Festival Greeting Maker (6 festival templates, 1080×1080 PNG)
12. Image Resizer (exact px, 25/50/75/100% scale, aspect lock, JPG/PNG/WebP)
13. Image Cropper (Free/1:1/4:3/3:2/16:9/9:16, zoom + position)
14. White Background Remover (tolerance + edge softness, checkerboard preview, auto-trim, transparent PNG)
15. Watermark Adder (multi-image, corner/center/tiled, size + opacity, ZIP)
16. Album Page Joiner (left + right 12×18 → 12×36 spread, height match, centre guide)
17. Photo Collage Maker (auto grid 2–9, Square/Story/Landscape, gap, black/white bg)
18. Signature Resizer to KB (10/20/50/custom KB, 300/400/600px, contrast clean-up)
19. Profile Picture Cropper (circular guide, 512/1024px PNG/JPG)
20. Photo Adjust & Filters (brightness/contrast/saturation + 5 filter presets)
21. PDF Split (page ranges like 1-3,5,8-10; split every page to ZIP)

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
- Album Maker ZIP/PDF export, PDF merge, image-to-PDF and QR need internet on first load (CDN libraries);
  the app shell and other tools work offline after first visit.
- Password-protected PDFs cannot be merged or split.
- Passport maker does not remove photo backgrounds (no AI segmentation);
  backdrop colour only fills the frame edge. User should use a plain-background photo.
- Compressor targets JPG; extremely small targets (e.g. 5KB for a detailed photo)
  may be unreachable and the tool says so.
- Hash routing (`#tool/...`) means one indexable page for now; per-tool SEO pages
  can be split out in a later phase.
