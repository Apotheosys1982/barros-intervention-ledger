---
name: eil-input-chain
description: "A visible control fails to trigger its action. Use when investigating touch ignored, gesture blocked, missing grab, wrong target, input timing."
---

# A visible control fails to trigger its action

The action is authorized and reachable through a visible control. Do not treat automated playback as proof of human input.

## Inspect

Touch coordinates, target, event ordering and visible response. Review the current source and reproduce the symptom before editing.

## Diagnose

Follow touch from hit testing to state change. Vary rotation, timing and overlapping controls one at a time.

Possible mechanism — The gesture is bound to an unrelated animation state or routed to a different target.

## Correct within scope

Separate action eligibility from unrelated animation phases and keep acknowledgement visible outside the contact zone.

Judge controls where the hand, keyboard and browser chrome compete for space.

## Validate

Test both valid and invalid targets, tap versus hold and the preceding control path. Inspect disclosures before selection and verify an independent marker on the last page of a scan.
Exercise the real input sequence in the smallest supported viewport.

- Gesture registered
- Visible result observed

## Evidence and receipt

Version 1.1.0 · proposed. Check each precedent against the current revision. Preserve approved neighboring behavior. Stop on conflicting authority or missing prerequisites.

- [EIL-005](https://barros-intervention-ledger.netlify.app/#record/EIL-005) · Documented
- [EIL-013](https://barros-intervention-ledger.netlify.app/#record/EIL-013) · Documented
- [EIL-021](https://barros-intervention-ledger.netlify.app/#record/EIL-021) · Corroborated
- [EIL-025](https://barros-intervention-ledger.netlify.app/#record/EIL-025) · Documented
- [EIL-026](https://barros-intervention-ledger.netlify.app/#record/EIL-026) · Verified
- [EIL-121](https://barros-intervention-ledger.netlify.app/#record/EIL-121) · Corroborated
- [EIL-122](https://barros-intervention-ledger.netlify.app/#record/EIL-122) · Corroborated
- [EIL-123](https://barros-intervention-ledger.netlify.app/#record/EIL-123) · Corroborated

Return the affected revision, symptom, matching IDs, applicability and exclusions, authorized diff, fresh results including failures, limitations and rollback. A recorded precedent does not authorize operations.
