# Security — Paprsek website
Scope: static HTML, CSS, local images and Cloudflare asset configuration. No application updater, controller interface, licence generation, payments or user accounts here.
Report suspected security problems privately to the project owner through an approved channel; no public disclosure of exploitable details, secrets or customer data. A dedicated verified public contact is pending; do not invent one. Do not test production destructively.
Default policy: only same-origin checked module scripts; no forms, frames, external assets or connection APIs; restrict write permissions; review changes before deployment. Cloudflare account protection, operational logs, domains and actual response headers require separate verification.
See [threat model](docs/internal/security/THREAT-MODEL.md), [incident response](docs/internal/security/INCIDENT-RESPONSE.md) and [release checklist](docs/internal/release-management/RELEASE-CHECKLIST.md).

Portal exception: script-src 'self', img-src 'self' blob:; connect-src 'none', form-action 'none', no device APIs. Local input bounds and textContent/DOM construction; untrusted SVG is parsed, never inserted into page. No telemetry or data transfer by tool code. File decode and browser testing still require verification.

Historical design (retired): atlas images required explicit user opt-in. Only acg-media.struffelproductions.com and upload.wikimedia.org are added to img-src; referrer suppressed. connect-src remains none. Source links noopener noreferrer. No upload, external scripts or device access. Missing previews degrade to text.

Atlas now serves local WebP only. Removed external image hosts from CSP; img-src 'self' blob: restored, connect-src none. Source/licence links are user-initiated. Prior external-image exception is superseded.

Current policy: same-origin ES modules only, img-src 'self' blob:, connect-src 'none', no external image loads, forms, payment or device interfaces. Audit hardens invalid input and stale file/preview state; input size bounds remain. Earlier external-image paragraph is historical.

Brand revision 4: same-origin local WebP and stylesheet, native details navigation and gallery dialog; no external image sources, uploads, account auth or extra API calls. Keyboard focus is returned on modal close and drawer closure. Mobile drawer makes main/footer inert. Existing CSP and deployment are unchanged.
