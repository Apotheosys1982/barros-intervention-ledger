---
name: eil-incident-history
description: "A recurring problem loses its history. Use when investigating same defect returns, no owner, service unavailable, incident forgotten."
---

# A recurring problem loses its history

Recovery spans multiple attempts or sessions. Private conversation text is unnecessary for operational receipts.

## Inspect

Incident ID, authorized owner and last observed failure. Review the current source and reproduce the symptom before editing.

## Diagnose

Find the first failed attempt and last known good run. Distinguish an unresolved dependency from completed repair.

Possible mechanism — Only the final successful attempt was saved.

## Correct within scope

Append observations, attempted changes, blockers and next owner. Set a bounded follow-up check if authorized.

Keep the operator decision, attempted fix and actual outcome distinguishable.

## Validate

Reopen the incident in a fresh session and verify that both failed and successful evidence remain discoverable. Separate the failure account from the release receipt and label untested operations.
Preserve the failed attempt when recording a correction.

- Failure retained
- Follow-up traceable

## Evidence and receipt

Version 1.1.0 · proposed. Check each precedent against the current revision. Preserve approved neighboring behavior. Stop on conflicting authority or missing prerequisites.

- [EIL-037](https://barros-intervention-ledger.netlify.app/#record/EIL-037) · Corroborated
- [EIL-038](https://barros-intervention-ledger.netlify.app/#record/EIL-038) · Corroborated
- [EIL-044](https://barros-intervention-ledger.netlify.app/#record/EIL-044) · Corroborated
- [EIL-125](https://barros-intervention-ledger.netlify.app/#record/EIL-125) · Documented

Return the affected revision, symptom, matching IDs, applicability and exclusions, authorized diff, fresh results including failures, limitations and rollback. A recorded precedent does not authorize operations.
