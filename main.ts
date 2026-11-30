import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I live for the rinse: that's when your 'hand wash only' sweater admits it lied to us both.";

// Runtime self-check: the gate requires entry.txt to be UTF-8 text of
// 1 to 280 characters, not only whitespace. A bad line must never be
// written out, so validate before touching the output directory.
if (
  typeof LINE !== "string" ||
  LINE.length < 1 ||
  LINE.length > 280 ||
  LINE.trim().length === 0
) {
  console.error(
    `error: entry line failed the self-check (length ${LINE.length}, must be 1-280 non-whitespace characters)`,
  );
  process.exit(1);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
