---
name: eil-viewport
description: "Controls disappear during touch input. Use when investigating keyboard covers composer, phone clipping, safe area, thumb hides feedback, installed app."
---

# Controls disappear during touch input

The visible area changes during interaction. A desktop resize alone cannot establish installed phone acceptance.

## Inspect

Viewport offsets, control bounds and installed revision. Review the current source and reproduce the symptom before editing.

## Diagnose

Focus a populated composer. Compare its bottom with visualViewport offsetTop plus height and check the actual tap target.

Possible mechanism — Layout uses the unfocused viewport or places status under the pointer.

## Correct within scope

Anchor input to the visible area, account for insets once and move feedback away from the touch point.

Judge controls where the hand, keyboard and browser chrome compete for space.

## Validate

Type, scroll, rotate, dismiss and reopen. Record the exact display mode and any physical test gap.
Exercise the real input sequence in the smallest supported viewport.

- Focused control visible
- Reopen succeeds

## Evidence and receipt

Version 1.0.0 · proposed. Check each precedent against the current revision. Preserve approved neighboring behavior. Stop on conflicting authority or missing prerequisites.

- [EIL-005](https://barros-intervention-ledger.netlify.app/#record/EIL-005) · Documented
- [EIL-021](https://barros-intervention-ledger.netlify.app/#record/EIL-021) · Corroborated
- [EIL-032](https://barros-intervention-ledger.netlify.app/#record/EIL-032) · Documented
- [EIL-033](https://barros-intervention-ledger.netlify.app/#record/EIL-033) · Documented
- [EIL-034](https://barros-intervention-ledger.netlify.app/#record/EIL-034) · Documented
- [EIL-047](https://barros-intervention-ledger.netlify.app/#record/EIL-047) · Accepted
- [EIL-082](https://barros-intervention-ledger.netlify.app/#record/EIL-082) · Documented
- [EIL-096](https://barros-intervention-ledger.netlify.app/#record/EIL-096) · Corroborated

Return the affected revision, symptom, matching IDs, applicability and exclusions, authorized diff, fresh results including failures, limitations and rollback. A recorded precedent does not authorize operations.
