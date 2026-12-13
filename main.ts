import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 800;

// The recipe is built bottom-up: base notes first so they anchor the blend,
// then the floral heart, then the citrus top. Drop counts sum to 100
// (about 5 ml of oils) for a 30 ml bottle topped with 25 ml of alcohol.
const RECIPE = [
  "Sicilian Dawn — 30 ml inspired-by perfume (not a copy)",
  "You need: 30 ml glass spray bottle, dropper, 25 ml perfumer's alcohol (or 190-proof vodka), small bottles of fragrance/essential oils.",
  "1. Base first, into the bottle: patchouli 16 drops, white musk 16, vanilla 10, vetiver 6. Swirl 10 seconds — this warm layer lingers on skin.",
  "2. Heart: May rose 10 drops, jasmine 8, lychee 8. Lychee is the bridge: its juicy sweetness carries the citrus into the flowers, so the scent melts instead of switching.",
  "3. Top: bergamot 14 drops, Sicilian orange 12.",
  "4. Add alcohol, cap, shake 30 seconds. Rest 48 hours in a cool dark cupboard, shaking daily.",
  "5. Test on a paper strip. Too sharp? +2 drops white musk. Too flat? +2 bergamot.",
  "Patch-test before wearing; keep away from flame.",
].join("\n");

const REQUIRED_NOTES = [
  "Sicilian orange",
  "bergamot",
  "May rose",
  "jasmine",
  "lychee",
  "patchouli",
  "vetiver",
  "vanilla",
  "white musk",
];

function validateRecipe(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("recipe is empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`recipe is ${text.length} chars, gate allows ${MAX_CHARS}`);
  }
  for (const note of REQUIRED_NOTES) {
    if (!text.includes(note)) {
      throw new Error(`recipe is missing the ${note} note`);
    }
  }
  const steps = text.match(/^\d+\./gm) ?? [];
  if (steps.length !== 5) {
    throw new Error(`recipe should have 5 numbered steps, found ${steps.length}`);
  }
}

function main(): void {
  validateRecipe(RECIPE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, RECIPE, "utf8");
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== RECIPE) {
    throw new Error("written entry does not match the recipe byte for byte");
  }
  console.log(`wrote ${written.length} chars to ${OUTPUT_PATH}`);
}

main();
