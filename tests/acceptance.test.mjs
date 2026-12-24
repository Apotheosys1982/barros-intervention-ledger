import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID, createHash } from "node:crypto";
import { qualify } from "../tools/acceptance.mjs";
const rule = {
  id: "scan",
  owner: "reader",
  files: ["tools/acceptance.mjs"],
  proof: ["unseen"],
  release: "candidate",
};
const row = {
  ...rule,
  implementation: rule.files,
  simulation: "Fixture only",
  remaining: "Real browser test",
  dependency: "No access dependency",
};
const run = (reader, changes = {}, deps = true) =>
  qualify({
    rules: [rule],
    requirements: [{ ...row, ...changes }],
    roots: { reader: "." },
    dependencyCheck: () => deps,
    tests: {
      unseen() {
        const id = randomUUID();
        const text = reader(id);
        return {
          passed: text === id,
          sha256: createHash("sha256").update(text).digest("hex"),
        };
      },
    },
  });
test("Protocol fixture rejects a constant result", () =>
  assert.rejects(
    run(() => "fixed"),
    /Failed unseen/,
  ));
test("Reject misplaced code", () =>
  assert.rejects(
    run((x) => x, { owner: "transport" }),
    /Ownership/,
  ));
test("Reject missing proof and drift", async () => {
  await assert.rejects(
    run((x) => x, { proof: [] }),
    /verification/,
  );
  await assert.rejects(
    run((x) => x, {}, false),
    /Dependency/,
  );
  assert.deepEqual((await run((x) => x)).open, []);
});
