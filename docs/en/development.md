# Development and maintenance
Read STATUS, make changes on a separate branch and update both language pages. Run python3 scripts/check_site.py, python3 -m http.server 8080 --directory public and manual scenarios. Do not create a CI workflow. The owner approves deployment; no application build is needed for this static site. An application release does not automatically change the website. Record commit, findings, limitations and rollback.

Portal: use node --test scripts/tool-core.test.mjs alongside python3 scripts/check_site.py. Verify in a real browser according to scenarios.

When changing navigation preserve paired tree, one current link and no-JS access. New image sources require material-media.js and register updates; verify rights and actual content.
