// Snooze Button Roast
// One line roasting an alarm clock that rings at 6 AM on a Saturday.
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "6 AM on a Saturday. My alarm just rang like it owns the place — it doesn't, and neither does my will to live before noon.";

if (line.length > 200) {
  throw new Error(`entry is ${line.length} chars, over the 200 limit`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
