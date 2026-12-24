import { ledgerProvider } from "./provider.mjs";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
const { KnowledgeProviderInterface } = await import(
  pathToFileURL(process.argv[2])
);
const reg = JSON.parse(readFileSync("intelligence/manifest.json"));
const engine = new KnowledgeProviderInterface().register(ledgerProvider(reg));
const query = (key) =>
  engine.query(
    { provider: "eil", capability: "diagnostic", key },
    { offline: true },
  );
for (const item of reg.items) {
  const result = await query(item.id);
  assert.equal(result.status, "ok");
  assert.deepEqual(result.value, item);
  assert.equal(result.trace.offline, true);
}
assert.equal((await query("unregistered")).status, "denied");
console.log(reg.items.length, "offline keys matched, unknown key denied");
