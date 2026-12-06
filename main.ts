// Entry for make.fun bounty "One Line, One Excuse"
// (u-gendhis-one-line-one-excuse-cf344000).
// Writes one funny sentence excusing another delay at a game studio,
// deterministically to /output/entry.txt. No input, no randomness,
// no network, no clock: the same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  `The game was ready in January, but then someone in the office said 'what if the horses had hats' and we lost six months.`;

// The winning line was scored at exactly this length (see CANDIDATES.md);
// lock it so a later edit cannot silently change the submitted text.
const EXPECTED_LENGTH = 120;
const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Self-verification: read back and enforce the competition gate
// (UTF-8 text, 1-200 characters, not only whitespace), the one-line
// shape the brief asks for, and byte identity with the scored text.
// Length is counted in Unicode code points, not UTF-16 code units,
// so the check stays correct if the line ever gains an astral glyph.
const back = readFileSync(OUTPUT_PATH, "utf8");
const length = [...ENTRY].length;
if (back !== ENTRY) throw new Error("entry.txt does not match the entry text");
if (length !== EXPECTED_LENGTH) {
  throw new Error(`entry length ${length} is not the scored ${EXPECTED_LENGTH}`);
}
if (length < 1 || length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${length} is outside the 1-200 gate`);
}
if (/[\r\n]/.test(ENTRY) || ENTRY !== ENTRY.trim()) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
