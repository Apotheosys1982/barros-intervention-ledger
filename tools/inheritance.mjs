// Independent reviewer supplies the pinned implementation, two entries, oracle and challenges.
import { readFileSync, writeFileSync, realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createHash, randomBytes } from "node:crypto";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
export const hash = (path) =>
  createHash("sha256").update(readFileSync(path)).digest("hex");
function pin(file) {
  assert.equal(file.sha256, hash(file.path), "Unapproved artifact");
  return { path: realpathSync(file.path), sha256: file.sha256 };
}
const sample = () => randomBytes(16).toString("hex");
export function qualifyInheritance(policy) {
  const {
    owner,
    symbol,
    consumers,
    dependencies = [],
    version,
    probe,
  } = policy;
  assert(
    version && /^[a-zA-Z_$][\w$]*$/.test(symbol),
    "Missing release or export",
  );
  assert(consumers.length >= 2, "Two independent projects required");
  for (const key of ["id", "sha256"])
    assert.equal(
      new Set(consumers.map((x) => x[key])).size,
      consumers.length,
      "Duplicate project",
    );
  const files = [owner, ...dependencies, ...consumers];
  files.forEach(pin);
  const nonce = sample(),
    trials = [],
    inputs = new Set();
  for (const consumer of consumers) {
    assert(consumer.id && consumer.id.trim());
    const seen = new Set();
    for (const kind of ["baseline", "unseen"]) {
      const { input, args, result, expected, patch, changed } = probe(
        consumer.id,
        kind,
        nonce,
      );
      assert.notDeepEqual(result, patch, "Ineffective substitution");
      assert.notDeepEqual(expected, changed, "No causal output check");
      assert(
        Array.isArray(args) &&
          [input, result, expected, patch, changed].every(
            (x) => x !== undefined,
          ),
      );
      const key = JSON.stringify(input);
      if (kind === "unseen") assert(key.includes(nonce), "Missing fresh input");
      assert(!seen.has(key) && !inputs.has(key), "Inputs must differ");
      seen.add(key);
      inputs.add(key);
      const run = (altered) => {
        const observed = JSON.parse(
          execFileSync(
            process.execPath,
            [
              fileURLToPath(
                new URL("./inheritance-runner.mjs", import.meta.url),
              ),
            ],
            {
              input: JSON.stringify({
                owner: pin(owner),
                consumer: pin(consumer),
                symbol,
                input,
                patch: altered ? patch : undefined,
              }),
              env: {},
              timeout: 5000,
              maxBuffer: 1000000,
              stdio: ["pipe", "pipe", "pipe"],
            },
          ),
        );
        assert.equal(
          observed.loaded,
          owner.sha256,
          "Canonical implementation absent",
        );
        assert.deepEqual(
          observed.calls,
          [{ args, result }],
          "Canonical invocation mismatch",
        );
        assert.deepEqual(
          observed.output,
          altered ? changed : expected,
          altered ? "Substitute path" : "Historical capability changed",
        );
        return observed;
      };
      trials.push({
        id: consumer.id,
        kind,
        input,
        normal: run(false),
        challenge: run(true),
      });
    }
  }
  files.forEach(pin);
  const trusted = {
    version,
    nonce,
    symbol,
    files: files.map((x) => x.sha256),
    trials,
    scope: "Observed reviewer trials only",
  };
  // The live reviewer retains the comparison value. Files cannot authorize a later invocation.
  const saved = JSON.stringify(trusted);
  return {
    receipt: structuredClone(trusted),
    verify(candidate) {
      assert.deepEqual(
        candidate,
        JSON.parse(saved),
        "Stale or altered receipt",
      );
      files.forEach(pin);
      return true;
    },
  };
}
if (
  process.argv[2] === "init" &&
  process.argv[1] === fileURLToPath(import.meta.url)
) {
  writeFileSync(
    process.argv[3],
    JSON.stringify(
      {
        status: "BLOCKED",
        standard: "EIL-134",
        owner: null,
        version: null,
        symbol: null,
        dependencies: [],
        consumers: [],
        baselines: [],
        reviewer: null,
        limitations: [],
        downstream: [],
      },
      null,
      2,
    ) + "\n",
    { flag: "wx" },
  );
}
