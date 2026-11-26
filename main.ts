// One Word From Grandma — entry for make.fun.
// The single word an Indonesian grandma would text about AI:
// "Waduh" — the startled, warm little gasp she sends before
// anything else, when the grandchild shows her a machine that talks.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: exactly one word, nothing else.
const ENTRY = "Waduh";

// The bounty gate: /output/entry.txt must hold UTF-8 text of
// 1 to 30 characters, and must not be only whitespace. This helper
// refuses anything outside that shape before a file is written,
// so a bad entry can never reach the judge.
function checkEntryFitsGate(text: string): void {
  // Spreading the string splits it into code points rather than
  // UTF-16 code units, so a character outside the basic plane
  // still counts as exactly one — the same way the gate counts.
  const length = [...text].length;
  if (length < 1) {
    throw new Error("entry must not be empty");
  }
  if (length > 30) {
    throw new Error(`entry must be at most 30 characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  checkEntryFitsGate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file is the word and nothing else.
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
