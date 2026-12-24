import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { records, validate } from "./validate.mjs";
for (let name of ["records", "catalog", "record.schema", "baseline"])
  fs.copyFileSync("data/" + name + ".json", "dist/" + name + ".json");
let commit = "local";
try {
  commit = execFileSync("git", ["rev-parse", "HEAD"], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }).trim();
} catch {}
let manifest = {
  version: JSON.parse(fs.readFileSync("package.json")).version,
  commit,
  ...validate(records),
  files: {},
};
for (let path of fs.readdirSync("dist", { recursive: true }).sort())
  if (fs.statSync("dist/" + path).isFile() && path !== "version.json")
    manifest.files[path] = createHash("sha256")
      .update(fs.readFileSync("dist/" + path))
      .digest("hex");
fs.writeFileSync("dist/version.json", JSON.stringify(manifest, null, 2) + "\n");
