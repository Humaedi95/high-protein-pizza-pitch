// SPDX-License-Identifier: MIT
// Pitch generator for the 1 kg high-protein pizza (make.fun bounty).
// Writes one short, judge-ready pitch to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH = [
  "One kilo of pizza, 120 grams of protein — and it still tastes like pizza night.",
  "The base is 250 g Greek yoghurt folded into 250 g self-raising flour, rolled thin and baked in a home oven.",
  "On top: 150 g passata, 200 g shredded chicken breast, 150 g light mozzarella, spinach and mushrooms.",
  "That is how a whole kilo lands over 120 g of protein — yoghurt dough, chicken and cheese all pull their weight, no powder, no weird substitutes.",
  "Golden chewy crust, bubbling cheese, juicy chicken: comfort food that happens to be a gym meal. One tray, shop-bought ingredients, 25 minutes. Bake it tonight.",
].join(" ");

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(outPath.slice(0, outPath.lastIndexOf("/")), { recursive: true });
writeFileSync(outPath, PITCH, "utf8");
console.log(`Wrote ${PITCH.length} characters to ${outPath}`);
