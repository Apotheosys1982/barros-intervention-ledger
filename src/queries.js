export const unique = (list) => [...new Set(list)].sort();
export const normalize = (s) =>
  s
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
export const matches = (record, q) => {
  const body = normalize(Object.values(record).join(" "));
  return normalize(q)
    .split(" ")
    .every((word) => body.includes(word));
};
export function filterRows(rows, filter) {
  return rows.filter((r) =>
    Object.entries(filter).every(([k, v]) => {
      if (!v) return true;
      if (k === "q") return matches(r, v);
      if (k === "from") return r.at.slice(0, 10) >= v;
      if (k === "to") return r.at.slice(0, 10) <= v;
      if (k === "skill") return r.competencies.includes(v);
      if (k === "baseline") return Number(r.id.slice(4)) <= 78;
      if (k === "month") return r.at.startsWith(v);
      return r[k] === v;
    }),
  );
}
export function related(all, r, edges) {
  const linked = edges.flatMap(([a, b]) =>
    a === r.id ? [b] : b === r.id ? [a] : [],
  );
  return [
    ...new Set([
      ...linked,
      ...all
        .filter((x) => x.standard === r.standard && x.id !== r.id)
        .map((x) => x.id),
    ]),
  ].slice(0, 5);
}
