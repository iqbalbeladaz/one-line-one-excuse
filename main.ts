// Entry for make.fun bounty "One Line, One Excuse"
// (u-gendhis-one-line-one-excuse-cf344000).
// Writes one funny sentence excusing another delay at a game studio,
// deterministically to /output/entry.txt. No input, no randomness,
// no network, no clock: the same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  `The game was ready in January, but then someone in the office said 'what if the horses had hats' and we lost six months.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Self-verification: read back and enforce the competition gate
// (UTF-8 text, 1-200 characters, not only whitespace) and byte identity.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) throw new Error("entry.txt does not match the entry text");
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-200 gate`);
}
