# AGENTS — Laser-web
Read [current status](docs/memory/STATUS.md) first, then the relevant document. Czech communication; English code and commit messages; paired Czech/English user and technical documentation. Preserve existing evidence and historical entries.
- Work on an isolated branch unless the owner explicitly requests main. One coherent commit; never force-push.
- No GitHub Actions, cron, deployment, dependency installations or changes to the application updater without explicit authorisation.
- Public content belongs only in public/. No keys, installer, tester logs, personal data, internal legal drafts or private code in that directory.
- Before a change, identify routes and paired languages; after it, run python3 scripts/check_site.py locally. Record actual results separately from planned tests. Review release gate and content register. Do not claim deployment or browser tests without evidence.
- Keep source versions, published artefacts, historic test results and plans separate. No certification, accuracy or compatibility guarantees.
- Never edit the separate laser repository for a website-only task.
