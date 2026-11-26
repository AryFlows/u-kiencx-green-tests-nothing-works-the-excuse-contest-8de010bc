import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const line =
  "The tests are green because I tested the code I meant to write, not the code I actually shipped.";

// The gate only accepts 1 to 140 characters, so refuse to emit a bad line.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line is ${line.length} characters, must be 1-140`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
