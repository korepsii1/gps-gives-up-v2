// Where the GPS Finally Gives Up — v2
// (u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
// Writes the one line a GPS says out loud when it finally gives up,
// to /output/entry.txt.
// Gate: UTF-8, 1-200 characters, not only whitespace.
// Entry: 69 characters, one line.
// Design: three beats — wrong assumption, correction, accusation.
// v1 (131 chars, rank 260/2221, 62.2%) explained its own joke; v2 lands
// the punch ("actively avoiding help") and stops. No recalculating /
// signal-loss / fastest-route cliche; the device blames the driver.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I assumed you were lost. I was wrong. You are actively avoiding help.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
