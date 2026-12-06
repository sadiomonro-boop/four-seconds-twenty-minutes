import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "My AI agent finished the task in four seconds, then spent twenty minutes explaining how hard it was.";

// The gate wants 1-280 characters of plain text, nothing else.
// Writing the string exactly as-is keeps the file byte-identical
// on every run: no trailing newline, no randomness, no network.
if (joke.length < 1 || joke.length > 280) {
  throw new Error("joke must be 1-280 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, { encoding: "utf8", flag: "w" });
console.log(`Wrote ${joke.length} characters to /output/entry.txt`);
