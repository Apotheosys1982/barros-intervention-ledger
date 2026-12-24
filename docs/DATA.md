# Data contract · v1

The unit of publication is a curated JSON object conforming to [the schema](../data/record.schema.json). The source of truth is [records.json](../data/records.json). The public JSON, index and interface are rebuilt together.

| Field | Rule |
|---|---|
| id, at, type | Append stable EIL-NNN IDs, never renumber. Use YYYY-MM-DD or local Pacific ISO date and time with known offset and precision. Use Decision for new items or Historical for recovered work. |
| project, category, title | Stable workstream name, engineering discipline and concise objective. |
| issue, decision, reasoning, result | Initial implementation or assessment and deficiency, operator correction, editorial rationale, then corrective action and actual outcome with limits. Preserve unknowns explicitly. |
| source, observation, checkpoint, url | Mandatory public locator, optional technical evidence excerpt in summary form, nullable revision and contextual public GitHub link. Review destinations manually. |
| status, outcome | Evidence strength and corrective disposition are independent. Use the [source guide](SOURCES.md). Operator accepted requires Accepted. |
| standard, competencies | One registered principle with its regression check, one or more distinct registered competencies. Associations represent editorial classification. |

[Catalog](../data/catalog.json) version 1 stores standards as [name, principle, regression check], a unique competency vocabulary, directed edges as [from ID, to ID, kind, title, explanation], and studies as [title, project label, record IDs, problem, judgment, implementation, limits]. Related suggestions also share a standard. Preserve case study order for existing links. A change to the schema or tuple shapes requires migration and an update to validators, readers and tests.

## Ingest from a receipt

For release work use [reviewed intake](OPERATIONS.md). The older records-only import below is a staging tool. New entries must also be linked to a procedure or carry a historicalOnly explanation before regenerating and testing the registry. The standalone import cannot update skill history. Do not combine a staged import and the change writer on the same uncommitted branch.

1. Keep intake outside the checkout. Inspect the primary directive, observed implementation, later corrective record and verification evidence separately. Preserve the exact supported scope. Review for personal, legal, employment, third-party or operational details. Omit unsafe items.
2. Prepare an array of new public records. Search by project, date and subject to catch semantic overlaps. Assign unused IDs. Add classifications atomically with references in the catalog if necessary.
3. Dry run, inspect, then import. The writer validates the combined set and replaces the data file via a temporary sibling. Export requires a new destination.

```sh
npm run import -- ../reviewed.json
npm run import -- ../reviewed.json --write
npx --no-install prettier --write data/records.json
npm run export -- ../edition.json
# After procedure classification
npm run registry
npm test
npm run build
```

4. Review the diff, case studies, lineage endpoints and citations. Update the release counts in tests and documentation when deliberately adding data. Retain the original baseline digest over compact JSON of ordered [id, at, type] tuples. It protects identity and classification. The Git diff and deployment hashes track the rest. Validate in both browsers.

The validator rejects duplicate IDs and normalized project-title pairs, unknown references, broken dates, suspicious strings, extra fields and baseline drift. Human review remains necessary for meaning, attribution, redaction, near duplicates and external links. No browser upload writes to the canonical data.
