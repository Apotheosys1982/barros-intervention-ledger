import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { records, safe } from "../scripts/validate.mjs";
import { assessPause } from "../tools/service-lifecycle.mjs";
const receipt = JSON.parse(readFileSync("verification/service-lifecycle.json"));
test("published VoiceForge observation distinguishes runtime and startup policy", () => {
  safe(receipt);
  const record = records.find((x) => x.id === receipt.record);
  assert.equal(record.project, "VoiceForge");
  assert.equal(record.at, receipt.observedAt.slice(0, 10));
  assert.equal(assessPause(receipt, 15).pauseVerified, true);
  assert.match(receipt.scope, /No reboot/);
});
test("quiet service with automatic startup enabled fails a continuing pause", () => {
  assert.deepEqual(assessPause({ ...receipt, disabledOverride: false }, 15), {
    quiet: true,
    startupDisabled: false,
    pauseVerified: false,
  });
});
test("a policy change alone cannot certify shutdown", () => {
  for (const field of [
    "jobLoaded",
    "supervisorSeen",
    "listenerSeen",
    "statusPollSeen",
  ])
    assert.equal(
      assessPause({ ...receipt, [field]: true }, 15).pauseVerified,
      false,
    );
});
test("missing or insufficient observations remain unverified", () => {
  for (const key of [
    "disabledOverride",
    "supervisorSeen",
    "jobLoaded",
    "listenerSeen",
    "statusPollSeen",
    "samples",
    "durationSeconds",
  ])
    assert.equal(
      assessPause({ ...receipt, [key]: undefined }, 15).pauseVerified,
      false,
    );
  assert.equal(
    assessPause({ ...receipt, samples: 1 }, 15).pauseVerified,
    false,
  );
  assert.equal(
    assessPause({ ...receipt, durationSeconds: 5 }, 15).pauseVerified,
    false,
  );
  assert.throws(() => assessPause(receipt, 0));
});
