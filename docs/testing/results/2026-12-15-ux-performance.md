# UX and runtime verification — 2026-12-15

- Source audit: 41 HTML files in three batches, 569 + 620 + 574 = 1763 link/ID checks, zero failures. Repository inventory and documentation review.
- Seven pure core test groups executed against stored source using equivalent assertion harness in connected JS runtime; passed. Not an actual Node CLI invocation.
- Real Cloudflare Chromium production baseline at 360 px: 47 cards/31 images, first card top 601 px, height 470 px; home, Lab and tools loaded without alert. Inline measurement injection blocked by production CSP; read-only DOM scrape used instead.
- Real Chromium candidate HTML assembled from stored CSS and JS, not deployed URL: atlas at 360 and 1440 px. At 360 px first card top 440.06 px, height 282 px before additional source image swaps; 47 cards/31 mapped images, no error. Screenshot visually inspected at 360×800. At 1440 px 47 cards/31 images, no error.
- Real Chromium iframe interaction harness: ten workspace types in Czech and English. 18 passed initially, atlas image count failed because network image requests were deliberately blocked. Repeated atlas cases with valid embedded test image data, both passed (47 cards, 36 image slots, filter, detail, close and reset). This is a workspace harness, not a full production navigation or actual thumbnail network test.
- Remaining: full visual route coverage, Firefox/Safari, screen reader, physical devices, performance with network throttling, real export/import files and final deployment verification. No GitHub Actions manually invoked.
