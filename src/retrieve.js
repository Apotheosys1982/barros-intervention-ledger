import { normalize } from "./queries.js";
const ignored = new Set(
  "does when why what this have with where help only still from into your after every about their while the and for our that always there are how can any sometimes before other".split(
    " ",
  ),
);
const words = (s) => [
  ...new Set(
    normalize(s)
      .split(" ")
      .filter((w) => w.length > 2 && !ignored.has(w))
      .map((w) => (w.length > 4 ? w.replace(/(es|s)$/, "") : w)),
  ),
];
export function retrieve(items, query, project = "") {
  const q = words(query);
  const scored = [];
  for (const item of items) {
    if (project && !item.projects.includes(project)) continue;
    let score = 0,
      matched = [];
    const groups = [
      [10, item.id + " " + item.name],
      [9, item.symptoms.join(" ")],
      [6, item.policies.join(" ")],
      [4, item.cause + " " + item.diagnose],
      [3, item.correct + " " + item.verify],
      [2, item.projects.join(" ")],
    ].map(([n, s]) => [n, words(s)]);
    for (const word of q) {
      let group = groups.find(([, list]) => list.includes(word));
      if (group) {
        score += group[0];
        matched.push(word);
      }
    }
    if (!query.trim() || score) scored.push({ item, score, matched });
  }
  return scored.sort(
    (a, b) => b.score - a.score || a.item.id.localeCompare(b.item.id),
  );
}
export function evaluate(item, findings) {
  if (
    !findings ||
    Array.isArray(findings) ||
    typeof findings !== "object" ||
    Object.keys(findings).some((k) => !item.checks.includes(k))
  )
    throw Error("Invalid check input");
  const failed = item.checks.filter((k) => findings[k] !== true);
  return {
    id: item.id,
    version: item.version,
    passed: !failed.length,
    failed,
    scope: "Declared checks only. Inspect fresh evidence independently.",
  };
}
