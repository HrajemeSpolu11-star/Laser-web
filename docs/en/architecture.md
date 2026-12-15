# Architecture
The site is static: 14 HTML pages, shared CSS, local images and a custom 404. The laser-web Cloudflare Worker serves public/ only through wrangler.jsonc. No JavaScript, database, forms or npm dependencies. Root documents and scripts are not deployed. Keep the application repository and laser updater separate; never expose keys or internal data. Root-relative links resolve to matching index.html routes. Verify _headers on actual HTTP responses.

## Local portal
40 routes, four ES modules, same-origin script/local blob CSP, no server API. See portal.md. Earlier script-free state is historical.

Revision: shared static shell in each HTML, accessible without JS and collapsed on mobile with script. Fifth ES module material-media.js records provenance. CSP permits opt-in images only from ambientCG and Wikimedia. Inputs and computations remain local.

Atlas uses local images only again; CSP img-src 'self' blob: and connect-src 'none'. Original URLs remain provenance data and source links only.

Current: shell.js (~2.6 kB) on all 40 public pages, portal.js and four data/core modules dynamically loaded only for workspaces. Versioned asset URLs avoid old cache collisions. No new runtime server API or external service.

Revision 4: shared static `scripts/brand-layout.mjs` generates header and home in both languages; `node scripts/apply-brand.mjs` regenerates HTML locally without dependencies. Versioned brand.css/shell.js v4, unchanged portal.js v3 and tool core. Thirteen local WebPs under public/assets/showcase; no new API or external image service.
