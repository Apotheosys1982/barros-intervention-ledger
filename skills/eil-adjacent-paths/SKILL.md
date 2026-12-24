---
name: eil-adjacent-paths
description: "A feature passes alone and fails in context. Use when investigating collision, occlusion, landing, replay stuck, wrong library, disconnected controls."
---

# A feature passes alone and fails in context

A multi-step workflow can be reproduced. Static captures cannot validate a transition.

## Inspect

Steps, input trace and known working neighboring workflow. Review the current source and reproduce the symptom before editing.

## Diagnose

Replay from entry to exit. Check ownership, state and visible output at each boundary, including a second pass.

Possible mechanism — An adjacent state transition breaks an otherwise working component.

## Correct within scope

Repair the earliest broken transition. Keep independent movement, input and view states separate.

A fix must survive the adjacent workflows that already work.

## Validate

Exercise the failure sequence, its neighboring path and a replay with state reset.
Replay the original failure and the previously successful path.

- Original flow passes
- Neighbor passes
- Replay passes

## Evidence and receipt

Version 1.0.0 · proposed. Check each precedent against the current revision. Preserve approved neighboring behavior. Stop on conflicting authority or missing prerequisites.

- [EIL-012](https://barros-intervention-ledger.netlify.app/#record/EIL-012) · Documented
- [EIL-013](https://barros-intervention-ledger.netlify.app/#record/EIL-013) · Documented
- [EIL-018](https://barros-intervention-ledger.netlify.app/#record/EIL-018) · Documented
- [EIL-022](https://barros-intervention-ledger.netlify.app/#record/EIL-022) · Documented
- [EIL-023](https://barros-intervention-ledger.netlify.app/#record/EIL-023) · Documented
- [EIL-025](https://barros-intervention-ledger.netlify.app/#record/EIL-025) · Documented
- [EIL-026](https://barros-intervention-ledger.netlify.app/#record/EIL-026) · Verified
- [EIL-036](https://barros-intervention-ledger.netlify.app/#record/EIL-036) · Verified
- [EIL-076](https://barros-intervention-ledger.netlify.app/#record/EIL-076) · Verified

Return the affected revision, symptom, matching IDs, applicability and exclusions, authorized diff, fresh results including failures, limitations and rollback. A recorded precedent does not authorize operations.
