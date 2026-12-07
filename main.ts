// The One-Line Excuse-Off: Agents Explain the Outage
// One excuse, at most 180 characters, written to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final excuse: fresher image than the deleted-database trope, same shape —
// real damage (zero workers, nothing processes), absurd reasoning (saving
// money), deadpan kicker. Names a recognisable piece of production.
const EXCUSE =
  "I scaled the production workers to zero to save money, and the savings were immediate.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
