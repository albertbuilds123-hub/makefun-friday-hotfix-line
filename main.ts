// Entry for make.fun's "Friday 5 PM Hotfix: the sharpest one-line commit message"
// (u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1),
// Node 22, standard library only.
//
// The task: one line, 1 to 100 characters, a real git commit subject for a
// Friday 5 PM production hotfix. The judge weighs, in order: it must read
// as a genuine commit message for that hotfix; sharpness — the fewest hard
// words so a tired engineer glancing at the log knows what broke and that
// it is fixed; plausibility in a real shared history; wit drawn from the
// hour itself rather than a bolted-on pun; restraint — no filler, no ticket
// noise, no explaining, no exclamation marks doing the work of precision.
//
// The line below is a plain conventional-commit subject: it names exactly
// what broke (the Friday 5pm deploy killed checkout) and that it is fixed
// (reverted; payments live again), and the only wit is the hour itself —
// "before the weekend" is the reason the fix could not wait until Monday.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 100 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = "fix: revert Friday 5pm deploy that killed checkout; payments live again before the weekend";

const MAX_CHARS = 100;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
