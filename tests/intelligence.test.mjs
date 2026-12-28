import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import test from "node:test";
import assert from "node:assert/strict";
import { compile, patterns, generate } from "../tools/registry.mjs";
import { retrieve, evaluate } from "../src/retrieve.js";
import { plan } from "../tools/update.mjs";
import { records } from "../scripts/validate.mjs";
import { ledgerProvider } from "../tools/provider.mjs";
const read = (p) => JSON.parse(readFileSync(p));
const reg = compile(patterns);
const queries = read("regressions/discovery.json");
for (const p of reg.items)
  test("check:" + p.id, () => {
    assert.equal(retrieve(reg.items, queries[p.id])[0].item.id, p.id);
    const evidence = Object.fromEntries(p.checks.map((x) => [x, true]));
    assert(evaluate(p, evidence).passed);
    for (const key of p.checks) {
      for (const bad of [false, undefined, "true"])
        assert(!evaluate(p, { ...evidence, [key]: bad }).passed);
    }
    assert.throws(() => evaluate(p, { ...evidence, extra: true }));
  });
test("history maps in both directions and links to a skill", () => {
  for (const r of records)
    assert(reg.indexes.intervention[r.id]?.length || reg.historicalOnly[r.id]);
  for (const p of reg.items)
    for (const id of p.origins) {
      assert(reg.indexes.intervention[id].includes(p.id));
      assert.equal(reg.indexes.skill[p.skill][0], p.id);
      assert(readFileSync(p.skill, "utf8").includes(id));
    }
  assert.deepEqual(generate(reg), generate(compile(patterns)));
});
test("no silent stale qualification, incomplete origins or duplicate name", () => {
  const edit = (patch) => [{ ...patterns[0], ...patch }, ...patterns.slice(1)];
  for (const patch of [
    { origins: ["EIL-99999"] },
    { qualification: "fixture-tested" },
    { name: patterns[1].name },
    { policies: ["Invalid"] },
    { version: "2.0.0" },
  ])
    assert.throws(() => compile(edit(patch)));
});
test("matching is bounded and filtered by project", () => {
  assert.equal(retrieve(reg.items, "xyzzynotfound").length, 0);
  assert(
    retrieve(reg.items, "keyboard", "VoiceForge").every((x) =>
      x.item.projects.includes("VoiceForge"),
    ),
  );
});
test("local provider rejects a changed result and unknown key", () => {
  const provider = ledgerProvider(reg),
    key = reg.items[0].id;
  const row = provider.normalize(provider.read({ key }), { key })[0];
  assert(provider.validate(row));
  row.value.name = "changed";
  assert(!provider.validate(row));
  assert.equal(provider.read({ key: "unknown" }), undefined);
});
test("replay frozen trials and compare both arms", () => {
  const x = JSON.parse(
    execFileSync(process.execPath, ["regressions/replay.mjs"]),
  );
  const frozen = read("verification/experiment.json");
  const prior = read("verification/rankings-134.json");
  const rankings = read("verification/rankings-135.json");
  // Delivery diagnosis adds one four-point token to the runner-up only.
  assert.deepEqual(prior[0][1], ["release-sync", 26]);
  prior[0][1][1] = 30;
  assert.deepEqual(rankings, prior);
  // EIL-137 adds feedback evidence to the audio query. Only this nonwinner moves.
  assert.deepEqual(rankings[1].splice(4, 1), [["stream-feedback", 4]]);
  rankings[1].splice(2, 0, ["stream-feedback", 7]);
  assert.deepEqual(
    read("verification/rankings-134.json").map((rows) =>
      rows.filter(([id]) => id !== "architectural-inheritance"),
    ),
    read("verification/rankings-132.json"),
  );
  assert.deepEqual(
    x.cases.map((c) => c.ranking),
    rankings,
  );
  // Compare the original execution evidence verbatim. The expanded catalog
  // has a new ranking tail but must preserve each winning ID and score.
  assert.deepEqual(
    x.cases.map((c) => c.ranking[0]),
    frozen.cases.map((c) => c.ranking[0]),
  );
  assert.deepEqual(x, {
    ...frozen,
    cases: frozen.cases.map((c, i) => ({ ...c, ranking: rankings[i] })),
  });
});
test("new records require classification and source, prior revisions are preserved", () => {
  const r = {
    ...records[0],
    id: "EIL-99099",
    title: "New contour issue",
    type: "Decision",
  };
  const change = {
    source: "Test fixture",
    reason: "Exercise intake without saving",
    add: [r],
  };
  assert.throws(() => plan(change));
  assert(
    plan({
      ...change,
      add: [
        {
          ...r,
          historicalOnly: "Review only, no general corrective mechanism.",
        },
      ],
    }).reg.historicalOnly[r.id],
  );
  const p = patterns[0];
  const revised = {
    ...p,
    version: "1.0.1",
    origins: [...p.origins, r.id],
    history: [
      ...p.history,
      { version: "1.0.1", change: "Link new contour record." },
    ],
  };
  const x = plan({ ...change, procedures: [revised] });
  assert.deepEqual(x.reg.indexes.intervention[r.id], [p.id]);
  assert.equal(x.rows.length, records.length + 1);
  assert.throws(() =>
    plan({
      ...change,
      procedures: [{ ...revised, history: revised.history.slice(1) }],
    }),
  );
  assert.throws(() => plan({ ...change, add: [records[0]] }));
  assert.equal(
    plan({
      ...change,
      add: [],
      revise: [{ ...records[0], result: "Revised test observation." }],
    }).rows[0].result,
    "Revised test observation.",
  );
});
