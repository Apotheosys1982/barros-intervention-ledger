---
name: eil-warm-cache
description: "Each browser test downloads the model again. Use when investigating weights downloaded again, cache miss, new tab, warm reload, offline inference."
---

# Each browser test downloads the model again

The same model revision and browser storage can be reused. Do not call a warm run a cold qualification or reset shared storage.

## Inspect

Origin, cache identity, model version and request counts. Review the current source and reproduce the symptom before editing.

## Diagnose

Inspect existing tabs and profile before loading. Check retained files and distinguish cache presence from engine readiness.

Possible mechanism — Different origins or ephemeral profiles prevent reuse.

## Correct within scope

Keep the original tab and origin, reload once with external transfers blocked and reuse stored weights. Stop if another large transfer begins.

Hold the browser origin and storage constant during routine model checks.

## Validate

Record transport bytes, warm initialization and one actual offline response. Note any eviction.
Block fresh downloads and reload the same tab before measuring the warm path.

- Origin retained
- No weight transfer
- Inference completed

## Evidence and receipt

Version 1.0.0 · proposed. Check each precedent against the current revision. Preserve approved neighboring behavior. Stop on conflicting authority or missing prerequisites.

- [EIL-075](https://barros-intervention-ledger.netlify.app/#record/EIL-075) · Verified
- [EIL-062](https://barros-intervention-ledger.netlify.app/#record/EIL-062) · Corroborated

Return the affected revision, symptom, matching IDs, applicability and exclusions, authorized diff, fresh results including failures, limitations and rollback. A recorded precedent does not authorize operations.
