// Friday 5 PM Hotfix — make.fun entry.
// Exactly one line: the git commit subject for a Friday 5 PM production
// hotfix, naming what broke and that it is fixed. Writes it to
// /output/entry.txt and reads it back to confirm it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "hotfix: revert Friday 5pm deploy that killed checkout; payments live again before the weekend";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
const back = readFileSync(outFile, "utf8");
if (back !== LINE) throw new Error("read-back mismatch");
if (LINE.length < 1 || LINE.length > 100) {
  throw new Error(`hotfix line is ${LINE.length} chars, gate is 1-100`);
}
console.log(`wrote ${LINE.length} chars to ${outFile}`);
