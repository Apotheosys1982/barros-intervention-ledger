import test from "node:test";
import assert from "node:assert/strict";
import { qualifyInheritance, hash } from "../tools/inheritance.mjs";
const file = (name, id = name) => {
  const path = "regressions/inheritance/" + name + ".mjs";
  return { path, id, sha256: hash(path) };
};
const policy = {
  version: "fixture.1",
  owner: file("engine"),
  symbol: "shade",
  consumers: [file("gallery"), file("studio")],
  probe(id, kind, nonce) {
    const fresh = kind === "unseen",
      view = fresh ? id + nonce : id;
    const flux = fresh ? parseInt(nonce.slice(0, 5), 16) + 7 : 3;
    const surface = {
      flux,
      albedo: id === "gallery" ? [2, 3] : [7, 5],
      bounce: id === "gallery" ? 1 : 6,
    };
    const result = surface.albedo.map((v) => v * flux + v * surface.bounce);
    const patch = [-flux, -71],
      wrap = (x) =>
        id === "gallery" ? { frame: view, light: x } : [view, x[1], x[0]];
    return {
      input: { view, surface },
      args: [surface],
      expected: wrap(result),
      result,
      patch,
      changed: wrap(patch),
    };
  },
};
test("two projects, unseen inputs, active dependency, stale and altered observations", () => {
  const a = qualifyInheritance(policy),
    b = qualifyInheritance(policy);
  assert(a.verify(a.receipt));
  assert.equal(a.receipt.trials.length, 4);
  assert.throws(() => a.verify(b.receipt), /Stale/);
  a.receipt.trials[0].normal.output.light[0]++;
  assert.throws(() => a.verify(a.receipt), /altered/);
});
for (const [name, message] of Object.entries({
  documentation: /absent/,
  substitute: /Substitute path/,
  degraded: /Historical/,
  demo: /Historical/,
})) {
  test("reject " + name, () =>
    assert.throws(
      () =>
        qualifyInheritance({
          ...policy,
          consumers: [file(name, "gallery"), file("studio")],
        }),
      message,
    ),
  );
}
test("reject owner drift and duplicate consumer aliases", () => {
  assert.throws(
    () =>
      qualifyInheritance({
        ...policy,
        owner: { ...policy.owner, sha256: "0".repeat(64) },
      }),
    /Unapproved/,
  );
  assert.throws(
    () =>
      qualifyInheritance({
        ...policy,
        consumers: [file("gallery"), file("gallery", "copy")],
      }),
    /Duplicate/,
  );
});
