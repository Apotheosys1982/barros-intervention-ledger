import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { retrieve } from "../src/retrieve.js";
const root = "regressions/trial/";
const read = (p) => readFileSync(root + p, "utf8");
for (const entry of read("freeze.txt").trim().split("\n")) {
  const [hash, path] = entry.split("  ");
  assert.equal(createHash("sha256").update(read(path)).digest("hex"), hash);
}
const results = {};
for (const group of ["original", "control", "assisted"]) {
  assert.equal(read(group + "/README.md"), read("original/README.md"));
  results[group] = JSON.parse(
    execFileSync(process.execPath, [root + "grade.mjs", root + group]),
  );
}
const reg = JSON.parse(readFileSync("intelligence/manifest.json"));
const queries = [
  ...read("assisted/receipt.md").matchAll(/Original query\*\* — “(.+?)”/g),
].map((x) => x[1]);
const cases = ["fresh-gate", "progressive-audio", "turn-state"].map((id, i) => {
  const letter = "ABC"[i];
  const test = (group) =>
    Object.entries(results[group])
      .filter(([k]) => k.startsWith(letter + "."))
      .every(([, pass]) => pass === true);
  const query = queries[i];
  const ranking = retrieve(reg.items, query)
    .slice(0, 6)
    .map((x) => [x.item.id, x.score]);
  assert.equal(ranking[0][0], id);
  assert.equal(test("original"), false);
  assert(test("control") && test("assisted"));
  return {
    id,
    version: "1.0.0",
    query,
    ranking,
    evidence: [["EIL-057"], ["EIL-041", "EIL-046"], ["EIL-066", "EIL-074"]][i],
    controlPassed: test("control"),
    assistedPassed: test("assisted"),
  };
});
console.log(
  JSON.stringify(
    {
      checkout: "19bf484fbe406f2cf7b3bfbef77cb187c18eae40",
      scope:
        "Two independent agents, one per arm. Synchronous Node fixtures only. The stored repairs and retrieval queries can be replayed independently.",
      results,
      cases,
    },
    null,
    2,
  ),
);
