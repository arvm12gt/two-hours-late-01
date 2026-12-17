import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, Ms. Alvarez—dreamed I quit, woke two hours late, and found I'd sleep-texted you the resignation, plus a drooling bed selfie.";

// Self-check against the competition gate before writing: under 25 words,
// and the file (line plus newline) within 1-180 UTF-8 characters.
const words = line.split(/\s+/).length;
if (words >= 25 || line.length + 1 > 180) {
  throw new Error(`entry out of gate: ${words} words, ${line.length + 1} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
