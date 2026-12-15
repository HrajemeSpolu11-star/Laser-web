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
