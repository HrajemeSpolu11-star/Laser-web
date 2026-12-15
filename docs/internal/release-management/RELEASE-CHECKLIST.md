# Website release checklist
- [ ] Owner approves candidate commit and deployment scope.
- [ ] Run local checker and negative tests; review changes and both languages.
- [ ] Browser, mobile, keyboard, screen reader and route tests complete.
- [ ] Review product source snapshot, actual signed release state, legal information and asset rights.
- [ ] Verify Cloudflare project is laser-web, public/ root, main-only production; ensure no change to updater Worker, R2 or application.
- [ ] Deploy only after approval; verify live statuses, headers and sitemap; capture deployment ID privately.
- [ ] Confirm rollback target and record real outcome.
Commercial release additionally requires approved legal/customer support information. No new workflows, cron or automatic deployments are added by this checklist.
