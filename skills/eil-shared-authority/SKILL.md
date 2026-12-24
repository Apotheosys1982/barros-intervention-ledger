---
name: eil-shared-authority
description: "Separate employee selections from shared transactions. Use when investigating global revision, unrelated reviews collide, shared active selection, employee ledger copies, stale record write."
---

# Separate employee selections from shared transactions

Multiple authorized editors share records while independent selections, drafts or permissions must persist. Use synthetic actors and isolated state. Do not infer every workflow from a single race test.

## Inspect

Record identities, actor permissions, selection state, revisions, operation identities and durable receipts.. Review the current source and reproduce the symptom before editing.

## Diagnose

Trace two editors on different records, then on one record. Identify where authorization, conflict checks and attribution occur.

Possible mechanism — Session navigation and authoritative business state use the same mutable scope.

## Correct within scope

Keep selections personal. Commit at the authoritative backend against a record revision and deduplicate operation IDs. Recheck permissions on access.

Use application-owned facts, clocks and procedures for results that can be checked directly.
Specify who can accept the result and what evidence that decision requires.

## Validate

Exercise original and new workflows. Verify unrelated edits succeed, competing writes have one winner, replay is idempotent, unauthorized changes fail and reconnect returns the committed revision.
Test the same calculation with inference enabled and disabled.
Challenge a passing check with stale evidence or a deliberately failing fixture.

- Independent selections
- Single winning write
- Replay and attribution verified
- Permission withdrawal exercised

## Evidence and receipt

Version 1.0.0 · proposed. Check each precedent against the current revision. Preserve approved neighboring behavior. Stop on conflicting authority or missing prerequisites.

- [EIL-113](https://barros-intervention-ledger.netlify.app/#record/EIL-113) · Corroborated
- [EIL-117](https://barros-intervention-ledger.netlify.app/#record/EIL-117) · Corroborated
- [EIL-118](https://barros-intervention-ledger.netlify.app/#record/EIL-118) · Corroborated
- [EIL-119](https://barros-intervention-ledger.netlify.app/#record/EIL-119) · Corroborated
- [EIL-127](https://barros-intervention-ledger.netlify.app/#record/EIL-127) · Corroborated

Return the affected revision, symptom, matching IDs, applicability and exclusions, authorized diff, fresh results including failures, limitations and rollback. A recorded precedent does not authorize operations.
