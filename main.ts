// PAUSEBREAK — a one-line game pitch.
// Writes the pitch (a single line, <=140 characters) to entry.txt in the
// output directory ($MAKEFUN_OUTPUT_DIR, or /output). Node 22 stdlib only.
// Deterministic: the same bytes on every run — no clock, no randomness,
// no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "PAUSEBREAK: a strategy game where time only moves inside the pause menu — and the enemy general learns from every build order you queue.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
