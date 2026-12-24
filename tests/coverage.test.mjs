import { scope, verify, read, digest } from "../tools/coverage.mjs";
import assert from "node:assert/strict";
import test from "node:test";
const evidence = read("verification/surfaces.json");
const now = Date.parse(evidence.at);
test("required product paths survive changes to the probe", () => {
  assert.deepEqual(scope.widths, [390, 1440]);
  for (const [product, site, enter, landmark] of [
    ["Remote Gateway", "barros-remote-gateway", null, "Overview"],
    [
      "ClaimsForge",
      "barros-remote-gateway",
      "Open sandbox",
      "Document sandbox",
    ],
    ["Lex 4i", "barros-lex-4i", null, "Matter overview"],
  ]) {
    assert(
      scope.surfaces.some(
        (s) =>
          s.product === product &&
          s.site === site &&
          s.enter === enter &&
          s.landmark === landmark,
      ),
    );
  }
  assert.equal(verify(evidence, scope, now), scope.surfaces.length * 2);
});
for (const [name, change] of Object.entries({
  "host-only report": (r) => {
    r.results = r.results.filter((x) => x.product !== "ClaimsForge");
  },
  "overview relabeled": (r, c) =>
    Object.assign(c, r.results[0], { id: c.id, product: c.product }),
  "mobile omitted": (r, c) => r.results.splice(r.results.indexOf(c), 1),
  "duplicate instead of desktop": (r, c) => r.results.push(c),
  "missing intake": (r, c) => (c.checks.upload = false),
  clickable: (r, c) => (c.checks.disabled = false),
  "unseen navigation": (r, c) => (c.checks.inert = false),
  "active destination": (r, c) => (c.checks.noDestination = false),
  "obsolete link retained": (r, c) => (c.checks.fragmentCleared = false),
  "stale receipt": (r) => (r.at = new Date(now - 3600001).toISOString()),
  "different test": (r) => (r.runner = "changed"),
  "omitted policy": (r) => (r.scope = digest({ surfaces: [] })),
}))
  test("coverage rejects " + name, () => {
    const r = structuredClone(evidence);
    change(
      r,
      r.results.find((x) => x.product === "ClaimsForge" && x.width === 390),
    );
    assert.throws(() => verify(r, scope, now));
  });
