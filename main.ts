// Scene-Locked: The Milo Animation Formula — one-line entry for make.fun.
// Writes the formula to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Entry: 570 characters, within the 1000-character cap in RULES.txt.
// Verified locally: entry.txt content matches the approved draft exactly.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "LOCK: Milo = orange tabby, green eyes, red scarf, same seed + ref image every scene; lantern = warm amber glow, rain = same LUT. WORKFLOW: 1) one-paragraph story beat per scene 2) prompt = [LOCK] + scene action + camera + sound 3) generate 3 takes, keep best 4) upscale + grade to LUT. TOOLS: Midjourney/Kling for video, ElevenLabs rain + purr SFX, CapCut grade. SCENES: rainy street (Milo finds lantern) -> alley chase -> lantern lights, glow spreads, rain softens -> final wide: Milo + lantern, city warm. CARRY: seed, ref image, LUT and SFX pack reused every episode.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
