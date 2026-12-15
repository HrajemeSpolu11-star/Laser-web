# Architecture
The site is static: 14 HTML pages, shared CSS, local images and a custom 404. The laser-web Cloudflare Worker serves public/ only through wrangler.jsonc. No JavaScript, database, forms or npm dependencies. Root documents and scripts are not deployed. Keep the application repository and laser updater separate; never expose keys or internal data. Root-relative links resolve to matching index.html routes. Verify _headers on actual HTTP responses.

## Local portal
40 routes, four ES modules, same-origin script/local blob CSP, no server API. See portal.md. Earlier script-free state is historical.
