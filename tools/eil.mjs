import fs from "node:fs";
import { retrieve, evaluate } from "../src/retrieve.js";
const read = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const reg = read(new URL("../intelligence/manifest.json", import.meta.url));
const rows = read(new URL("../data/records.json", import.meta.url));
const [op, ...args] = process.argv.slice(2);
const print = (x) => console.log(JSON.stringify(x, null, 2));
const item = reg.items.find((x) => x.id === args[0]);
if (op === "search") {
  const matches = retrieve(reg.items, args.join(" ")).slice(0, 6);
  print(
    matches.map(({ item: x, matched, score }) => ({
      id: x.id,
      problem: x.name,
      score,
      matched,
      origins: x.origins,
      skill: x.skill,
    })),
  );
} else if (op === "show" && item)
  print({
    ...item,
    rules: reg.policies.filter((x) => item.policyIds.includes(x.id)),
    records: rows.filter((x) => item.origins.includes(x.id)),
  });
else if (op === "check" && item && args[1]) {
  const result = evaluate(item, read(args[1]));
  print(result);
  if (!result.passed) process.exitCode = 1;
} else if (op === "index" && Object.hasOwn(reg.indexes, args[0]))
  print(reg.indexes[args[0]]);
else if (op === "list") print(reg.items.map((x) => [x.id, x.name]));
else {
  console.error(
    "node tools/eil.mjs search <problem> | list | show <id> | index project|symptom|problem|skill|policy|intervention | check <id> <observations.json>",
  );
  process.exitCode = 2;
}
