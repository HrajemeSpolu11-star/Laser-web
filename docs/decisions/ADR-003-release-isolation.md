# ADR-003 — release isolation
Context: owner wants to conserve quotas and keep the application updater independent.
Decision: one reviewed change set on a separate branch, dependency-free static checks, no new workflow or scheduled job. Production deployment requires separate approval. No automatic app-to-web sync.
Consequences: checks must be run manually, actual hosting configuration/preview behaviour remains independently verifiable. Rollback by reverting the website commit or restoring the previously approved asset deployment; never roll back the application to repair web content.
