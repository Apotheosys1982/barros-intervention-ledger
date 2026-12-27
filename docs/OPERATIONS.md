# Operational knowledge and interoperability

## Ownership

The Intervention Ledger owns the reviewed interventions, standards, diagnostic patterns, acceptance checks, generated skill packages and their provenance. CapabilityForge can inventory the skills. CognitionForge can register a read-only local provider. Applications can reference stable IDs and versions. The consumer retains all execution authority. No other project must be installed to search, build, replay or validate the ledger.

| Source | Role |
|---|---|
| [records](../data/records.json) and [catalog](../data/catalog.json) | Source evidence and registered standards. Each standard supplies a policy and preventive regression check. |
| [patterns](../intelligence/patterns.json) and [schema](../schemas/pattern.schema.json) | Versioned problem statements, symptoms, candidate mechanisms, applicability, exclusions, source needs, diagnostic and corrective procedures, verification, check labels and history. |
| [compiler](../tools/registry.mjs) | Resolves origins, project scope, evidence levels, policy IDs and skill paths. Requires coverage or a reason to retain evidence only. |
| [manifest](../intelligence/manifest.json) and [inventory](../intelligence/inventory.json) | Generated records and indexes by problem, symptom, project, skill, policy and intervention. The inventory pins supporting file hashes. Paths resolve from the checkout root. |
| [skills](../skills) and [discovery probes](../regressions/discovery.json) | Standalone SKILL.md instructions and one regression query per capability. Each check:ID test also challenges missing, false and non-boolean findings. |
| [website](../src/Operations.jsx) and [CLI](../tools/eil.mjs) | Both rank the same manifest through src/retrieve.js. Local queries use weighted normalized tokens. Unknown terms can yield no results. |

Never edit generated files directly. A skill describes a proposed application of a precedent. Cause is a hypothesis for the new case. Qualification attaches only to the tested version. Evidence status belongs to the individual source record. A check evaluates declared observations, while the regression suite and linked trial provide independent tests. The operating contract defines required [agent behavior](../CONTRACT.md).

## Intake and revision

Use an isolated clean branch. Inspect the original directive and attempt, corrective change and independent result. Screen for privacy before adding anything. Search the issue first and consolidate with an existing procedure where appropriate. Store a change object outside the checkout.

- Required strings **reason** and **source** describe the revision and publication-safe locator.
- **add** and **revise** contain full intervention objects. Preserve IDs on revision. If no reusable operation is justified, supply a substantive historicalOnly reason and omit any skill link.
- **procedures** contains full new or revised pattern objects. Link the origins. Increment the numeric version and append history for revisions. Set changed methods to proposed pending new qualification. Add a discriminating query to regressions/discovery.json for every new ID.
- **policyChanges** contains complete [name, principle, regression] tuples keyed by name. Preserve stable names. New policies need a historical record and a linked procedure.

```sh
npm run update-ledger -- ../reviewed-change.json
npm run update-ledger -- ../reviewed-change.json --write
npm run registry
npm test
npm run build
git diff
```

The dry run checks the combined set and reports related candidates. The writer records the prior Git revision, reason, source and changed identifiers in [revisions](../intelligence/revisions.json). It replaces individual source files and regenerates derivatives. A filesystem interruption is not an atomic multi-file transaction. Inspect the diff and restore the clean branch if the write fails. Keep policy evolution in Git. For a new edition advance package and lock versions together, regenerate the registry, update the regression evidence and publish from the verified tag. Preserve historical trial results separately when expanding comparisons.

## Compatible consumers

CapabilityForge's MeshForge athlete packaging uses the name and description frontmatter adopted here. The existing EI-ACQ-001 inventory verifier can call `verify(inventory["operations"], Path(ledger_root))` with parsed intelligence/inventory.json. The verifier checks evidence hashes, without implying runtime access, installation or redistribution permission.

An authorized CognitionForge host can import ledgerProvider from tools/provider.mjs and call `engine.register(ledgerProvider(manifest))`. Query `{provider:"eil",capability:"diagnostic",key:"fresh-gate"}` offline. A reviewed manifest supplies allowed IDs. Source URLs are attribution only. Retrieval time marks the local read of a pinned edition. It says nothing about the currency of historical claims. Use `node tools/compat.mjs /path/to/authorized/src/provider.js` for a separate compatibility check. The host supplies its own approved runtime. No third-party source or external consumer installation ships here.

## Product coverage

For shared deployments, reconcile products, hosts and entry actions before testing. Consult the [coverage contract](WORKSPACES.md). Run npm run qualify:release for live scope. Inventory changes require independent review. Report missed applications explicitly. A checked-in receipt proves a past observation only. The public handoff remains suspended until the operator changes that instruction.

## Service lifecycle

Start with `node tools/eil.mjs search "Tailscale keeps reopening after a shutdown"`. The [procedure](../skills/eil-service-lifecycle/SKILL.md) distinguishes a session stop, a reversible pause and a later restart check. Never infer permission to disable automatic startup from a one-time stop.

The read-only [assessor](../tools/service-lifecycle.mjs) takes a sanitized observation and a positive minimum duration in seconds. Select the window to span multiple expected polling intervals. The [historical receipt](../verification/service-lifecycle.json) is a worked example. A quiet interval and a disabled override are both required for pauseVerified. This evaluates supplied observations only. It does not execute a service change, establish sole causation, measure resource savings or certify post-login behavior.

Start reusable work with [EIL-134](INHERITANCE.md). Initialize an unresolved plan in a separate directory. Re-run after every owner or delivery change. The discovery procedure remains proposed pending independent skill evaluation.
