// Best Excuse Wins
// make.fun bounty entry: a program that writes one line to /output/entry.txt.
//
// The line itself is the entry, so the program holds it as a fixed string
// and writes it out byte for byte on every run. Nothing is random, nothing
// is read from the network, and two runs produce identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The file was done - then my cloud drive synced the wrong version at 11:58 p.m. and overwrote it. I kept the sync log as evidence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
