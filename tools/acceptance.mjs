// EIL-FUNCTIONAL-INTEGRITY-001. Policy and test implementations are trusted
// inputs controlled by the reviewer. Never run commands from a candidate file.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, realpathSync } from "node:fs";
import { join, sep } from "node:path";
export async function qualify({
  rules,
  requirements,
  roots,
  tests,
  dependencyCheck,
}) {
  assert(
    rules.length && rules.length === requirements.length,
    "Incomplete coverage",
  );
  const ids = new Set();
  const rows = rules.map(({ id, owner, files, proof, release }) => {
    const row = requirements.find((x) => x.id === id);
    assert(row && !ids.has(id), "Missing or duplicate requirement " + id);
    ids.add(id);
    assert.equal(row.owner, owner, "Ownership violation " + id);
    assert.deepEqual(row.implementation, files, "Missing implementation " + id);
    assert.deepEqual(row.proof, proof, "Wrong verification " + id);
    assert.equal(row.release, release);
    assert(["candidate", "open"].includes(release));
    assert(
      row.simulation?.trim() && row.remaining?.trim() && row.dependency?.trim(),
      "Missing boundaries",
    );
    if (release === "candidate") assert(files.length && proof.length);
    const root = realpathSync(roots[owner]);
    const digests = files.map((file) => {
      const path = realpathSync(join(root, file));
      assert(path.startsWith(root + sep), "Outside owner");
      const bytes = readFileSync(path);
      assert(bytes.length);
      return createHash("sha256").update(bytes).digest("hex");
    });
    return { ...row, digests };
  });
  assert.equal(await dependencyCheck(), true, "Dependency mismatch");
  const receipts = {};
  for (const name of new Set(rows.flatMap((r) => r.proof))) {
    assert(Object.hasOwn(tests, name), "Missing test " + name);
    const result = await tests[name]();
    assert.equal(result?.passed, true, "Failed " + name);
    assert.match(result.sha256, /^[0-9a-f]{64}$/);
    receipts[name] = result;
  }
  return {
    procedure: "EIL-FUNCTIONAL-INTEGRITY-001",
    at: new Date().toISOString(),
    rows,
    receipts,
    open: rows.filter((r) => r.release === "open").map((r) => r.id),
  };
}
