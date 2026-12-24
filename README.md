# BARROS Engineering Intervention Ledger

[![Start here](docs/badges/start.svg)](https://barros-intervention-ledger.netlify.app/) [![Read architecture](docs/badges/design.svg)](docs/ARCHITECTURE.md) [![Verify recovery](docs/badges/restore.svg)](docs/RECOVERY.md)

[**Open the ledger**](https://barros-intervention-ledger.netlify.app/) · [Release v1.1.0](https://github.com/Apotheosys1982/barros-intervention-ledger/releases/tag/v1.1.0) · [Changes](CHANGELOG.md) · [BLACKBOX](BLACKBOX.md)

John P. Barros III directed the work documented here. This edition reconstructs technical decisions from dated instructions, reviews, engineering logs, Git checkpoints and recovery receipts. Each entry separates the problem, human direction, editorial reasoning, recorded outcome and a future regression check. Codex implemented the application and prepared the editorial reconstruction under BARROS-EIL-001.

![Engineering Intervention Ledger](public/share.png)

## Operational intelligence · v1.1.0

[Find a procedure](https://barros-intervention-ledger.netlify.app/#operations) · [Agent contract](CONTRACT.md) · [Manifest](intelligence/manifest.json) · [Independent trial](docs/EXPERIMENT.md) · [Maintain the registry](docs/OPERATIONS.md)

24 diagnostic procedures and 24 agent skills connect the 110 source records to 21 prevention policies. Search a checkout without installing anything beyond Node 22.

```sh
node tools/eil.mjs search "the release gate is green despite a failed job"
node tools/eil.mjs show fresh-gate
```

Read the matched skill and its source evidence before acting. Two independently tasked agents, one with the registry and one without it, each passed all 12 shared fixture checks. The assisted agent traced all three solutions to their origins. The comparison found no accuracy advantage.

## Read a decision in context

- [Fieldnote and CognitionForge](https://barros-intervention-ledger.netlify.app/#record/EIL-077) · Who decides whether a generated answer reaches the user?
- [VoiceForge](https://barros-intervention-ledger.netlify.app/#record/EIL-047) · What changed when the keyboard opened on a real phone?
- [ClaimsForge](https://barros-intervention-ledger.netlify.app/#record/EIL-108) · What does a recovery receipt actually prove?
- [Five case studies](https://barros-intervention-ledger.netlify.app/#studies) · Follow a problem through the corrective decision to the limits of the available evidence.

## First edition · December 24, 2026

110 entries across 31 project and workstream labels. Dated evidence runs from May 4 to December 23, 2026, with gaps. The [original December 17–24 review](https://barros-intervention-ledger.netlify.app/#interventions?baseline=1) remains identifiable as 60 direct or repeated interventions and 18 review findings. Another 32 entries expand coverage.

The [competency index](https://barros-intervention-ledger.netlify.app/#competencies) maps 15 competencies to 204 record associations. The [21 standards](https://barros-intervention-ledger.netlify.app/#standards) include checks for future work. The [22 lineage relationships](https://barros-intervention-ledger.netlify.app/#lineage) distinguish documented links, a dependency and interpretations. See [source scope](docs/SOURCES.md) before interpreting counts.

## Run locally

Use Node 22.22 and npm 10 or compatible versions. No other BARROS code, model, account or API key is needed.

```sh
npm ci
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4876 --strictPort
```

Open [local preview](http://127.0.0.1:4876/). Use ⌘K or Ctrl+K to search, or open Interventions for filters and a JSON export. Use `npm run dev` to work on the source.

## Maintain

[Data contract and import](docs/DATA.md) · [Source guide](docs/SOURCES.md) · [Implementation ledger](LEDGER.md) · [Recovery and deployment](docs/RECOVERY.md) · [Agent instructions](AGENTS.md)

The [manifest](https://barros-intervention-ledger.netlify.app/version.json) publishes the deployed revision and SHA-256 digests. Only curated public records are distributed. Original communications and internal logs remain private.

[License](LICENSE) · [Third-party notices](public/THIRD_PARTY.txt) · [ShieldCN badge sources](docs/badges/sources.txt)
