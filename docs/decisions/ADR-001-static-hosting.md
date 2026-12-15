# ADR-001 — static hosting
Context: product website does not need accounts, server logic or payments. Existing site uses Cloudflare Workers assets and no dependencies.
Decision: retain plain HTML/CSS, local images and public/ as the only deployment directory. No framework, external fonts, JS or API. Do not repurpose the application update worker.
Consequences: low complexity and attack surface; duplicated HTML requires parity checks. Review this decision before adding commerce or dynamic functionality. Existing architecture retained, not a new owner approval.
