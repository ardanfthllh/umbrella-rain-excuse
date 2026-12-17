// Guard: resignation stays one line inside the 280-character gate.
// The umbrella is not lost. It has resigned, and it has paperwork.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const resignation =
  "I didn't vanish from the rain, I quit you: you only call when you're wet, shake me like a maraca, then lock me damp in a closet — my ribs have filed for divorce.";

function checkTheExcuse(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("an umbrella with nothing to say helps nobody");
  }
  if (trimmed.length > 280) {
    throw new Error(`excuse runs ${trimmed.length} characters, over the 280 limit`);
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("one line only; the ribs insist");
  }
  return trimmed;
}

function deliverTheNews(): void {
  const outputDir = "/output";
  mkdirSync(outputDir, { recursive: true });
  const entry = checkTheExcuse(resignation);
  writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
}

deliverTheNews();
