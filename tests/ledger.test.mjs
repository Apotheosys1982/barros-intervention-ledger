import test from "node:test";
import assert from "node:assert/strict";
import { records, catalog, validate, safe } from "../scripts/validate.mjs";
import { filterRows, related } from "../src/queries.js";
test("classifications, baseline and evidence keys", () => {
  assert.equal(validate(records).baseline, 78);
  assert.equal(filterRows(records, { baseline: "1" }).length, 78);
});
test("all mapped links resolve", () => {
  for (const r of records) {
    for (const link of related(records, r, catalog.edges))
      assert(records.find((x) => x.id === link));
    for (const skill of r.competencies)
      assert(filterRows(records, { skill }).includes(r));
  }
});
test("multiple filters compose within local dates", () => {
  assert.equal(
    filterRows(records, {
      q: "keyboard composer",
      project: "VoiceForge",
      category: "Design",
      from: "2026-12-21",
      to: "2026-12-21",
      status: "Accepted",
      outcome: "Operator accepted",
      skill: "Frontend development",
    })[0].id,
    "EIL-047",
  );
});
test("reject duplicate keys and retitled copies with a duplicate project title", () => {
  for (const x of [records[0], { ...records[0], id: "EIL-8888" }])
    assert.throws(() => validate([...records, x]), /Duplicate/);
});
test("reject broken lineage and drift in baseline", () => {
  assert.throws(() =>
    validate(records, {
      ...catalog,
      edges: [["EIL-9999", "EIL-021", "Dependency", "a", "b"]],
    }),
  );
  assert.throws(() => validate(records.slice(1)));
});
test("reject unsafe destinations, extra fields and invalid dates", () => {
  for (const x of [
    { url: "https://example.org" },
    { secret: "value" },
    { at: "2026-02-31" },
  ])
    assert.throws(() =>
      validate([{ ...records[0], ...x }, ...records.slice(1)]),
    );
});
test("screen contact details and host paths", () => {
  for (const value of [
    "user@example.com",
    "file:///demo",
    "localhost",
    "/Users/example/",
  ])
    assert.throws(() => safe(value));
});
test("support dated, non-baseline additions", () => {
  assert.equal(
    validate([
      ...records,
      {
        ...records[0],
        id: "EIL-9999",
        type: "Decision",
        at: "2026-12-24",
        title: "Distinct future decision",
      },
    ]).records,
    records.length + 1,
  );
});
