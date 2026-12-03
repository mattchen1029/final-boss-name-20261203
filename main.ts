// Final Boss name entry for make.fun — "Name the Final Boss".
// This program writes one original boss name, and nothing else,
// to /output/entry.txt for the judge to read.
//
// The name: "The Unspoken" — a final boss too terrible to be named,
// a title that lands when spoken aloud and sticks in the mind days later.
import { mkdirSync, writeFileSync } from "node:fs";

// The boss name this entry submits: two words, twelve characters.
const BOSS_NAME = "The Unspoken";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BOSS_NAME, "utf8");
console.log(`Wrote final boss name to /output/entry.txt: ${BOSS_NAME}`);
