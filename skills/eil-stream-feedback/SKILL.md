---
name: eil-stream-feedback
description: "Slow operations appear frozen. Use when investigating blinking dots, waiting indicator, sudden text, no feedback, streaming reply."
---

# Slow operations appear frozen

An operation can take long enough to need a visible pending state. Never present unvalidated partial facts or hidden reasoning as progress.

## Inspect

Frame sequence, reduced motion preference and completion trace. Review the current source and reproduce the symptom before editing.

## Diagnose

Inspect multiple frames across an actual wait. Compare time to acknowledgement and first permitted content against completion.

Possible mechanism — A pending state renders once or waits behind the expensive operation.

## Correct within scope

Render pending state before expensive work. Update progress accessibly and stream approved content without duplicating the final reply.

Surface useful progress while expensive work continues.

## Validate

Exercise slow, fast, canceled and failed tasks. Check that no stale pending state remains.
Measure time to the first usable result separately from completion.

- Pending visible
- Completion clears pending

## Evidence and receipt

Version 1.0.0 · proposed. Check each precedent against the current revision. Preserve approved neighboring behavior. Stop on conflicting authority or missing prerequisites.

- [EIL-065](https://barros-intervention-ledger.netlify.app/#record/EIL-065) · Verified
- [EIL-068](https://barros-intervention-ledger.netlify.app/#record/EIL-068) · Verified
- [EIL-081](https://barros-intervention-ledger.netlify.app/#record/EIL-081) · Documented

Return the affected revision, symptom, matching IDs, applicability and exclusions, authorized diff, fresh results including failures, limitations and rollback. A recorded precedent does not authorize operations.
