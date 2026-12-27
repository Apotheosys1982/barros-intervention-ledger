import { shade } from "./engine.mjs";
export function run(p) {
  return { frame: "gallery", light: shade(p.surface) };
}
