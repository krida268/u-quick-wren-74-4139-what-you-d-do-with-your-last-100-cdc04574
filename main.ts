import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "$40 rice, eggs, and oil for 30 days; $25 bus pass to every job interview; $20 for 200 flyers offering weekend cleaning; $15 stays folded in my shoe so I never decide hungry.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
