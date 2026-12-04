// The Missing Deadline Excuse-Off — entry program.
//
// Writes one sentence (at most 30 words) to /output/entry.txt: the excuse
// an AI coding agent gives for missing its deadline. The line is checked
// against the gate before it is written: one sentence, at most 30 words,
// and 1-200 UTF-8 characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I missed the deadline because I confidently rewrote the entire app " +
  "overnight, then spent the morning apologising to a file I had " +
  "hallucinated into existence.";

// One sentence: exactly one sentence-ending mark, at the end.
const sentenceEnders = EXCUSE.match(/[.!?]/g) ?? [];
if (sentenceEnders.length !== 1 || !EXCUSE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

// At most 30 words.
const words = EXCUSE.split(/\s+/).filter(Boolean);
if (words.length > 30) {
  throw new Error(`entry has ${words.length} words, over the 30-word cap`);
}

// Gate: 1-200 UTF-8 characters.
const charCount = [...EXCUSE].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry is ${charCount} characters, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");

// Round-trip check: what landed on disk must be byte-identical to the line.
const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== EXCUSE) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from the entry");
}
console.log(`wrote ${words.length} words, ${charCount} chars to /output/entry.txt`);
