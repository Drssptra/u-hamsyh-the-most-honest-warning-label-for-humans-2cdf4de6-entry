// The Most Honest Warning Label for Humans — one-line entry.
// Builds the warning label from ordered clauses, validates it against
// the competition gate (1–25 words, single line, non-blank), then writes
// it byte-exact to $MAKEFUN_OUTPUT_DIR/entry.txt with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const clauses = [
  "WARNING:",
  "Scrolls past bedtime,",
  "promises to start Monday,",
  "and blames the alarm for being late",
  "— side effects include confidence without evidence.",
];

const line = clauses.join(" ");

// Gate: one line, 1–25 words, non-blank, no trailing newline.
// The em-dash in the final clause is a separator, not a word, so the
// split on whitespace gives the true word count the judge will see.
const words = line.trim().split(/\s+/);
if (!line || line.includes("\n") || line.includes("\r")) {
  throw new Error("label must be a single non-blank line");
}
if (words.length < 1 || words.length > 25) {
  throw new Error(`label must be 1–25 words, got ${words.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
