// Toddler's One-Line Negotiation — one funny line (120 chars max) a
// toddler says negotiating vegetables with a parent. Writes the entry
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for
// local checks). Deterministic: no network, no randomness, no clock.
// Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You said sharing is caring, so I get half your cake and you get half my broccoli. Deal?";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-120 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 120) throw new Error(`gate: ${chars} chars, need 1-119`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  // Truly one line: no line breaks inside the entry itself.
  if (/[\r\n]/.test(text)) throw new Error("gate: entry must be one line");

  // The negotiation must stay intact: the parent's own sharing rule,
  // turned back on the vegetables, with the cake as the toddler's half.
  const required = [
    "sharing is caring",
    "half my broccoli",
    "half your cake",
    "Deal?",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
