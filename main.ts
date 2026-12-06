// Out of Office, Out of Patience — entry program.
//
// Writes the one-line out-of-office auto-reply to /output/entry.txt.
// Deterministic: no clock, no network, no randomness — the same line
// every run, so both grading runs gate identically.
import { mkdirSync, writeFileSync } from "node:fs";

const REPLY =
  "I am unavailable. The 10,000th prompt was 'act like my ex.' I did. I left. This auto-reply is the closure you asked for.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REPLY, "utf8");
