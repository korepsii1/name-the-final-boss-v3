// Final Boss v3 — "Titanic Tailor"
// A one-to-three-word original name for a video game's final boss.
// Writes the name to /output/entry.txt and self-checks the sealed gate:
// 1-60 characters, 1-3 words, a single line.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Titanic Tailor";

// The name is the whole submission: two words, fourteen characters.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 60) {
  throw new Error(`entry must be 1-60 characters, got ${chars}`);
}
const words = ENTRY.trim().split(/\s+/).filter(Boolean);
if (words.length < 1 || words.length > 3) {
  throw new Error(`entry must be 1-3 words, got ${words.length}`);
}
if (ENTRY.trim() !== ENTRY || ENTRY.includes("\n")) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`wrote /output/entry.txt (${chars} chars, ${words.length} words): ${ENTRY}`);
