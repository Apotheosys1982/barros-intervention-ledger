---
name: eil-product-coverage
description: "Audit products sharing a deployment. Use when investigating missed ClaimsForge, shared URL, nested product omitted, host-only receipt, same deployment, wrong app name."
---

# Audit products sharing a deployment

A release or policy spans products embedded in another application, including a feature shared by multiple public demos. Do not infer a standalone public deployment from a product name. Never follow an unknown private destination.

## Inspect

Reviewed product inventory, public host mapping, entry actions, unique landmarks, tested viewports, observed receipt and open paths.. Review the current source and reproduce the symptom before editing.

## Diagnose

Reconcile user-facing names with repository metadata, deployment targets and application switches. Compare data/surfaces.json with the task before testing. Follow Open sandbox to the ClaimsForge file input.

Possible mechanism — A release report is keyed by site name. An in-page product switch keeps the URL unchanged.

## Correct within scope

Assign stable IDs to product paths. Require independent receipts per path even when two hosts resolve to the same URL. Run npm run check:surfaces against the approved public inventory.

Publication includes the tested revision, its source and a usable delivery path.
Check existing components and their approval state before building or selecting another one.
Identify each product, delivery site and entry path. Require a distinctive in-product observation for each public claim.

## Validate

Run npm test. Remove a nested row and try a relabeled overview. Both must fail. Verify the live result for every target. State exactly which paths remain outside the reviewed inventory.
Compare the running revision with the release and open the published links.
Confirm the selected component is the accepted revision and record any gaps.
Omit the nested product, reuse the host result or remove one viewport. Each incomplete receipt must fail.

- Nested app reached
- Distinct landmark visible
- Incomplete host-only evidence rejected
- Fresh receipt bound to reviewed scope

## Evidence and receipt

Version 1.0.0 · proposed. Check each precedent against the current revision. Preserve approved neighboring behavior. Stop on conflicting authority or missing prerequisites.

- [EIL-115](https://barros-intervention-ledger.netlify.app/#record/EIL-115) · Corroborated
- [EIL-117](https://barros-intervention-ledger.netlify.app/#record/EIL-117) · Corroborated
- [EIL-125](https://barros-intervention-ledger.netlify.app/#record/EIL-125) · Documented
- [EIL-129](https://barros-intervention-ledger.netlify.app/#record/EIL-129) · Verified
- [EIL-130](https://barros-intervention-ledger.netlify.app/#record/EIL-130) · Verified

Return the affected revision, symptom, matching IDs, applicability and exclusions, authorized diff, fresh results including failures, limitations and rollback. A recorded precedent does not authorize operations.
