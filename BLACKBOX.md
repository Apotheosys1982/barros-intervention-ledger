# BLACKBOX · BARROS-EIL-001 · v1.0.1

December 24, 2026 · Application qualification. [Production evidence and recovery assets](https://github.com/Apotheosys1982/barros-intervention-ledger/releases/tag/v1.0.1) accompany the release. The receipt here covers the prepublication run. The deployed commit belongs in the separate [manifest](https://barros-intervention-ledger.netlify.app/version.json).

| Check | Result |
|---|---|
| Source reconciliation | 78/78 original number, day, minute and type tuples matched both retrospective formats. 32/32 supplemental timestamps located in operator records. 14 distinct contextual destinations returned HTTP 200 at review. |
| Identity and links | 110 unique records, 31 workstreams, 204 links to 15 competencies, 21 standards, 22 directed links and five studies. Baseline 60 direct or repeat, 18 review. |
| Evidence limits | 60 Documented, 30 Corroborated, 19 Verified, one Accepted. Those groups contribute 106, 59, 37 and two competency associations respectively. One dependency, 11 documented lineage links and 10 interpretations. |
| Automated tests | Eight passed. Includes combined filters, classification, date validation, duplicate rejection, mapping resolution, publication screen, baseline drift and additions. |
| Build | Node 22.22.3, npm 10.9.8. Vite completed. Lucide module directive warnings in a client-only bundle. Local manifest and all listed file hashes matched. |
| Rendered interface | Google Chrome 159 and Playwright WebKit 27.2. Each passed 320, 390, 768, 1024 and 1536 CSS pixel widths. No page exceptions, failed HTTP responses or horizontal overflow in tested views. |
| Interaction | Both engines at 390 and 1536 exercised the full filter combination, EIL-047 drill-down, JSON download, return and reset, registry/menu, competency selection and quick search. All widths exercised route changes, lineage filtering, linked records, timeline, studies, project index and empty evidence results. |
| Performance | [Raw observations](verification/browser.json). Local preview, fresh contexts, single runs. First contentful paint 80–140 ms in Chrome and 54–159 ms in WebKit. Resource transfer about 756 kB excluding navigation. Results depend on the computer, engine and network. |

The editorial and credential screens reduce publication risk. They cannot prove the accuracy of every private source. Historical product tests were not rerun. Phone dimensions and touch were emulated. Physical iPhone, installed app behavior and third-party social preview caches remain unconfirmed. See [method](docs/SOURCES.md), [ledger](LEDGER.md) and [reproduction steps](docs/RECOVERY.md).

## Publication check

The table and local timings describe the initial application build at 7c11163. On first deployment an HTML mismatch led to the v1.0.1 verifier correction described in [the ledger](LEDGER.md). Data, tests, layout and controls are unchanged. The site verifier records the raw HTML digest separately and only normalizes the exact pinned Netlify comment. Other files require byte equality. The v1.0.1 release assets contain the final recovery and live runs.
