# Website threat model
Assets: integrity of marketing claims, source repository, hosting account, public assets, DNS and visitor operational data. Trust boundaries: contributor → GitHub → Cloudflare build → static visitor; desktop application and signed update service are separate.
| Threat | Control in source | Residual risk |
|---|---|---|
| malicious script or injected markup | CSP default none, no scripts/forms, review | actual header deployment and account compromise |
| framing and MIME confusion | frame-ancestors none, DENY, nosniff | host settings must be confirmed |
| accidental private data publication | public/ deployment boundary, ignore env files | tracked files and public repo history still visible |
| misleading downloads or claims | no checkout/download link; dated evidence | account compromise or editorial drift |
| external tracking | no third-party assets/analytics in source | provider logs and settings unknown |
| denial or stale cache | static assets and short asset cache | provider outages, cache invalidation |
No user data collection in site code. Never infer absence of hosting logs from the static source. Access controls and runtime verification remain open.

Portal adds untrusted local text/image input, same-origin modules, blob preview/download, local theme preference. Limits: 200 kB text, 8 MB image, 20 MP decoded image check, 512 px output, 17 ASCII QR characters. Browser image decoding can allocate before dimension checks; keep bounded file size. Do not mount imported SVG or grant network/device access.

External image exception: after opt-in, only ambientCG and Wikimedia image hosts may be contacted. No referrer, no external scripts, no file transmission; providers receive network metadata. Links are user-initiated. No server proxy.

External image exception removed: all material thumbnails are same-origin static files; source links are user-initiated. No third-party image traffic or user file transmission.

Revision 3: invalid numeric/QR/raster inputs rejected, stale Lab export invalidated on new input, file read generation guard prevents old asynchronous overwrite. Same-origin CSP unchanged; external-image exception remains retired.

Revision 4 UI adds disclosure menu and local image gallery dialog. Static markup, textContent for labels, same-origin assets, no network APIs. Mobile navigation blocks main/footer while open; Escape and focus handling verified in browser harness. No change to CSP or local file processing.
