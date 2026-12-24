import { scope, verify, read } from "../tools/coverage.mjs";
import { records, safe } from "./validate.mjs";
import assert from "node:assert/strict";
const receipt = read("verification/surfaces.json");
safe([receipt, scope]);
for (const s of scope.surfaces)
  assert(records.some((r) => r.id === s.record && r.project === s.product));
console.log(
  verify(receipt, scope, Date.parse(receipt.at)),
  "archived observations checked for consistency only",
);
assert(
  records.some(
    (r) =>
      r.id === scope.directive && r.standard === "Public workspace suspension",
  ),
);
