import { records, catalog, safe } from "../scripts/validate.mjs";
import { compile, generate, patterns } from "./registry.mjs";
import { readFileSync, writeFileSync, renameSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";
import { retrieve } from "../src/retrieve.js";
import assert from "node:assert/strict";
const revisions = JSON.parse(readFileSync("intelligence/revisions.json"));
export function plan(change) {
  safe(change);
  const {
    reason,
    source,
    add = [],
    revise = [],
    procedures = [],
    policyChanges = [],
  } = change;
  assert(
    Object.keys(change).every((k) =>
      [
        "reason",
        "source",
        "add",
        "revise",
        "procedures",
        "policyChanges",
      ].includes(k),
    ),
  );
  assert(
    typeof reason === "string" &&
      reason.trim().length >= 12 &&
      typeof source === "string" &&
      source.trim().length >= 6,
  );
  assert([add, revise, procedures, policyChanges].every(Array.isArray));
  assert(add.length + revise.length + procedures.length + policyChanges.length);
  const rows = structuredClone(records),
    ps = structuredClone(patterns),
    cat = structuredClone(catalog);
  const one = (list) =>
    assert(new Set(list).size === list.length, "Duplicate edit");
  one([...revise, ...add].map((x) => x.id));
  one(procedures.map((x) => x.id));
  one(policyChanges.map((x) => x[0]));
  for (const record of revise) {
    const i = rows.findIndex((x) => x.id === record.id);
    assert(i >= 0, "Unknown intervention");
    assert(
      JSON.stringify(rows[i]) !== JSON.stringify(record),
      "Unchanged record",
    );
    rows[i] = record;
  }
  rows.push(...add);
  for (const rule of policyChanges) {
    assert(
      Array.isArray(rule) &&
        rule.length === 3 &&
        rule.every((s) => typeof s === "string" && s.trim()),
    );
    const i = cat.standards.findIndex((x) => x[0] === rule[0]);
    if (i >= 0) cat.standards[i] = rule;
    else cat.standards.push(rule);
  }
  for (const p of procedures) {
    const i = ps.findIndex((x) => x.id === p.id);
    if (i >= 0) {
      const prior = ps[i];
      assert(
        p.version.localeCompare(prior.version, "en", { numeric: true }) > 0,
        "Advance the procedure version",
      );
      assert.deepEqual(
        p.history.slice(0, -1),
        prior.history,
        "Preserve revision history",
      );
      ps[i] = p;
    } else ps.push(p);
  }
  const reg = compile(ps, rows, cat);
  return {
    reg,
    ps,
    rows,
    cat,
    entry: {
      reason,
      source,
      add: add.map((x) => x.id),
      revise: revise.map((x) => x.id),
      procedures: procedures.map((x) => [x.id, x.version]),
      policies: policyChanges.map((x) => x[0]),
    },
    candidates: [...add, ...revise].map((r) => ({
      id: r.id,
      compare: retrieve(compile(patterns).items, r.title + " " + r.issue)
        .slice(0, 3)
        .map((x) => x.item.id),
    })),
  };
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const [, , file, mode] = process.argv;
  const { reg, ps, rows, cat, entry, candidates } = plan(
    JSON.parse(readFileSync(file)),
  );
  console.log(
    JSON.stringify({ entry, candidates, write: mode === "--write" }, null, 2),
  );
  if (mode === "--write") {
    const git = (...args) =>
      execFileSync("git", args, { encoding: "utf8" }).trim();
    assert(
      !git("status", "--porcelain", "--", "data", "intelligence", "skills"),
      "Start with clean registry inputs",
    );
    entry.parent = git("rev-parse", "HEAD");
    for (const [path, data] of Object.entries({
      "data/records.json": rows,
      "data/catalog.json": cat,
      "intelligence/patterns.json": ps,
      "intelligence/revisions.json": [...revisions, entry],
    })) {
      if (
        JSON.stringify(JSON.parse(readFileSync(path))) === JSON.stringify(data)
      )
        continue;
      writeFileSync(path + ".tmp", JSON.stringify(data, null, 2) + "\n", {
        flag: "wx",
      });
      renameSync(path + ".tmp", path);
    }
    for (const [path, content] of Object.entries(generate(reg))) {
      const { mkdirSync } = await import("node:fs");
      mkdirSync(path.slice(0, path.lastIndexOf("/")), { recursive: true });
      writeFileSync(path, content);
    }
  }
}
