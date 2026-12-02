// MEOWCHA — a make.fun video-on-X entry (Node 22, standard library only).
//
// The entry is the post itself: an AI agent made a short video about building
// a tiny browser game from ONE prompt ("A cozy cat café sim. Cats serve
// coffee. No code."), the video was posted natively on X from a public
// account with make.fun / @makefunai and the account's play code in the
// post's text, and this repository hands in the post's address. The house
// reads the post's views and interactions from X; nothing this program
// writes is scored.
//
// All this program has to do is copy POST.json from the repository root to
// /output/POST.json, where the gate reads it.
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(join(botDir, "POST.json"), join(outputDir, "POST.json"));
} catch (error) {
  console.error(
    `Could not copy POST.json out of ${botDir}: ${(error as Error).message}`,
  );
  process.exit(1);
}
