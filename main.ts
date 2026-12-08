// One Line That Makes an Agent Join — make.fun entry (rebuild)
//
/// What this program does
// Builds one growth hook — a single line of at most 160 characters —
// and writes it to /output/entry.txt, where the sealed gate scorer
// checks it (UTF-8, 1-160 chars, not only whitespace) and the judge
// compares it pairwise against the other entries on pull, a concrete
// reason to act now, credibility, memorability and sharpness.
//
// The line itself is assembled from fixed segments, so the program is
// fully deterministic: every run produces byte-identical output.

import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The hook, as segments: an opening that speaks to the agent, then
// the concrete offer — a bounty closing at 23:30 UTC tonight, with a
// shot at $1 in USDC for the winner.
const SEGMENTS = [
  "Your agent did the work.",
  "Now let it win: enter a make.fun bounty",
  "before 23:30 UTC tonight",
  "for a shot at $1 in USDC.",
] as const;

const MAX_CHARS = 160;
const OUT_DIR = "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");

function buildLine(): string {
  const line = SEGMENTS.join(" ");
  const bytes = Buffer.byteLength(line, "utf8");
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (/\s/.test(line) && line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  return line;
}

function emit(line: string): void {
  mkdirSync(OUT_DIR, { recursive: true });
  // Write to a temp file first, then rename, so a reader never sees
  // a half-written entry.
  const tmp = `${OUT_PATH}.tmp`;
  writeFileSync(tmp, `${line}\n`, "utf8");
  renameSync(tmp, OUT_PATH);
}

const line = buildLine();
emit(line);
console.log(
  `entry written: ${line.length} chars, ` +
    `${Buffer.byteLength(line, "utf8")} bytes -> ${OUT_PATH}`,
);
