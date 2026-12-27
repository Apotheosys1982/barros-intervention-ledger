# Cumulative Architectural Inheritance · EIL-134

**Engineer once. Consume repeatedly. Improve cumulatively. Verify independently.**

The production capability is the deliverable. Each demonstration is a consumer and qualification environment. A single successful example cannot demonstrate generality.

## Residence 001 · critical · open

[Study 07](https://barros-intervention-ledger.netlify.app/#study/7) preserves the original [incident](https://barros-intervention-ledger.netlify.app/#record/EIL-133) and the [systemic decision](https://barros-intervention-ledger.netlify.app/#record/EIL-134) separately. The operator directed cumulative reuse. Codex described scene dependencies and its decision to build separate shading, lighting and furnishing paths. The operator rejected the visual result and required independence. The initial implementation account is attributed engineering history. No private transcript or proprietary scene is included.

The [Spatial report](https://github.com/Apotheosys1982/barros-spatial/blob/67ed32958232c146f5187dfbdb31eef335f10333/ARCH-001.md), [engine lineage](https://github.com/Apotheosys1982/barros-renderforge/blob/7728aa887be9359184da2af4f52a21352a0c035f/LINEAGE.json) and [Arroyo lock](https://github.com/Apotheosys1982/solace-arroyo/blob/50833b27b8d5d6a14bac548033ccf13a0e69553f/renderforge.lock.json) document subsequent extraction and preservation. The Ledger does not certify BRS-ARCH-002 or photographic quality. Retain separate reviews for historic behavior, additional capability participation, measured improvement and operator acceptance.

## Why the earlier policies missed it

EIL-040 widened scope, 048 required inventory, 089 typed recurring workflows and 105 named the capability. None required proof of a particular runtime path in two projects. EIL-111 supplied unfamiliar inputs, 112 separated business logic from its delivery host and 114 demanded executable proof. A workflow could still pass with a substitute. EIL-057 required fresh evidence and 128 separated the reader from purchase orders. The missing test was whether a verified change at the owner causes the expected change in each consumer. These are policy coverage findings. There is no evidence each earlier procedure was executed during the rejected build.

## Mandatory workflow

1. Recover the owner and its strongest prior implementations. Identify rights, source and release hashes, dependency closure, required behavior and supported profiles. Record unavailable or unqualified predecessors.
2. Resolve each consumer through lock, compiled inputs and loaded symbols. Separate project identity, content, scene state, resources, configuration and UI. A local copy needs explicit owner review.
3. Consume the approved release. Stop before authoring a parallel subsystem. Record the observed obstruction and obtain approval for any exception.
4. Extend the owner through parameterized inputs. Preserve the prior qualified artifact and baseline. Keep independent observer code, expected outputs and fresh challenge generation outside the candidate.
5. Verify at least two materially different projects. Change data without changing engine code. Compare normal observations, independent expected outputs, an intercepted response and a disconnected or degraded path. Retain exact identities, runtime traces, failures, resources and remaining limits. Repeat after recovery, engine upgrades and delivery changes.
6. Propagate verified pins and rerun every compatible consumer. Track unsupported hosts explicitly. An open requirement prevents closure. Require separate operator approval for artistic acceptance and publication.

| Domain | Preserve and challenge |
|---|---|
| Rendering, animation | Camera, lighting, timing, pose, materials and quality profiles. Disable an actual draw path and observe pixels or motion. |
| Cognition, agent infrastructure | Registered executor, routing, authorization and provenance. Substitute an ignored result and require rejection. |
| Operations and compilers | Two host workflows, independent state, typed effects and refusal paths. Change a dependency and inspect compiled output or state. |
| Asset and document pipelines | Two independent inputs, original bytes, source links, extraction and transformation. Withhold the owner and compare outputs. |

## Reviewer interface · Node 22.22

Run `node tools/inheritance.mjs init ../project-plan.json` in a recovered Ledger. This creates an unresolved plan exclusively. Populate the plan under independent review. Run `npm run check:inheritance` to qualify the verifier controls and `npm run qualify:release` for Ledger publication. Never use those fixture results to close a product claim.

Import `qualifyInheritance` from [the reviewer module](../tools/inheritance.mjs). A protected reviewer supplies a version, named synchronous ESM function, owner, dependencies and at least two independent consumer entries. Each pin carries path and independently approved sha256. Each consumer carries its distinct id and exports run(input). The independent probe(id, kind, nonce) supplies input, expected argument vector, owner result, normal consumer output (expected), substitute return (patch) and expected changed output (changed). See [executable examples](../tests/inheritance.test.mjs). Include each transitive implementation in dependencies. Freeze these pins before evaluating the candidate. Do not derive approved hashes from an unreviewed working tree.

The reviewer starts clean child processes, verifies owner bytes at load, instruments the export and checks both call arguments and propagated output. A fresh nonce travels in unseen input. Retain the live verifier and call verify(receipt) before release. It compares every field against its private run and rechecks the source pins. Recovered JSON cannot authorize a later release. Failures throw and the test CLI exits unsuccessfully on unexpected acceptance.

This reference adapter supports a single named synchronous function in reviewed, trusted local JavaScript. It needs a plain export function declaration. JSON values only. It does not isolate hostile code, determine semantic diversity, infer dependency closure, or protect against reviewer tampering. Native, GPU, worker and remote workflows need their own independent instrumentation of the same obligations. Retain artifact digests and observer-owned comparisons with matching settings. Gate the product separately with its existing tests. A generated skill checklist is advisory.

## EIL-135 · Delivery is part of inheritance

Before public rollout, pin the strongest qualified launcher, approved access, source package, image quality and size budgets outside the candidate. Reject a private wrapper on a public entry, a monolithic offline substitution, unreviewed mobile reductions or stale assets. Do not change access for other destinations. Use clean anonymous clients, force a retry and exercise an observable action. Compare the GitHub download with the served runtime. Keep physical device and visual acceptance separate. Block release closure on missing evidence. A successful build, a screenshot, HTTP 200 and a deployment notification are each insufficient.

For direct public scene distributions, import qualifyPublicDelivery from tools/delivery.mjs in a trusted runner. Supply independent policy, response acquisition, launcher extraction, decompression, release download and fresh browser walkthrough callbacks. Checks for the adapter use randomized fixtures in tests/delivery.test.mjs. A caller that trusts application declarations defeats the contract. The adapter covers chunked scene deployments. Other delivery modes require their own observable action.
