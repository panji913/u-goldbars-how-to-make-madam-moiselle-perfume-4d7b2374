// How to Make Madam Moiselle Perfume
// A short DIY "inspired by" recipe for a bright floral-chypre eau de parfum.
// Prints the full recipe (ingredients, proportions, steps, safety notes) to
// stdout and also writes the identical text to entry.txt in
// MAKEFUN_OUTPUT_DIR (default /output), so the judged work is on disk.
// No network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BATCH_ML = 30;
const CONCENTRATE_ML = 6;
const ALCOHOL_ML = 24;

// One "drop" here is ~0.05 mL, the usual drop from a standard pipette.
// 120 drops of concentrate + 24 mL perfumer's alcohol = a 30 mL EDP at 20%.
const NOTES = {
  top: [
    { oil: "Sweet orange essential oil", drops: 14 },
    { oil: "Mandarin essential oil", drops: 10 },
    { oil: "Bergamot essential oil, bergaptene-free (FCF)", drops: 8 },
    { oil: "Orange blossom absolute", drops: 4 },
  ],
  heart: [
    { oil: "Turkish rose absolute", drops: 12 },
    { oil: "Jasmine absolute", drops: 10 },
    { oil: "Ylang ylang essential oil", drops: 14 },
    { oil: "Mimosa absolute", drops: 12 },
  ],
  base: [
    { oil: "Patchouli essential oil", drops: 10 },
    { oil: "Vetiver essential oil", drops: 6 },
    { oil: "Tonka bean absolute", drops: 6 },
    { oil: "Vanilla absolute", drops: 6 },
    { oil: "Opoponax resinoid", drops: 4 },
    { oil: "White musk accord (10% in DPG)", drops: 4 },
  ],
};

const STEPS = [
  "1. Weigh or count the base notes into a clean 30 mL amber glass bottle. Stir gently: patchouli, vetiver, tonka, vanilla, opoponax, then the white musk accord.",
  "2. Add the heart notes (rose, jasmine, ylang ylang, mimosa) and stir again. Let this concentrate rest, capped, for 48 hours so the florals settle into the base.",
  "3. Add the top notes (sweet orange, mandarin, bergamot FCF, orange blossom) last, so the bright citrus does not flatten while the blend rests.",
  "4. Pour in 24 mL of perfumer's alcohol (190 proof / 96% ethanol). Cap and shake for 30 seconds.",
  "5. Macerate in a cool, dark place for 4 to 6 weeks. Shake gently once a day for the first week, then once a week.",
  "6. Chill the bottle in the fridge overnight, then filter through an unbleached coffee filter into a second clean amber bottle to remove any wax or haze.",
  "7. Rest one more week, then decant into your final spray bottle. Label it with the name and the date it was bottled.",
];

const SAFETY = [
  "Use bergamot FCF (bergaptene-free) only. Ordinary bergamot oil is phototoxic and can burn skin in sunlight.",
  "Never put undiluted essential oils or absolutes on skin. This recipe is diluted to 20% in alcohol; patch-test the finished perfume on your inner arm and wait 24 hours before wearing it.",
  "Keep every restricted material inside its IFRA Category 4 limit for fine fragrance (ylang ylang, rose and jasmine absolutes are the ones to watch here).",
  "Perfumer's alcohol is flammable: no open flame, and keep the bottle away from children and pets.",
  "Stop using it if you get redness, itching or a rash, and do not ingest it or spray it near your eyes.",
];

function section(title, rows) {
  const lines = [`${title}`];
  for (const row of rows) lines.push(`  - ${row.oil}: ${row.drops} drops`);
  return lines;
}

function totalDrops() {
  let total = 0;
  for (const family of Object.values(NOTES)) {
    for (const row of family) total += row.drops;
  }
  return total;
}

function printRecipe() {
  const out = [];
  out.push("MADAM MOISELLE PERFUME — DIY RECIPE (inspired by, 30 mL EDP, 20%)");
  out.push("");
  out.push(`Batch: ${BATCH_ML} mL total = ${CONCENTRATE_ML} mL fragrance concentrate (${totalDrops()} drops) + ${ALCOHOL_ML} mL perfumer's alcohol.`);
  out.push("");
  out.push(...section("TOP (36 drops, 30% of concentrate) — bright citrus opening:", NOTES.top));
  out.push("");
  out.push(...section("HEART (48 drops, 40%) — the floral core:", NOTES.heart));
  out.push("");
  out.push(...section("BASE (36 drops, 30%) — the warm, musky dry-down:", NOTES.base));
  out.push("");
  out.push("STEPS (maceration method):");
  for (const step of STEPS) out.push(`  ${step}`);
  out.push("");
  out.push("SAFETY NOTES:");
  for (const note of SAFETY) out.push(`  - ${note}`);
  out.push("");
  out.push("WHAT IT SHOULD SMELL LIKE: sparkling orange and mandarin up top, a lush");
  out.push("Turkish rose and jasmine heart softened by ylang ylang and mimosa, drying");
  out.push("down to earthy patchouli, creamy vanilla and tonka, and a clean white musk.");
  out.push("");
  out.push("STORAGE: keep the finished bottle away from heat and direct sunlight, and");
  out.push("use it within 12 months — the citrus top notes are the first to fade.");
  const text = out.join("\n");
  console.log(text);
  // Write the exact stdout bytes to entry.txt for judging.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text + "\n");
}

printRecipe();
process.exit(0);
