# EIL-FUNCTIONAL-INTEGRITY-001

Run `node tools/eil.mjs search "simulated OCR"`. Review EIL-111 through EIL-114, each source link and applicable scope. The cited pilot shows the prior implementation. The decisions summarize the private operator review of December 24. Its transcript stays private.

## Reviewer contract

Import qualify from tools/acceptance.mjs. Supply trusted rules with unique id, owner, files relative to its root, proof identifiers and release (candidate or open). Independently supply roots, a dependencyCheck callback and approved test functions. Requirements declare matching id, owner, implementation paths, proof and release plus simulation, dependency and remaining limitations. Run against an isolated reviewed checkout. Never dynamically execute candidate commands. Reject extra, missing and reassigned obligations. Require fresh tests and a SHA-256 receipt for each proof. Use the returned implementation hashes for traceability and keep open rows with the result. A digest records provenance, it cannot establish relevance or honesty.

Reviewers must independently verify that the policy covers the operator's request, the selected tests use independent inputs, the actual source is built and the receipts describe the intended environment. Protect the rules and runner separately during review. No claim of resistance to a maintainer who can rewrite both. Production and human acceptance require separate decisions.

[Regression fixtures](../tests/acceptance.test.mjs) check protocol failure modes. The Gateway release exercises a real browser, a substituted reader and the actual application owner packages. This adds no inference or application dependency to the Ledger. The skill remains proposed until a separate independent agent trial.

## Product coverage

For shared deployments, reconcile products, hosts and entry actions before testing. Consult the [coverage contract](WORKSPACES.md). Run npm run qualify:release for live scope. Inventory changes require independent review. Report missed applications explicitly. A checked-in receipt proves a past observation only. The public handoff remains suspended until the operator changes that instruction.

Apply [the independent inheritance gate](INHERITANCE.md) in addition to workflow acceptance. Require a reviewer-controlled comparison in each consumer.
