# Application architecture

BARROS-EIL-001 is a static React application built with Vite. Published content comes exclusively from the reviewed [data contract](DATA.md). No account, model, server database, analytics script or runtime connection to other projects is required.

1. The editor prepares a reviewed source summary. The import command validates the entire proposed edition through Ajv and cross-record checks.
2. The application imports the canonical data, builds an ID lookup and derives project counts, timeline groups, standards and competency links. Explicit directed edges supply the lineage view. Related suggestions give those edges priority and fill remaining slots with records sharing a principle.
3. The same pure search and filter functions serve both explorers and tests. Normalized query terms all need to match. Dates compare source-local days inclusively. Filter state lives in the URL fragment. Every record has a stable link. JSON downloads contain the current selection.
4. The build publishes copies of the source data and schema alongside the static assets. The finish script creates a revision manifest with SHA-256 digests. A separate verifier compares the public manifest and every listed file against the checkout build. Only dist is deployed.

## Design decisions

VoiceForge’s restrained dark palette, Lucide marks and Inter text informed the navigation. Fieldnote’s serif hierarchy and progressive disclosure informed record reading. The early mobile viewport review informed the phone layout. Inter, Source Serif 4 and Playfair Display use local font files. The original isometric terrain is decorative. It encodes no data. The application uses rendered image assets to avoid continuous GPU work.

On phones the menu, collapsed filters and stacked records replace the wide navigation and columns. Search also has a keyboard shortcut. A native dialog handles focus. Keep evidence status in text and ensure links remain navigable without hover.

## Extension and parity

Human navigation and programmatic readers share stable record IDs, JSON filters via src/queries.js, catalog relationships, schema, full export and version metadata. A new view must use those same source files. Curated writes belong to maintainers outside the public application. No ingestion of raw logs or model retrieval is enabled.

Review counts and payload cost before scaling beyond a client-side collection. A future split index must preserve stable fragment links, local-day filters, coverage and evidence boundaries. Released editions remain accessible by tag.

## Operational extension · v1.1.0

The versioned [registry](OPERATIONS.md) compiles many-to-many mappings from the original records into one read model. Both the website and Node interface use the same manifest and ranking implementation. Policy rules come directly from standards. A diagnostic links to its preventive check, evidence and standalone agent package. The checkout is the complete distribution. Netlify serves the public manifest under /intelligence/manifest.json and links to version-pinned repository skills. No app can write to the ledger at runtime.

The [acceptance runner](ACCEPTANCE.md) is a local Node API. Reviewed callers supply test functions. Website content cannot execute tests.

## Product identity across a shared host

The [coverage contract](WORKSPACES.md) extends workflow acceptance with a separate product-to-entry inventory. A reviewed policy governs multiple workspaces. A host can deliver multiple products. The tuple of stable entry ID and viewport identifies an observation. The runner resolves the entry action, confirms the product and then probes the control. The verification module rejects incomplete or misattributed sets. A static case study consumes those same records. The existing acceptance API and application dependencies remain unchanged.
