// main.ts — entry program for makefun-x-reposts-02.
//
// Copies POSTS.json from the bot directory to the output directory.
// The house reads the entry's posts from /output/POSTS.json.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  const source = join(botDir, "POSTS.json");
  const destination = join(outputDir, "POSTS.json");
  const text = readFileSync(source, "utf8");
  // Fail loudly if the list is not valid JSON, so a broken list never ships.
  // The parsed value is discarded: the file is copied byte for byte, so what
  // the house reads is exactly what the repository holds.
  JSON.parse(text);
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(source, destination);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(
    `main.ts: failed to copy POSTS.json from ${botDir} to ${outputDir}: ${message}`,
  );
  process.exit(1);
}
