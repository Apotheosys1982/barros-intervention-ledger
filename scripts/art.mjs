import { writeFileSync as write } from "node:fs";
import { Resvg } from "@resvg/resvg-js";
import { wire } from "../src/terrain.js";
const mark =
  '<path fill="#8ef2c8" d="M2 21 24 6H62L40 21ZM2 33 17 23H41L48 18H62L40 33ZM2 45 17 35H41L48 30H62L40 45Z"/>';
const png = (svg, w) =>
  new Resvg(svg, { fitTo: { mode: "width", value: w } }).render().asPng();
const icon =
  '<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="15" fill="#0b1010"/><g transform="translate(8 14)">' +
  mark +
  "</g></svg>";
write("public/icon.svg", icon);
for (let w of [32, 180, 192, 512])
  write("public/icon-" + w + ".png", png(icon, w));
const mesh = wire();
write("public/terrain.png", png(mesh, 1820));
const art =
  '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#0b1010"/><g transform="translate(56 52)">' +
  mark +
  '</g><g fill="#f4f5f2" font-family="Arial"><text x="133" y="91" font-size="38" font-weight="700">BARROS</text><g font-family="Georgia" font-weight="bold" font-size="72"><text x="58" y="243">Engineering</text><text x="58" y="333">Intervention</text><text x="58" y="425" font-style="italic" fill="#8ef2c8">Ledger</text></g><text x="62" y="553" font-size="27">John P. Barros III</text></g>' +
  mesh.replace("<svg ", '<svg x="560" y="104" width="596" height="410" ') +
  "</svg>";
write("public/share.png", png(art, 1200));
