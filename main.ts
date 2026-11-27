// news-image-20261126 — entry program (v1).
//
// Copies the committed entry.png — a one-day news image summing up
// Thursday 26 November 2026 — into the grader's output directory as
// entry.png. The image is drawn once and shipped in this repository;
// this program only copies it, so both runs write byte-identical output.
//
// The image itself (entry.png, 1024x1024, ~95 KB) is a newspaper-style
// front page: a navy header naming the day, "THURSDAY 26 NOVEMBER 2026",
// over a 2x3 grid of six flat-colour story panels — Cairo tanker fire
// (31 killed), U.S. tariffs on 14 economies, the Macy's Parade postponed
// by storm, Kyiv under fire, two tankers hit by mines in the Strait of
// Hormuz, and Guinea-Bissau's elections delayed to 2028. Each panel pairs
// a simple pictogram with a bold headline and one short factual subline,
// so the day reads at a glance and stays legible at ~300 px across.
//
// Output handling: the target directory comes from MAKEFUN_OUTPUT_DIR
// (the local kit run) and falls back to /output (the grader). The program
// clears whatever the directory already holds but never removes the
// directory itself, then copies the image in as entry.png.
import { copyFileSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
copyFileSync(join(repoDir, "entry.png"), join(outDir, "entry.png"));
