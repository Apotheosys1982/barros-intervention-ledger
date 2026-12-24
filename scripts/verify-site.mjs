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
const sha = (bytes) => createHash("sha256").update(bytes).digest("hex");
const transport = { hostingCommentRemoved: false };
for (const [file, digest] of Object.entries(expected.files)) {
  const bytes = await get(file === "index.html" ? "/" : file);
  let hash = sha(bytes);
  if (file === "index.html") {
    transport.receivedHTML = hash;
    if (hash !== digest) {
      // Only the exact three host-inserted comment lines at this position.
      const lines = bytes.toString("latin1").split("\n");
      const comment = Buffer.from(
        lines.splice(4, 3).join("\n") + "\n",
        "latin1",
      );
      transport.commentSHA256 = sha(comment);
      assert.equal(
        transport.commentSHA256,
        "0f41bdbb740efb03c93df0c79ca87319c75587c3f4e8e54444e18bae4fb81982",
        "Unexpected HTML transformation",
      );
      transport.hostingCommentRemoved = true;
      hash = sha(Buffer.from(lines.join("\n"), "latin1"));
    }
  }
  assert.equal(hash, digest, file);
  checked.push(file);
}
console.log(
  JSON.stringify(
    {
      site: base.href,
      checkedAt: new Date().toISOString(),
      ...live,
      transport,
      checked,
    },
    null,
    2,
  ),
);
