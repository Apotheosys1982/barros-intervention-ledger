---
name: eil-clean-restore
description: "A checkout depends on the author’s machine. Use when investigating missing assets, recovery bundle, private clone, selective restore, rehydrate."
---

# A checkout depends on the author’s machine

A specific revision and access policy exist. A snapshot receipt cannot establish public repository visibility.

## Inspect

Source revision, dependency lock, asset manifest and allowed access level. Review the current source and reproduce the symptom before editing.

## Diagnose

Start in an empty directory using the intended reader permissions. Identify off-repository inputs, sizes and hashes.

Possible mechanism — A working tree, release asset or untracked dependency was assumed available.

## Correct within scope

Supply a pinned bootstrap, separately recoverable assets and a minimal path. Keep private dependencies outside publication.

A handoff needs instructions, versioned inputs and a reproducible build.

## Validate

Recover from a second source and run the documented entry point. Report missing inputs and full versus selective scope. Record remote visibility separately from local restoration.
Recover in an empty directory without relying on the author’s workspace.

- Clean checkout works
- Artifact set checked

## Evidence and receipt

Version 1.1.0 · proposed. Check each precedent against the current revision. Preserve approved neighboring behavior. Stop on conflicting authority or missing prerequisites.

- [EIL-024](https://barros-intervention-ledger.netlify.app/#record/EIL-024) · Documented
- [EIL-030](https://barros-intervention-ledger.netlify.app/#record/EIL-030) · Documented
- [EIL-031](https://barros-intervention-ledger.netlify.app/#record/EIL-031) · Verified
- [EIL-088](https://barros-intervention-ledger.netlify.app/#record/EIL-088) · Documented
- [EIL-101](https://barros-intervention-ledger.netlify.app/#record/EIL-101) · Corroborated
- [EIL-108](https://barros-intervention-ledger.netlify.app/#record/EIL-108) · Verified
- [EIL-109](https://barros-intervention-ledger.netlify.app/#record/EIL-109) · Verified
- [EIL-115](https://barros-intervention-ledger.netlify.app/#record/EIL-115) · Corroborated

Return the affected revision, symptom, matching IDs, applicability and exclusions, authorized diff, fresh results including failures, limitations and rollback. A recorded precedent does not authorize operations.
