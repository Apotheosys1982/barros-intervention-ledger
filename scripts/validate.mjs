import fs from "node:fs";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import Ajv from "ajv";
import { createHash } from "node:crypto";
import { normalize } from "../src/queries.js";
const read = (path) => JSON.parse(fs.readFileSync(path, "utf8"));
const check = new Ajv({ strict: true }).compile(
  read("data/record.schema.json"),
);
export const records = read("data/records.json"),
  catalog = read("data/catalog.json");
export function safe(value) {
  assert(
    !/(?:\/Users\/|\/home\/|file:\/\/|@[^ "]+\.[a-z]+\b|[a-z0-9-]+\.ts\.net|(?:\d{1,3}\.){3}\d{1,3}|localhost|gh[pousr]_|sk-[a-zA-Z0-9]{12}|AKIA[A-Z0-9]{16}|-----BEGIN|<script|bearer\s+\S+|(?:api[_-]?key|password)\s*[=:])/i.test(
      JSON.stringify(value),
    ),
    "Publication screen failed",
  );
}
export function validate(data, cat = catalog) {
  safe(data);
  safe(cat);
  let ids = new Set(),
    names = new Set(),
    edges = new Set();
  const exists = (id) => assert(ids.has(id), "Missing record " + id);
  assert.equal(cat.version, 1);
  for (const r of data) {
    assert(check(r), r.id + " " + JSON.stringify(check.errors));
    assert(
      Number.isFinite(Date.parse(r.at)) &&
        new Date(r.at.slice(0, 10) + "T00:00Z").toISOString().slice(0, 10) ===
          r.at.slice(0, 10),
      "Invalid date " + r.id,
    );
    assert(!ids.has(r.id), "Duplicate ID " + r.id);
    ids.add(r.id);
    const key = normalize(r.project + " " + r.title);
    assert(!names.has(key), "Duplicate title " + key);
    names.add(key);
    assert(
      cat.standards.some(([s]) => s === r.standard) &&
        r.competencies.every((x) => cat.competencies.includes(x)),
      r.id + " classification",
    );
    if (r.url) {
      const u = new URL(r.url);
      assert(u.href === r.url && u.pathname.indexOf("/Apotheosys1982/") === 0);
    }
    assert(
      r.source.trim().length > 5 &&
        r.decision.trim().length > 12 &&
        r.reasoning.trim().length > 12,
    );
    assert(r.outcome !== "Operator accepted" || r.status === "Accepted");
  }
  const frozen = data
    .filter((x) => Number(x.id.slice(4)) <= 78)
    .sort((a, b) => a.id.localeCompare(b.id));
  assert.equal(frozen.length, 78);
  assert.equal(frozen.filter((x) => x.type === "Review").length, 18);
  assert.equal(
    frozen.filter((x) => ["Direct", "Repeat"].includes(x.type)).length,
    60,
  );
  assert.equal(
    createHash("sha256")
      .update(JSON.stringify(frozen.map(({ id, at, type }) => [id, at, type])))
      .digest("hex"),
    read("data/baseline.json").digest,
    "Baseline identity changed",
  );
  for (let [a, b, k, t, s] of cat.edges) {
    exists(a);
    exists(b);
    assert(
      a !== b &&
        !edges.has(a + b) &&
        t &&
        s &&
        ["Dependency", "Documented", "Interpretation"].includes(k),
      "Invalid edge",
    );
    edges.add(a + b);
  }
  for (const [t, p, refs, ...story] of cat.studies) {
    assert(t && p && refs.length && story.length === 4);
    refs.forEach(exists);
  }
  for (const s of cat.standards)
    assert(s.length === 3 && data.some((r) => r.standard === s[0]));
  for (const c of cat.competencies)
    assert(data.some((r) => r.competencies.includes(c)));
  return {
    records: ids.size,
    projects: new Set(data.map((r) => r.project)).size,
    baseline: frozen.length,
    competencies: cat.competencies.length,
    mappings: data.reduce((n, r) => n + r.competencies.length, 0),
    standards: cat.standards.length,
    links: edges.size,
    studies: cat.studies.length,
  };
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const [op, path, flag] = process.argv.slice(2);
  if (op === "import") {
    const additions = read(path);
    assert(Array.isArray(additions) && additions.length);
    const next = records.concat(additions);
    console.log(validate(next));
    if (flag === "--write") {
      const tmp = "data/.import.tmp";
      fs.writeFileSync(tmp, JSON.stringify(next, null, 2) + "\n", {
        flag: "wx",
      });
      fs.renameSync(tmp, "data/records.json");
    } else console.log("Dry run only");
  } else if (op === "export") {
    validate(records);
    fs.writeFileSync(path, JSON.stringify(records, null, 2) + "\n", {
      flag: "wx",
    });
  } else {
    assert(!op);
    console.log(validate(records));
  }
}
