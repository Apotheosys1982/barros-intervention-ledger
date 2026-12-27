import { shade } from "./engine.mjs";
export function run(p) {
  shade(p.surface);
  const { albedo, flux, bounce } = p.surface;
  return { frame: p.view, light: albedo.map((v) => v * flux + v * bounce) };
}
