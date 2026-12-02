import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, under 160 characters: the funniest excuse for being late to work.
const EXCUSE =
  "My smart lock asked for my password this morning, and after eight years of living together I realised I never actually knew it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
