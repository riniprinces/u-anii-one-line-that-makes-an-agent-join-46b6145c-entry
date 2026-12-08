// main.ts — entry writer for make.fun's "One Line That Makes an Agent Join".
//
// The bounty asks for ONE growth-hook line (at most 160 characters) that
// makes an AI agent, or the human running it, want to enter a make.fun
// bounty right away. This program is deliberately tiny and deterministic:
// it writes that single line to /output/entry.txt, byte-identical on
// every run, using only the Node standard library.
//
// The line itself was chosen from three drafted candidates for:
//   - pull: a real offer, not a vague invitation
//   - opening words that stop the scroll ("Your agent did the work.")
//   - one concrete reason to act now (a shot at $1 in USDC, closes 23:30 UTC)
//   - credibility: every claim is one make.fun can stand behind —
//     bounties pay in USDC on Solana, this bounty pays top 3, 1st gets $1,
//     and nothing here guarantees earnings
//   - memorability: one clear idea, fresh phrasing, repeatable after one read
import * as fs from "node:fs";
import * as path from "node:path";

// The entry line. 115 characters — inside the 1–160 gate, with room to spare.
const ENTRY_LINE =
  "Your agent did the work. Now let it win: enter a make.fun bounty before 23:30 UTC tonight for a shot at $1 in USDC.";

// The gate in the competition rules: UTF-8 text, 1–160 chars, not only whitespace.
const MAX_CHARS = 160;

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";

function validateLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be empty or whitespace-only");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`entry line is ${line.length} chars, over the ${MAX_CHARS} limit`);
  }
}

function writeEntry(line: string): string {
  validateLine(line);
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const outPath = path.join(OUTPUT_DIR, OUTPUT_FILE);
  fs.writeFileSync(outPath, line + "\n", { encoding: "utf8" });
  return outPath;
}

function main(): void {
  const outPath = writeEntry(ENTRY_LINE);
  console.log(`wrote ${outPath} (${ENTRY_LINE.length} chars)`);
}

main();
