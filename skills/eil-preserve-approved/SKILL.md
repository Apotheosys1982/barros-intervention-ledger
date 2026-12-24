---
name: eil-preserve-approved
description: "A local edit damages accepted work. Use when investigating heel changed, adjacent geometry distorted, approved asset replaced, rejected rider."
---

# A local edit damages accepted work

There is a fixed approved baseline. Do not freeze a region the operator explicitly reopened.

## Inspect

Accepted revision, rejected variants and edit boundary. Review the current source and reproduce the symptom before editing.

## Diagnose

List protected vertices, assets or views and compare their transforms and identities to the candidate.

Possible mechanism — A global deformation or broad substitution affected protected regions.

## Correct within scope

Isolate the edit by mask or module. Restore protected values from the approved checkpoint without discarding unrelated pending work.

Keep the accepted reference fixed while correcting a local defect.

## Validate

Compare the requested change and protected neighbors at rest and in motion. Check excluded variants stay excluded.
Compare the accepted surroundings as well as the changed area.

- Protected values preserved
- Requested change visible

## Evidence and receipt

Version 1.0.0 · proposed. Check each precedent against the current revision. Preserve approved neighboring behavior. Stop on conflicting authority or missing prerequisites.

- [EIL-017](https://barros-intervention-ledger.netlify.app/#record/EIL-017) · Documented
- [EIL-049](https://barros-intervention-ledger.netlify.app/#record/EIL-049) · Documented
- [EIL-054](https://barros-intervention-ledger.netlify.app/#record/EIL-054) · Documented
- [EIL-098](https://barros-intervention-ledger.netlify.app/#record/EIL-098) · Corroborated
- [EIL-106](https://barros-intervention-ledger.netlify.app/#record/EIL-106) · Corroborated

Return the affected revision, symptom, matching IDs, applicability and exclusions, authorized diff, fresh results including failures, limitations and rollback. A recorded precedent does not authorize operations.
