# Operations and deployment
Existing configuration specifies laser-web, workers.dev, preview_urls false, assets ./public and 404-page. Actual Cloudflare state, build triggers, logs, DNS and caching require separate review. Do not change production without instruction. Check the release checklist before deployment; afterwards verify HTTP 200/404, CSP, robots, sitemap and appearance. Rollback applies only to the website. Do not touch the application's R2 updates.

Existing deployment configuration retained. Verify actual HTTP headers, MIME and module loads after publication.

History: external opt-in was retired.

Verify local /assets/material-photos/*.webp paths in production and no external image loading. 16 cards still lack evidenced imagery.

Current imagery: 32 local WebP files / 36 cards. Verify module MIME, versioned assets and no automatic external previews in production.

Revision 4: existing Cloudflare main deployment, no Wrangler/CSP changes. Verify brand.css?v=4, shell.js?v=4, thirteen local WebPs and existing workspace module loading. Theme preference key paprsek-theme-v4 defaults to dark.
