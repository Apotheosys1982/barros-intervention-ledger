---
name: eil-agent-parity
description: "The interface can do something its agent cannot. Use when investigating discussion mode cannot inspect files, missing agent tool, inaccessible operation."
---

# The interface can do something its agent cannot

The operation is within the agent’s assigned role. Do not use parity to expand access or enable writes in read-only mode.

## Inspect

UI operation, tool schema, permission scope and target fixture. Review the current source and reproduce the symptom before editing.

## Diagnose

Compare UI and agent discovery, inputs and returned evidence against the same fixture. Include a denied action.

Possible mechanism — A UI action has no authorized counterpart in the tool registry.

## Correct within scope

Register a typed operation that shares the existing implementation and enforces the caller’s permissions.

A resident agent needs a scoped way to discover and inspect the capabilities users can see.

## Validate

Compare results on the same allowed input and verify denied or out-of-scope inputs remain blocked.
Exercise the same operation through the interface and through the authorized agent path.

- Equivalent result
- Denied action blocked

## Evidence and receipt

Version 1.0.0 · proposed. Check each precedent against the current revision. Preserve approved neighboring behavior. Stop on conflicting authority or missing prerequisites.

- [EIL-040](https://barros-intervention-ledger.netlify.app/#record/EIL-040) · Documented
- [EIL-042](https://barros-intervention-ledger.netlify.app/#record/EIL-042) · Verified
- [EIL-044](https://barros-intervention-ledger.netlify.app/#record/EIL-044) · Corroborated
- [EIL-089](https://barros-intervention-ledger.netlify.app/#record/EIL-089) · Corroborated

Return the affected revision, symptom, matching IDs, applicability and exclusions, authorized diff, fresh results including failures, limitations and rollback. A recorded precedent does not authorize operations.
