import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Mugday: fill your chipped mug twice on Monday—first for caffeine, second just to hold with both hands until it stops feeling like Monday.";

const chars = [...entry].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry length ${chars} outside gate 1-140`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

const bytes = Buffer.from(entry, "utf8");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bytes);
process.stdout.write(bytes);
