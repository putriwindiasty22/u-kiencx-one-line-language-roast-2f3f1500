// One-Line Language Roast — make.fun bounty
// u-kiencx-one-line-language-roast-2f3f1500
//
// Writes a single one-line roast of a programming language to
// /output/entry.txt. The gate requires 1-160 UTF-8 characters,
// not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// JavaScript's type coercion: [] + {} and {} + [] evaluate to different
// values, and the language rules both answers correct — it can't even
// agree with itself, so it sides with both.
const roast =
  "JavaScript lets `[] + {}` and `{} + []` disagree, then rules both of them correct.";

if (roast.length < 1 || roast.length > 160) {
  throw new Error(`Roast must be 1-160 characters, got ${roast.length}`);
}
if (!roast.trim() || roast.trim() !== roast) {
  throw new Error("Roast must not be only whitespace or have stray padding");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, roast, "utf8");
console.log(`Wrote ${roast.length} characters to ${OUTPUT_PATH}`);
