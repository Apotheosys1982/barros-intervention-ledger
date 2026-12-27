// Invoke from the reviewer process. Inputs are direct observations, never claims read from a project receipt.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
const digest = (b) => createHash("sha256").update(b).digest("hex");
export async function qualifyPublicDelivery(policy, reviewer) {
  assert.equal(policy.access, "public");
  const entry = new URL(policy.url);
  assert.equal(entry.protocol, "https:");
  assert(!entry.hash && !entry.username && !entry.password && !entry.search);
  assert(policy.release.length > 0 && policy.parts.length > 0);
  const root = await reviewer.read(entry.href);
  assert.equal(root.url, entry.href);
  assert.equal(root.status, 200);
  assert(root.body.length <= policy.maxEntry);
  assert.equal(digest(reviewer.launcher(root.body)), policy.loader);
  const files = [];
  for (const { name, sha } of policy.parts) {
    assert(/^[A-Za-z0-9_-]+\.bin$/.test(name));
    const u = new URL(name, entry);
    const part = await reviewer.read(u.href);
    assert.equal(part.url, u.href);
    assert.equal(part.status, 200);
    assert(part.body.length > 0 && part.body.length <= policy.maxPart);
    assert.equal(digest(part.body), sha);
    files.push(part.body);
  }
  assert.equal(
    digest(await reviewer.unpack(Buffer.concat(files))),
    policy.scene,
  );
  assert.equal(digest(await reviewer.download(policy.release)), policy.archive);
  for (const profile of ["desktop", "mobile"]) {
    const result = await reviewer.walk(
      entry.href,
      profile,
      policy.parts[0].name,
    );
    assert.equal(result.url, entry.href);
    assert.equal(result.scene, policy.scene);
    assert.equal(result.engine, policy.engine);
    assert.equal(result.profile, profile);
    assert.equal(result.retried, true);
    assert.equal(result.progress, true);
    assert.equal(result.quality, policy.quality[profile]);
    assert(
      Number.isFinite(result.metres) &&
        result.metres >= policy.minWalk &&
        policy.minWalk > 0,
    );
    assert(
      result.before.length > 0 &&
        result.after.length > 0 &&
        digest(result.before) !== digest(result.after),
    );
  }
  return {
    delivery: true,
    visualAcceptance: "separate",
    deviceAcceptance: "separate",
  };
}
