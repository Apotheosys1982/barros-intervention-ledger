import { shade } from "./engine.mjs";
export function run(p) {
  return { frame: p.view, light: shade(p.surface).slice(0, 1) };
}
