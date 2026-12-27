// Reviewed, local, synchronous ESM only. Not a sandbox. One fresh process per execution.
import { registerHooks } from "node:module";
import { pathToFileURL } from "node:url";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const { consumer, owner, symbol, input, patch } = JSON.parse(readFileSync(0));
const url = pathToFileURL(owner.path).href;
let loaded = null;
const calls = [];
globalThis.__eilInvoke = (fn, args) => {
  const result = fn(...args);
  calls.push(structuredClone({ args, result }));
  return patch === undefined ? result : patch;
};
registerHooks({
  load(target, ctx, next) {
    if (target !== url) return next(target, ctx);
    const source = readFileSync(owner.path, "utf8");
    loaded = createHash("sha256").update(source).digest("hex");
    if (loaded !== owner.sha256) throw Error("Engine drift");
    const token = "export function " + symbol + "(";
    if (source.split(token).length !== 2)
      throw Error("Expected one instrumentable export");
    return {
      format: "module",
      shortCircuit: true,
      source:
        source.replace(token, "function __eilActual(") +
        "\nexport function " +
        symbol +
        "(...args){return globalThis.__eilInvoke(__eilActual,args)}",
    };
  },
});
const { run } = await import(pathToFileURL(consumer.path).href);
const output = await run(input);
process.stdout.write(JSON.stringify({ calls, loaded, output }));
