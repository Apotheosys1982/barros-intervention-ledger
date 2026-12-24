import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";

const base = new URL(
  process.argv[2] || "https://barros-intervention-ledger.netlify.app/",
);
const expected = JSON.parse(readFileSync("dist/version.json"));
if (expected.commit !== "local")
  assert.equal(
    expected.commit,
    execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim(),
  );
async function get(path) {
  const res = await fetch(new URL(path, base), {
    redirect: "error",
    signal: AbortSignal.timeout(25000),
  });
  assert.equal(res.status, 200, path);
  return Buffer.from(await res.arrayBuffer());
}
const live = JSON.parse((await get("version.json")).toString());
assert.deepEqual(live, expected);
const checked = [];
for (const [file, digest] of Object.entries(expected.files)) {
  const bytes = await get(file === "index.html" ? "/" : file);
  const hash = createHash("sha256").update(bytes).digest("hex");
  assert.equal(hash, digest, file);
  checked.push(file);
}
console.log(
  JSON.stringify(
    { site: base.href, checkedAt: new Date().toISOString(), ...live, checked },
    null,
    2,
  ),
);
