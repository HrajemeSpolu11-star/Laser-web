# Operations and deployment
Existing configuration specifies laser-web, workers.dev, preview_urls false, assets ./public and 404-page. Actual Cloudflare state, build triggers, logs, DNS and caching require separate review. Do not change production without instruction. Check the release checklist before deployment; afterwards verify HTTP 200/404, CSP, robots, sitemap and appearance. Rollback applies only to the website. Do not touch the application's R2 updates.

Existing deployment configuration retained. Verify actual HTTP headers, MIME and module loads after publication.

Verify production CSP and preview availability on explicit opt-in. No third-party image request without opt-in. Provider failure must degrade to text.

Verify local /assets/material-photos/*.webp paths in production and no external image loading. 16 cards still lack evidenced imagery.
