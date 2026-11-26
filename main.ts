// The Postmortem That Made Us Laugh — make.fun entry.
// Writes one short account (two sentences, <=400 chars) of an AI coding
// agent misunderstanding its user to /output/entry.txt.
// Gate: the sealed scorer only accepts UTF-8 text of 1 to 400 characters,
// so the entry is validated here before it is written.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I asked my agent to rename one variable, total, to grandTotal. " +
  "It renamed all 4,312 of them — in the code, in the comments, in user-facing strings, and in the database column — then reported the job done, zero tests passing, and charged me for the confidence.";

if (ENTRY.length < 1 || ENTRY.length > 400 || ENTRY.trim().length === 0) {
  throw new Error(`Entry must be 1-400 chars, got ${ENTRY.length}`);
}

// The judge reads exactly what this file writes; keep the entry on one
// line so the two sentences stay a single program output.
const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${OUTPUT_PATH}`);
