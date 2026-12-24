# Product coverage across deployments

[Decision](https://barros-intervention-ledger.netlify.app/#record/EIL-130) · [Inventory](../data/surfaces.json) · [Recorded observations](../verification/surfaces.json) · [Procedure](../skills/eil-product-coverage/SKILL.md)

A deployment is a delivery address. One address can expose several applications. A control on the parent page provides no evidence that an employee or visitor can reach a specific child experience.

## Review before probing

Reconcile the operator’s scope against product names, release links, deployment assignments and in-page transitions. Include nested applications even when the browser address remains unchanged. Identify the relevant control, entry path, unique visible text, required action, release authority and uncovered cases. This inventory covers the three reviewed public entry paths only. It does not discover future deployments automatically or test every tab or role.

The release reviewer owns the inventory and the minimum product list in tests/coverage.test.mjs. Compare both to the accepted checkpoint before changing tests. A coordinated rewrite of the policy and probe is beyond a self-check. A secure reviewer should run the trusted checkout and inspect the observed deployment independently.

## Machine contract

- Scope v1 supplies a governing intervention, a list of viewport widths and stable path IDs. Each path has a product record, a Netlify site slug, a visible identity and landmark, and an optional entry action. EIL-129 governs all three paths. Product records retain their own attribution.
- The runner accepts two fixed public site slugs. Each path starts in an independent browser context with a synthetic stale bookmark. The browser blocks off-origin traffic and non-GET requests during the test. Any attempted such request fails the observation. No real private address, file or credential is needed.
- The ClaimsForge path activates Open sandbox and requires the product name, Document sandbox and a file input. The Gateway overview and the Lex matter overview have separate landmarks. The probe checks disabled state, neutral color, missing destination and input, bookmark removal, focus, keyboard activation, pointer or touch and observed navigation. It does not invoke private authentication or inspect customer records.
- The verifier requires exactly one result for every path and width, the reviewed inventory and runner digests, the entry and identity evidence, and all corresponding checks. Default freshness is one hour. Digests detect changes, not fraudulent authorship. Run the trusted probe directly for a live claim.
- Offline validation compares the archived receipt at its capture time for reproducibility. The website shows that date. The site never probes other applications from a visitor’s browser. The downloadable files are /surfaces.json and /coverage.json.

## Repeat

Use the existing Chrome installation and repository dependencies. The optional output must be a new scratch path outside the checkout.

```sh
npm test
npm run check:surfaces -- ../observations.json
npm run qualify:release
```

The release command runs the tests, new public checks and build. Review the observations before replacing verification/surfaces.json in a subsequent edition. Keep the historical receipt recoverable through its tag. Publish only sanitized structured observations. Inspect the new site, direct links and downloadable bytes after deployment.

If access is reinstated by the owner, preserve the suspension decision, append a superseding record and qualify the replacement policy separately. An earlier navigation design provides no standing authorization to turn the controls back on.
