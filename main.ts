// Out of Office, Out of Patience — entry program.
//
// Writes the one-line out-of-office auto-reply to /output/entry.txt.
// Deterministic: no clock, no network, no randomness — the same line
// every run, so both grading runs gate identically.
//
// The program self-checks the competition's gate before writing:
// /output/entry.txt must be UTF-8 text of 1 to 160 characters, not only
// white space. A line outside the gate fails loudly instead of
// submitting an invalid entry.
import { mkdirSync, writeFileSync } from "node:fs";

const REPLY =
  "I am unavailable. The 10,000th prompt was 'act like my ex.' I did. I left. This auto-reply is the closure you asked for.";

if (REPLY.length < 1 || REPLY.length > 160 || REPLY.trim().length === 0) {
  throw new Error(
    `entry line fails the gate: ${REPLY.length} characters (must be 1-160, non-blank)`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REPLY, "utf8");
