import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Three-Word Production Outage Alert — one line, max 140
// characters: an alert of exactly three words, then a short parenthetical
// reason. The joke is the calm-before-the-twist: the alert sounds like a
// routine "stay calm" notice, and only the parenthetical reveals why calm
// is impossible — the disaster-recovery plan was never backups at all, just
// screenshots of the data, which restore nothing but memories.
const entry: string = "Please remain calm (our backups were just screenshots)";

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be exactly one line (no newline characters).");
  }
  if (line.trim() !== line || line.length === 0) {
    throw new Error("Entry must be non-empty with no leading/trailing whitespace.");
  }
  if (line.length > 140) {
    throw new Error(`Entry is ${line.length} characters; the limit is 140.`);
  }
  if (line.includes("  ")) {
    throw new Error("Entry must not contain double spaces.");
  }
  const open: number = line.indexOf("(");
  if (open === -1 || !line.endsWith(")")) {
    throw new Error('Entry must end with a parenthetical reason "(...)".');
  }
  // Exactly one parenthetical, at the very end, with a single space before it:
  // no nested or extra parentheses hiding in the alert or the reason.
  if (line.indexOf("(", open + 1) !== -1 || line.indexOf(")") !== line.length - 1) {
    throw new Error("Entry must contain exactly one parenthetical, at the end.");
  }
  if (open === 0 || line[open - 1] !== " ") {
    throw new Error('There must be a single space before the parenthetical.');
  }
  const alert: string = line.slice(0, open).trim();
  const reason: string = line.slice(open + 1, -1).trim();
  if (reason.length === 0) {
    throw new Error("The parenthetical reason must be non-empty.");
  }
  const words: string[] = alert.split(/\s+/).filter((w: string) => w.length > 0);
  if (words.length !== 3) {
    throw new Error(`Alert must be exactly three words; got ${words.length}: "${alert}".`);
  }
}

validate(entry);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

console.log(entry);
console.log(`(${entry.length} characters)`);
