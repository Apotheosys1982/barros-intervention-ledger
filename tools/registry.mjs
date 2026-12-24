import fs from "node:fs";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import Ajv from "ajv";
import { records, catalog, validate, safe } from "../scripts/validate.mjs";
import { normalize } from "../src/queries.js";
const read = (p) => JSON.parse(fs.readFileSync(p));
const packageVersion = read("package.json").version;
const schema = new Ajv({ strict: true }).compile(
  read("schemas/pattern.schema.json"),
);
export const patterns = read("intelligence/patterns.json");
const slug = (s) => normalize(s).replaceAll(" ", "-");
const sorted = (list) => [...new Set(list)].sort();
const digest = (s) => createHash("sha256").update(s).digest("hex");
export function compile(patterns, rows = records, cat = catalog) {
  validate(rows, cat);
  safe(patterns);
  const unique = new Set(),
    coverage = new Set(),
    lookup = new Map(rows.map((x) => [x.id, x]));
  const policies = cat.standards.map(([name, rule, regression]) => ({
    id: slug(name),
    name,
    rule,
    regression,
  }));
  assert.equal(new Set(policies.map((x) => x.id)).size, policies.length);
  const items = patterns.map((p) => {
    assert(schema(p), JSON.stringify(schema.errors));
    for (const key of ["id:" + p.id, "name:" + normalize(p.name)]) {
      assert(!unique.has(key), "Duplicate " + key);
      unique.add(key);
    }
    assert.equal(p.history.at(-1).version, p.version);
    assert.equal(
      new Set(p.history.map((x) => x.version)).size,
      p.history.length,
    );
    if (p.qualification === "fixture-tested")
      assert(
        fs.existsSync("verification/experiment.json") &&
          read("verification/experiment.json").cases.some(
            (c) =>
              c.id === p.id &&
              c.version === p.version &&
              c.assistedPassed === true,
          ),
        "Missing agent evidence",
      );
    const sources = p.origins.map((k) => {
      assert(lookup.has(k), "Missing origin " + k);
      coverage.add(k);
      return lookup.get(k);
    });
    const rules = p.policies.map((name) => {
      let rule = policies.find((x) => x.name === name);
      assert(rule, "Unknown policy " + name);
      return rule;
    });
    return {
      ...p,
      projects: sorted(sources.map((r) => r.project)),
      evidenceStatus: Object.fromEntries(sources.map((r) => [r.id, r.status])),
      policyIds: rules.map((x) => x.id),
      skill: "skills/eil-" + p.id + "/SKILL.md",
      regression: "check:" + p.id,
    };
  });
  const historicalOnly = {};
  for (const row of rows)
    if (row.historicalOnly) {
      assert(
        !coverage.has(row.id),
        "Clear historicalOnly when linking a procedure",
      );
      coverage.add(row.id);
      historicalOnly[row.id] = row.historicalOnly;
    }
  assert.equal(
    coverage.size,
    rows.length,
    "Review each record for applicable intelligence",
  );
  const by = (keys) =>
    Object.fromEntries(
      sorted(items.flatMap(keys)).map((k) => [
        k,
        items.filter((x) => keys(x).includes(k)).map((x) => x.id),
      ]),
    );
  const indexes = {
    project: by((x) => x.projects),
    symptom: by((x) => x.symptoms),
    problem: by((x) => [x.name]),
    policy: by((x) => x.policyIds),
    intervention: by((x) => x.origins),
    skill: by((x) => [x.skill]),
  };
  for (const p of policies) assert(indexes.policy[p.id], p.name);
  return {
    schema: 1,
    historicalOnly,
    version: packageVersion,
    records: "data/records.json",
    policies,
    items,
    indexes,
  };
}
function skill(p, reg) {
  const rules = reg.policies.filter((x) => p.policyIds.includes(x.id));
  return [
    "---",
    "name: eil-" + p.id,
    "description: " +
      JSON.stringify(
        p.name + ". Use when investigating " + p.symptoms.join(", ") + ".",
      ),
    "---",
    "",
    "# " + p.name,
    "",
    p.applies + " " + p.avoid,
    "",
    "## Inspect",
    "",
    p.evidence +
      ". Review the current source and reproduce the symptom before editing.",
    "",
    "## Diagnose",
    "",
    p.diagnose,
    "",
    "Possible mechanism — " + p.cause,
    "",
    "## Correct within scope",
    "",
    p.correct,
    "",
    ...rules.map((r) => r.rule),
    "",
    "## Validate",
    "",
    p.verify,
    ...rules.map((r) => r.regression),
    "",
    ...p.checks.map((c) => "- " + c),
    "",
    "## Evidence and receipt",
    "",
    "Version " +
      p.version +
      " · " +
      p.qualification +
      ". Check each precedent against the current revision. Preserve approved neighboring behavior. Stop on conflicting authority or missing prerequisites.",
    "",
    ...p.origins.map(
      (id) =>
        "- [" +
        id +
        "](https://barros-intervention-ledger.netlify.app/#record/" +
        id +
        ") · " +
        p.evidenceStatus[id],
    ),
    "",
    "Return the affected revision, symptom, matching IDs, applicability and exclusions, authorized diff, fresh results including failures, limitations and rollback. A recorded precedent does not authorize operations.",
    "",
  ].join("\n");
}
const serialize = (x) => JSON.stringify(x, null, 2) + "\n";
export function generate(reg) {
  const files = { "intelligence/manifest.json": serialize(reg) };
  const inventory = {};
  for (const item of reg.items) {
    files[item.skill] = skill(item, reg);
    inventory[item.id] = {
      role: item.name,
      availability: "Local skill and diagnostic record",
      access: "See LICENSE. Inspect and evaluate locally.",
      observed: item.qualification,
      limits: item.avoid,
      cost: "Local processing, no inference required",
      version: item.version,
      operations: item.symptoms,
      evidence: Object.fromEntries(
        [
          item.skill,
          "intelligence/manifest.json",
          "data/records.json",
          "data/catalog.json",
        ].map((p) => [p, digest(files[p] ?? fs.readFileSync(p))]),
      ),
    };
  }
  files["intelligence/inventory.json"] = serialize({
    workspace: "BARROS Engineering Intervention Ledger",
    asOf: reg.version,
    operations: inventory,
  });
  return files;
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  safe(read("intelligence/revisions.json"));
  const reg = compile(patterns),
    files = generate(reg);
  for (const [file, content] of Object.entries(files)) {
    if (process.argv[2] === "--write") {
      fs.mkdirSync(file.slice(0, file.lastIndexOf("/")), { recursive: true });
      fs.writeFileSync(file, content);
    } else
      assert(
        fs.readFileSync(file, "utf8") === content,
        "Stale " + file + " — run npm run registry",
      );
  }
  for (const folder of fs.readdirSync("skills"))
    assert(
      Object.hasOwn(files, "skills/" + folder + "/SKILL.md"),
      "Unregistered skill " + folder,
    );
  console.log({
    patterns: reg.items.length,
    skills: Object.keys(reg.indexes.skill).length,
    policies: reg.policies.length,
    origins: Object.keys(reg.indexes.intervention).length,
  });
}
