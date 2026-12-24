// The caller supplies its approved CognitionForge installation and a reviewed local manifest.
export function ledgerProvider(manifest, now = Date.now) {
  const { items, version } = structuredClone(manifest);
  const source = "ledger",
    provider = "eil",
    capability = "diagnostic";
  const find = (key) => items.find((x) => x.id === key);
  return {
    provider,
    revision: version,
    ttlMs: 86400000,
    sources: [
      {
        id: source,
        title: "BARROS intervention procedures v" + version,
        url:
          "https://github.com/Apotheosys1982/barros-intervention-ledger/blob/v" +
          version +
          "/intelligence/manifest.json",
      },
    ],
    capabilities: [
      {
        id: capability,
        description:
          "Read one operational precedent by registered ID. No execution authority.",
        mode: "local",
        sources: [source],
        keys: items.map((x) => x.id),
      },
    ],
    read({ key }) {
      return structuredClone(find(key));
    },
    normalize(raw, { key }) {
      return raw
        ? [
            {
              key,
              source,
              retrievedAt: new Date(now()).toISOString(),
              value: raw,
            },
          ]
        : [];
    },
    validate(row) {
      return (
        !!find(row.key) &&
        row.source === source &&
        JSON.stringify(row.value) === JSON.stringify(find(row.key))
      );
    },
  };
}
