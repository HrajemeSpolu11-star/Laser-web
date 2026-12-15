# Website release checklist
- [ ] Owner approves candidate commit and deployment scope.
- [ ] Run local checker and negative tests; review changes and both languages.
- [ ] Browser, mobile, keyboard, screen reader and route tests complete.
- [ ] Review product source snapshot, actual signed release state, legal information and asset rights.
- [ ] Verify Cloudflare project is laser-web, public/ root, main-only production; ensure no change to updater Worker, R2 or application.
- [ ] Deploy only after approval; verify live statuses, headers and sitemap; capture deployment ID privately.
- [ ] Confirm rollback target and record real outcome.
Commercial release additionally requires approved legal/customer support information. No new workflows, cron or automatic deployments are added by this checklist.

Portal: verify all 40 routes, CSP, module MIME types, actual mobile/keyboard/light mode, local file import/export, decode bounds, QR scan and no network transmissions. Before selling satisfy legal gate. Never claim these tests completed without evidence.

Redesign checks: all 40 routes use exactly one grouped sidebar; 320/375/768/1024/1440 viewport checks, menu keyboard and Escape, current link, no-JS access, theme, search/group filters, detail opening, image opt-in/failure, project previews and download, Lab/Relief settings, no external traffic unless opt-in. Confirm real deployment and CSP.

Current atlas acceptance: every image path resolves to a local WebP, source and licence recorded, author and conversion notice where applicable, no external preview toggle or external CSP host, missing cards show text; validate real production separately.

Revision 3 checks: versioned shell.js entry, lazy workspace import, no duplicate theme, menu Escape/focus, atlas search/reset/detail, local image mapping, tools panel selection, direct result links, stale invalid file state, QR and stand geometry. Record actual production deployment separately.

Revision 4: verify 40 routes + 404; versioned brand.css/shell.js, six home entries and gallery tiles, 13 local image SHA matches, actual desktop/mobile rendering, dropdown/Escape, drawer/inert, gallery scroll/modal/focus, dark/light switch, workspaces and link integrity. Actual production deployment and remaining cross-browser verification separate.
