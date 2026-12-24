import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
export const read = (f) => JSON.parse(readFileSync(f));
export const scope = read("data/surfaces.json");
export const digest = (x) =>
  createHash("sha256").update(JSON.stringify(x)).digest("hex");
export function verify(
  receipt,
  policy = scope,
  now = Date.now(),
  maxAge = 3600000,
) {
  assert.equal(policy.version, 1);
  assert.equal(receipt.scope, digest(policy), "Unreviewed inventory");
  assert.equal(
    receipt.runner,
    digest(readFileSync("scripts/check-surfaces.mjs", "utf8")),
    "Changed probe",
  );
  const elapsed = now - Date.parse(receipt.at);
  assert(elapsed >= 0 && elapsed <= maxAge, "Stale or invalid capture");
  const keys = new Set();
  for (const s of policy.surfaces)
    for (const width of policy.widths) {
      const key = s.id + "/" + width;
      assert(!keys.has(key), "Duplicate scope");
      keys.add(key);
      const row = receipt.results.find(
        (x) => x.id === s.id && x.width === width,
      );
      assert(row, "Missing workspace " + key);
      for (const k of ["product", "site", "landmark", "identity", "enter"])
        assert.equal(row[k], s[k], key + " " + k);
      assert.deepEqual(
        row.checks,
        {
          visible: true,
          disabled: true,
          gray: true,
          noDestination: true,
          fragmentCleared: true,
          inert: true,
          noExternalRequests: true,
          upload: s.enter !== null ? true : null,
        },
        key,
      );
    }
  assert(keys.size > 0);
  assert.equal(
    receipt.results.length,
    keys.size,
    "Unexpected or duplicate receipt",
  );
  return keys.size;
}
