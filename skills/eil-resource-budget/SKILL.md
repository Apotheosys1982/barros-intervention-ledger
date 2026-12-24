---
name: eil-resource-budget
description: "Test setup exhausts memory or storage. Use when investigating disk full, browser crashes, slow startup, temporary media, repeated downloads."
---

# Test setup exhausts memory or storage

Measurements can be taken on the target workload. Do not delete originals or assume all large files are disposable.

## Inspect

Storage and memory observations before and after each phase. Review the current source and reproduce the symptom before editing.

## Diagnose

Measure one warm run. Separate unique sources, caches, generated media and active processes. Locate the largest delta.

Possible mechanism — Repeated setup or retained temporary outputs increase the working set.

## Correct within scope

Reuse the active environment, bound parallel jobs and stage the selected assets only. Remove authorized scratch outputs only after proving recovery.

Account for storage and interactive cost before repeating expensive work.

## Validate

Compare peak and residual cost against the prior run and reproduce the original operation.
Measure the incremental cost and retain a recovery path.

- Resource delta measured
- Unique work retained

## Evidence and receipt

Version 1.0.0 · proposed. Check each precedent against the current revision. Preserve approved neighboring behavior. Stop on conflicting authority or missing prerequisites.

- [EIL-027](https://barros-intervention-ledger.netlify.app/#record/EIL-027) · Verified
- [EIL-028](https://barros-intervention-ledger.netlify.app/#record/EIL-028) · Documented
- [EIL-050](https://barros-intervention-ledger.netlify.app/#record/EIL-050) · Documented
- [EIL-062](https://barros-intervention-ledger.netlify.app/#record/EIL-062) · Corroborated
- [EIL-075](https://barros-intervention-ledger.netlify.app/#record/EIL-075) · Verified

Return the affected revision, symptom, matching IDs, applicability and exclusions, authorized diff, fresh results including failures, limitations and rollback. A recorded precedent does not authorize operations.
