# AGENTS — Laser-web
Read [current status](docs/memory/STATUS.md) first, then the relevant document. Czech communication; English code and commit messages; paired Czech/English user and technical documentation. Preserve existing evidence and historical entries.
- Work on an isolated branch unless the owner explicitly requests main. One coherent commit; never force-push.
- No GitHub Actions, cron, deployment, dependency installations or changes to the application updater without explicit authorisation.
- Public content belongs only in public/. No keys, installer, tester logs, personal data, internal legal drafts or private code in that directory.
- Before a change, identify routes and paired languages; after it, run python3 scripts/check_site.py locally. Record actual results separately from planned tests. Review release gate and content register. Do not claim deployment or browser tests without evidence.
- Keep source versions, published artefacts, historic test results and plans separate. No certification, accuracy or compatibility guarantees.
- Never edit the separate laser repository for a website-only task.

Portal policy: permit only checked same-origin ES modules, no arbitrary scripts, external resources, network APIs or device APIs. Local blob previews/downloads only. Run python3 scripts/check_site.py and node --test scripts/tool-core.test.mjs before release. Browser, CSP and production verification remain separate gates.

Current design: compact shared header, grouped sidebar, mobile toggle, content-specific detail/settings panels. Do not reintroduce oversized generic illustrations or repeated link walls. Preserve route parity and no-JS navigation. Material images must be individually sourced, labelled and served locally.

Current material media policy: local WebP files only; historical external preview opt-in is superseded. Source/author/licence and transformation recorded, missing images stay explicit. Do not re-enable external image hosts without owner approval.

Current shell: versioned shell.js + lazy workspace import; preserve CSP, compact mobile layout, keyboard focus, query links and real browser evidence. Earlier external-image exception is obsolete. Do not trigger GitHub Actions. Test pure core and actual browser separately.

Current approved design: cinematic black/charcoal/orange, use `brand.css?v=4` over the existing workspace styles. Home must not have a visible desktop sidebar or the old 13 uniform cards. Keep approved individual illustration crops, six entry panels, navigation, responsive gallery and actual content. Maintain `scripts/brand-layout.mjs` as shared generator. Do not invent app screenshots, real burns or commercial availability. No external graphics service or manual Actions.
