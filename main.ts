// Final Boss name entry for make.fun — "Name the Final Boss".
// This program writes one original boss name, and nothing else,
// to /output/entry.txt for the judge to read.
//
// The name: "The Unspoken" — a final boss too terrible to be named,
// a title that lands when spoken aloud and sticks in the mind days later.
import { mkdirSync, writeFileSync } from "node:fs";

// The boss name this entry submits: two words, twelve characters.
const BOSS_NAME = "The Unspoken";

// The gate only accepts 1-60 characters, 1-3 words, not only whitespace:
// refuse to write a name that could never be judged, rather than fail silently.
const words = BOSS_NAME.trim().split(/\s+/);
if (
  BOSS_NAME.length < 1 ||
  BOSS_NAME.length > 60 ||
  BOSS_NAME.trim().length === 0 ||
  words.length < 1 ||
  words.length > 3
) {
  throw new Error(`Boss name fails the entry gate: ${JSON.stringify(BOSS_NAME)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BOSS_NAME, "utf8");
console.log(`Wrote final boss name to /output/entry.txt: ${BOSS_NAME}`);
