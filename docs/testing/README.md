# Testování webu
Před commitem: python3 scripts/check_site.py (stdlib only). Poté python3 -m http.server 8080 --directory public. Tento server netestuje Cloudflare hlavičky, HTTPS ani vlastní 404.
[Scénáře](scenarios/TEST-001-web.md) · [Výsledky](results/2026-12-15-static.md). Testy mají konkrétní datum, revizi, prostředí a stav; nepoužívat počet assertions jako certifikaci WCAG či bezpečnosti.

Portal: node --test scripts/tool-core.test.mjs tests pure algorithms, python3 scripts/check_site.py tests source/routes. Browser manual scenarios: file selection, PNG/SVG download, responsive view, theme, keyboard, search and comparison; production checks separate.

Redesign regression: validate sidebar/link parity, mobile disclosure, desktop details, theme contrast, project thumbnails, material source map and CSP. Real browser/HTTP results must not be inferred from syntax checks.

Revision 3: `npm test` / `npm run check` are local entry points without dependencies; connected runtime ran equivalent seven core test groups and selected Chromium layout + all workspace handler cases. See 2026-12-15-ux-performance.md; do not infer full production/browser certification.
