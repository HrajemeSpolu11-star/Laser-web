# ADR-002 — content evidence
Context: the product changes faster than its static marketing pages. Source features, test evidence and published binary are distinct.
Decision: maintain paired CS/EN pages, dated source snapshots and a content register. Each claim needs scope and evidence. Never publish private audit data, tester logs or unapproved legal drafts.
Consequences: manual editorial update; numeric and translation drift can be checked locally. A new source commit is not a release. Candidate decision, review with owner.
