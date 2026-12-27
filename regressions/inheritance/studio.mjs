import { shade } from "./engine.mjs";
export function run(p) {
  return [p.view, ...shade(p.surface).reverse()];
}
