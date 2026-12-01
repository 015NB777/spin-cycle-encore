// spin-cycle-encore: one first-person line from a washing machine.
// The program writes the line to /output/entry.txt, the path the
// make.fun program/v1 harness grades. No input, no network, no
// randomness: the same line, byte for byte, on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I spin at 1,200 rpm and the whole house calls it noise. That is me dancing — and in three years, nobody has asked for one encore.\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
