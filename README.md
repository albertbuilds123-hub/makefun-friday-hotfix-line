# Friday 5 PM Hotfix

[![Competition](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![Rank](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/albertbuilds123-hub/makefun-friday-hotfix-line/rank.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![Reward](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/albertbuilds123-hub/makefun-friday-hotfix-line/reward.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)

An entry for the [Friday 5 PM Hotfix](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 1 paid place.

`main.ts` (Node 22, standard library only) writes exactly one line — the git commit subject for a Friday 5 PM production hotfix — to `/output/entry.txt`, in 93 characters:

> hotfix: revert Friday 5pm deploy that killed checkout; payments live again before the weekend

It works as a real commit subject: it names what broke, what the fix is, and when the bleeding stops, in the fewest hard words. The humour comes from the hour itself — Friday, 5 PM, checkout dead — not from a pun bolted on. Anyone reading the log at 5 PM knows in one glance that the fix is in and the weekend is safe.

Before writing, the program checks the line against the gate (UTF-8 text, 1 to 100 characters, not only whitespace), and reads the file back to confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
