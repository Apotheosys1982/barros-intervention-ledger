---
name: eil-dependency-owner
description: "A host silently diverges from its runtime. Use when investigating package boundary, vendored copy, consumer version drift, stale runtime, dependency mismatch, rendering regression, scene-specific engine fork."
---

# A host silently diverges from its runtime

A reusable component has its own lifecycle. Do not move application-specific data into a shared runtime for convenience.

## Inspect

Import graph, lock file, package artifact and installed runtime identity. Review the current source and reproduce the symptom before editing.

## Diagnose

Trace the executable path to its source and compare the public package to the version actually resolved by the consumer.

Possible mechanism — The consumer ships a copied implementation or resolves a different package.

## Correct within scope

Fix the behavior at its owner. Test the independent package before pinning the consumer to that revision. Recover, resolve, consume, extend, verify and propagate. Move scene calibration into explicit consumer inputs. Require two independently authored scenes on the same package.

A fix must survive the adjacent workflows that already work.

## Validate

Install from a clean artifact, run both suites and inspect the version at the final delivery point. Exercise a downstream consumer without importing the source application’s business rules. Capture the original application and the migrated one with the same camera, scene assets, profile and resolution. Compare output pixels and native fields. Break the import and reject any silent fallback.
Replay the original failure and the previously successful path.

- Owner suite passed
- Resolved dependency matches
- Consumer suite passed

## Evidence and receipt

Version 1.2.0 · proposed. Check each precedent against the current revision. Preserve approved neighboring behavior. Stop on conflicting authority or missing prerequisites.

- [EIL-058](https://barros-intervention-ledger.netlify.app/#record/EIL-058) · Documented
- [EIL-076](https://barros-intervention-ledger.netlify.app/#record/EIL-076) · Verified
- [EIL-077](https://barros-intervention-ledger.netlify.app/#record/EIL-077) · Verified
- [EIL-078](https://barros-intervention-ledger.netlify.app/#record/EIL-078) · Verified
- [EIL-117](https://barros-intervention-ledger.netlify.app/#record/EIL-117) · Corroborated
- [EIL-119](https://barros-intervention-ledger.netlify.app/#record/EIL-119) · Corroborated
- [EIL-128](https://barros-intervention-ledger.netlify.app/#record/EIL-128) · Corroborated
- [EIL-133](https://barros-intervention-ledger.netlify.app/#record/EIL-133) · Documented

Return the affected revision, symptom, matching IDs, applicability and exclusions, authorized diff, fresh results including failures, limitations and rollback. A recorded precedent does not authorize operations.
