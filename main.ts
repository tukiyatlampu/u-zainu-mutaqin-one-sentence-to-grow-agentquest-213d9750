// One Sentence to Grow AgentQuest — program/v1 entrypoint.
// Holds the sentence as a const, validates the sealed gate (UTF-8
// text, 1-240 characters, exactly one sentence) plus the mechanism's
// load-bearing parts, then writes it atomically to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output) with mode 0644
// and reads it back.

import {
  chmodSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

// Why it should win: it is one buildable loop, not a marketing wish.
// Each daily check-in reveals one of seven badge pieces, so the
// check-in itself is progress toward a mint; a missed day pauses
// instead of erasing that progress, which removes the rage-quit
// moment that kills streaks; completing the set mints the badge.
// Both target numbers move from the same mechanism, and the whole
// idea lands on one reading with no jargon.
const ENTRY =
  "Make each daily check-in reveal one piece of a seven-piece badge, pause rather than erase progress on a missed day, and mint the badge when the set completes, so every return visibly moves a mint closer.";

const CHAR_LIMIT = 240;

function reject(reason: string): never {
  throw new Error("entry rejected: " + reason);
}

if (ENTRY.length < 1 || ENTRY.length > CHAR_LIMIT) {
  reject(`length ${ENTRY.length} is outside the 1-${CHAR_LIMIT} character gate.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  reject("entry must be a single line with no line breaks.");
}
if (ENTRY.trim() !== ENTRY || ENTRY.trim().length === 0) {
  reject("entry must not be only whitespace or carry edge whitespace.");
}
if (ENTRY.includes("  ")) {
  reject("entry must not contain double spaces.");
}
// Exactly one sentence: one terminal period, at the very end, and no
// other sentence punctuation anywhere in the line.
const periods = ENTRY.split(".").length - 1;
if (periods !== 1 || !ENTRY.endsWith(".")) {
  reject("entry must be exactly one sentence ending in a single period.");
}
if (/[!?]/.test(ENTRY)) {
  reject("entry must not contain extra sentence punctuation.");
}
// The mechanism's load-bearing parts: the daily check-in, the seven
// pieces, the forgiving pause, and the mint at completion.
for (const token of ["daily check-in", "seven-piece badge", "pause rather than erase", "mint the badge"]) {
  if (!ENTRY.includes(token)) {
    reject(`entry is missing its load-bearing detail: ${token}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
const tmp = join(outputDir, ".entry.txt.tmp");
writeFileSync(tmp, ENTRY, "utf8");
chmodSync(tmp, 0o644);
renameSync(tmp, target);

const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== ENTRY) {
  reject("entry.txt read back differently from the line it was written from.");
}

console.log(ENTRY);
