---
name: eil-fresh-gate
description: "A green gate hides broken checks. Use when investigating tests green, stale receipt, false pass, aggregate exit code, failed job, old results."
---

# A green gate hides broken checks

Release qualification requires an explicit set of current checks. A historical replay is valid as history only. Automated checks cannot grant human acceptance.

## Inspect

Required jobs, candidate revision, per-job results and final status. Review the current source and reproduce the symptom before editing.

## Diagnose

Run a failing first check followed by a success with prior green receipts present. Check which jobs actually executed.

Possible mechanism — Old evidence or the last successful child masks missing or failed work.

## Correct within scope

Execute every required job afresh. Record exceptions as failed jobs and continue independent checks. Fail closed for empty, missing or unsuccessful evidence. Propagate aggregate failure to the caller.

Specify who can accept the result and what evidence that decision requires.

## Validate

Inject a failure and an exception, then a fully passing fresh run with an old failure. Verify each job ran exactly once.
Challenge a passing check with stale evidence or a deliberately failing fixture.

- Fresh execution
- Complete coverage
- Failure propagated

## Evidence and receipt

Version 1.0.0 · fixture-tested. Check each precedent against the current revision. Preserve approved neighboring behavior. Stop on conflicting authority or missing prerequisites.

- [EIL-052](https://barros-intervention-ledger.netlify.app/#record/EIL-052) · Documented
- [EIL-057](https://barros-intervention-ledger.netlify.app/#record/EIL-057) · Verified
- [EIL-087](https://barros-intervention-ledger.netlify.app/#record/EIL-087) · Documented
- [EIL-092](https://barros-intervention-ledger.netlify.app/#record/EIL-092) · Corroborated
- [EIL-095](https://barros-intervention-ledger.netlify.app/#record/EIL-095) · Corroborated

Return the affected revision, symptom, matching IDs, applicability and exclusions, authorized diff, fresh results including failures, limitations and rollback. A recorded precedent does not authorize operations.
