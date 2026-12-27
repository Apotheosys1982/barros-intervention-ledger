---
name: eil-release-sync
description: "The public site serves an older build. Use when investigating stale deploy, wrong revision, broken link, old app icon, tag mismatch."
---

# The public site serves an older build

A published revision and delivery URL can be compared. Do not replace a live build without release authority and rollback.

## Inspect

Tag commit, dependency lock, build manifest and live entry URL. Review the current source and reproduce the symptom before editing.

## Diagnose

Resolve the tag and final public URL. Compare served version and hashes to a clean build, including workers, sharing images and icons.

Possible mechanism — A launcher, service worker or alias still resolves to an earlier artifact.

## Correct within scope

Correct the first stale link or cache identity. Promote the qualified artifact once and preserve the prior deploy.

Publication includes the tested revision, its source and a usable delivery path.
Review the application, mobile view, installed identity, sharing card and repository together before closing a release.

## Validate

Open the normal user path again, verify each file and record the revision. Investigate unexpected host injection. Start at GitHub. Check desktop and mobile behavior, installed identity and social artwork against the initial response. Run the Surface negative controls.
Compare the running revision with the release and open the published links.
Reject a missing tag, broken card URL, wrong icon dimensions or invalid manifest. Test the actual linked destination with a fresh browser.

- Revision matches
- Asset checksums verified
- Rollback available
- Linked demo, mobile layout, install icons, launch path and link preview match the release

## Evidence and receipt

Version 1.1.0 · proposed. Check each precedent against the current revision. Preserve approved neighboring behavior. Stop on conflicting authority or missing prerequisites.

- [EIL-008](https://barros-intervention-ledger.netlify.app/#record/EIL-008) · Documented
- [EIL-011](https://barros-intervention-ledger.netlify.app/#record/EIL-011) · Documented
- [EIL-015](https://barros-intervention-ledger.netlify.app/#record/EIL-015) · Documented
- [EIL-019](https://barros-intervention-ledger.netlify.app/#record/EIL-019) · Documented
- [EIL-045](https://barros-intervention-ledger.netlify.app/#record/EIL-045) · Corroborated
- [EIL-056](https://barros-intervention-ledger.netlify.app/#record/EIL-056) · Documented
- [EIL-070](https://barros-intervention-ledger.netlify.app/#record/EIL-070) · Verified
- [EIL-072](https://barros-intervention-ledger.netlify.app/#record/EIL-072) · Verified
- [EIL-078](https://barros-intervention-ledger.netlify.app/#record/EIL-078) · Verified
- [EIL-132](https://barros-intervention-ledger.netlify.app/#record/EIL-132) · Documented

Return the affected revision, symptom, matching IDs, applicability and exclusions, authorized diff, fresh results including failures, limitations and rollback. A recorded precedent does not authorize operations.
