import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Stand barefoot on a black-sand beach at dawn as the volcano behind you wakes in smoke and the fishermen's boats slide home \u2014 that is Indonesia, and one morning there rewires you.";

// Gate: 1-280 chars, single line, not only whitespace.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry length ${LINE.length} out of range 1-280`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, LINE, "utf8");
chmodSync(entryPath, 0o644);

// Write-back check: bytes on disk must equal the line exactly.
const written = readFileSync(entryPath, "utf8");
if (written !== LINE) {
  throw new Error("write-back check failed: entry.txt does not match the line");
}

