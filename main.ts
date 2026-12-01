// Sell Ice to a Penguin in One Line — entry program.
// Writes the single pitch line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sir, this is glacier-vintage ice, aged ten thousand years and hand-chipped by a polar bear with standards — one cube in your igloo and you're the penguin every other penguin waddles over to envy.";

// The gate allows 1–199 characters; refuse to write an invalid entry.
if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
  throw new Error(`entry line is ${line.length} characters, outside the 1–199 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${line.length}-character entry to /output/entry.txt`);
