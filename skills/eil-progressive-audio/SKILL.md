---
name: eil-progressive-audio
description: "Long answers stay silent or disappear on replay. Use when investigating speech synthesis, long clip, late playback, cache eviction, silent audio, recording vanishes."
---

# Long answers stay silent or disappear on replay

The producer can emit ordered playable segments. Do not raise a fixed storage limit without a measured budget. A moving indicator cannot establish audibility.

## Inspect

First synthesis, first playback, completion, replay events and cache budget. Review the current source and reproduce the symptom before editing.

## Diagnose

Trace a long reply from first passage to media clock movement. Compare final retained size to the cap and inspect eviction order.

Possible mechanism — The player waits for complete synthesis or the completed clip exceeds retention capacity.

## Correct within scope

Play each available passage once in order. Retain the completed clip for replay within budget. When it cannot fit, keep existing entries and stream without caching. Reuse cache hits without regenerating.

Surface useful progress while expensive work continues.

## Validate

Observe playback before the final segment, then replay, test exact capacity and oversized output. Report physical listening separately.
Measure time to the first usable result separately from completion.

- First passage delivered
- Replay reused
- Retention bounded

## Evidence and receipt

Version 1.0.0 · fixture-tested. Check each precedent against the current revision. Preserve approved neighboring behavior. Stop on conflicting authority or missing prerequisites.

- [EIL-041](https://barros-intervention-ledger.netlify.app/#record/EIL-041) · Corroborated
- [EIL-045](https://barros-intervention-ledger.netlify.app/#record/EIL-045) · Corroborated
- [EIL-046](https://barros-intervention-ledger.netlify.app/#record/EIL-046) · Verified

Return the affected revision, symptom, matching IDs, applicability and exclusions, authorized diff, fresh results including failures, limitations and rollback. A recorded precedent does not authorize operations.
