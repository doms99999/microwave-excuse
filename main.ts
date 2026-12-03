import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The Microwave's Best Excuse — the heating gave up long ago,
// but the turntable and the magnetron reached an understanding.
const line =
  "My magnetron quit months ago, but the turntable and I agreed to keep spinning your cold food until somebody noticed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
