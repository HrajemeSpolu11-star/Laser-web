# TEST-001 — web acceptance
1. Run static checker; break an internal link and a translation counterpart in a disposable copy, verify non-zero exit; restore.
2. Open all 14 routes in Chromium and Firefox, desktop and mobile 320/360/390/768/1280 px; no horizontal body overflow, tables scroll locally, text remains readable at 200% zoom.
3. Keyboard: Tab to skip link, Enter, focus main; traverse all navigation and language links; verify visible focus and meaningful table announcements in a screen reader.
4. Verify route pairs, title, canonical, hreflang, sitemap and 404 links; no scripts, external assets or console violations.
5. On authorised deployment only: inspect actual HTTP status 200 for routes, 404 for nonexistent path, content type, CSP, cache and referrer headers, check robots/sitemap and HTTPS. Check Cloudflare preview/production configuration separately.
6. Verify all product claims, copyright/asset rights, legal release gate and no installer link. Stop on mismatch. Record failures before approving deployment.

Portal regression: 40 routes + 404; mobile and desktop; light/dark theme persistence; keyboard; SVG/PNG downloads; invalid inputs; 17 machines, 47 materials, QR scan; no external requests or device access. Browser run pending.

Redesign scenarios: navigation open/close via hamburger and Escape, no-JS navigation, 40 active route states, sidebar on large screens, compact mobile intro, atlas six groups and 47 entries, source link and opt-in/error, preview geometry and project export, Lab/Relief panel and calculations. Browser execution not inferred from source inspection.

Updated atlas scenario: automatic same-origin imagery for 31 cards, 27 unique WebP files, explicit missing image text on 16 cards, source and licence credits; no external preview toggle or external image request.

Current revision: 40 routes + 404; shell module on public pages, lazy module on workspace only; drawer backdrop, Escape/focus, no-JS navigation; atlas 47 entries, 36 mapped images, 32 files, filter/reset/sort/detail, direct search links, tool panel selection, valid/invalid uploads, QR bounds and stand outline. Browser harness covers selected scenarios, not every browser or physical output.

Revize 4: desktop top navigation, 6 clickable entrances, 6 gallery images, 13 verified local assets, no homepage sidebar, drawer at ≤1190 px, Escape/inert/focus, horizontal gallery scroll and dialog close, dark default/light switch, all original tool routes. Both languages at 390 and 1440; test candidate and production separately.
