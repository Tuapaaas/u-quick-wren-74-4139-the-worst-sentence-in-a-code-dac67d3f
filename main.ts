import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single worst sentence someone could hear in a code review.
const LINE =
  "I reviewed your pull request by rewriting it, so I approved my own code — yours is gone now.";

// Gate: UTF-8 text, 1–280 characters, not only whitespace, a single line.
function checkGate(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`line must be 1-280 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
}

checkGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${LINE.length} chars)`);
