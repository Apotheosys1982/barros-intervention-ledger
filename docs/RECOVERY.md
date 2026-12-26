# Recovery and publication

Use Node 22.22, npm 10 and Git. The tag and release artifacts are available on [GitHub](https://github.com/Apotheosys1982/barros-intervention-ledger/releases/tag/v1.3.1). Clone the repository, or verify SHA256SUMS for the release assets and use the self-contained Git bundle.

```sh
git clone https://github.com/Apotheosys1982/barros-intervention-ledger.git ledger
# Alternative in a fresh directory after downloading the assets
# shasum -a 256 -c SHA256SUMS
# git clone barros-intervention-ledger-v1.3.1.bundle ledger
cd ledger
git checkout --detach v1.3.1
node tools/eil.mjs search "long speech synthesis"
npm ci
npm run registry
git diff --exit-code -- intelligence skills
npm run replay
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4876 --strictPort
```

Use a second terminal in the checkout. The Chrome check needs installed Google Chrome. The optional WebKit run uses the engine compatible with the locked playwright-core. Reuse an installed matching browser cache. If necessary, provision it with `npx --no-install playwright-core install webkit`.

```sh
npm run browser
ENGINE=webkit npm run browser
node scripts/verify-site.mjs http://127.0.0.1:4876
```

For local screenshots set SHOTS to a directory outside the repository. A source ZIP is enough to build the application but lacks Git metadata. Use a clone for revision comparison. Dependency installation requires registry access or a populated npm cache. Checked-in artwork and icons are ready to serve. Regeneration via node scripts/art.mjs can vary by installed fonts.

## Release procedure

For current deployment claims, run npm run qualify:release on the reviewed checkout with Chrome and network access. Follow [the workspace checks](WORKSPACES.md). Offline recovery verifies the archived observations only. The GitHub assets include a bundle, site build, verification and checksums.

1. Check the staged diff, attribution, license, source destinations and [receipt](../BLACKBOX.md). Update version references and notes. Commit after the checks pass. Tag the reviewed revision, push main and the tag, and use a clean checkout for the release build.
2. For an authorized release only, use the existing barros-intervention-ledger site. Keep the previous deploy ID and tagged build. Authenticate outside the repository. Verify the linked project, then deploy only dist with the Netlify CLI using `netlify deploy --site barros-intervention-ledger --prod --dir=dist --no-build`. No automatic Git publishing is assumed.
3. From the tagged build run `node scripts/verify-site.mjs`, then `npm run browser -- https://barros-intervention-ledger.netlify.app` and repeat with ENGINE=webkit. Confirm the public GitHub tag, main revision, release links and [manifest](https://barros-intervention-ledger.netlify.app/version.json) agree. Attach the production receipt, checksums and recovery bundle to the release.
4. On failure stop promotion. Restore the previous good deploy via Netlify’s deploy history or rebuild and deploy its verified tag. On a first deployment without a previous build, withdraw the broken deploy or ship a verified corrective revision. Keep a ledger entry, preserve prior tags and repeat verification.

Leave the public HUD and badge disabled. The production verifier accommodates one pinned three-line Netlify HTML comment. If this changes, inspect the actual bytes and the site settings before considering any change to the pinned digest. Do not strip arbitrary markup.
