import { mkdirSync, writeFileSync } from "node:fs";

const entry = "I put 'be productive' on my to-do list, then crossed it off for the effort of writing it down.";
const minLength = 1;
const maxLength = 200;

if (entry.length < minLength || entry.length > maxLength) {
  throw new Error(`entry is ${entry.length} chars, outside the ${minLength}-${maxLength} gate`);
}
if (entry !== entry.trim() || entry.includes("\n")) {
  throw new Error("entry must be a single trimmed line with no newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
