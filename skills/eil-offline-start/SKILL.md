---
name: eil-offline-start
description: "Provider startup blocks the application. Use when investigating offline reload, provider unavailable, local model initialization, crash loop."
---

# Provider startup blocks the application

The core operation has a supported local implementation. Do not claim local generation when only the guide is running.

## Inspect

Device capability, saved state and startup phase signals. Review the current source and reproduce the symptom before editing.

## Diagnose

Test the first and subsequent boot with provider initialization missing, slow and failing. Confirm what remains usable.

Possible mechanism — Shell readiness and model lifecycle share a single failure path.

## Correct within scope

Restore local state first and initialize a supported provider independently under device constraints. Bound retries and retain user choices.

Separate application state and offline behavior from provider availability.

## Validate

Reload offline and perform an operation in each supported state. Confirm no remote inference occurs.
Interrupt connectivity and preserve the user’s ability to continue.

- Local task succeeds
- Retry bounded

## Evidence and receipt

Version 1.0.0 · proposed. Check each precedent against the current revision. Preserve approved neighboring behavior. Stop on conflicting authority or missing prerequisites.

- [EIL-060](https://barros-intervention-ledger.netlify.app/#record/EIL-060) · Corroborated
- [EIL-062](https://barros-intervention-ledger.netlify.app/#record/EIL-062) · Corroborated
- [EIL-065](https://barros-intervention-ledger.netlify.app/#record/EIL-065) · Verified
- [EIL-079](https://barros-intervention-ledger.netlify.app/#record/EIL-079) · Documented
- [EIL-080](https://barros-intervention-ledger.netlify.app/#record/EIL-080) · Documented

Return the affected revision, symptom, matching IDs, applicability and exclusions, authorized diff, fresh results including failures, limitations and rollback. A recorded precedent does not authorize operations.
