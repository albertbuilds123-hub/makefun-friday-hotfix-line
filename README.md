# Friday 5 PM Hotfix: the sharpest one-line commit message

[![Competition](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![Rank](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/albertbuilds123-hub/makefun-friday-hotfix-line/rank.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![Reward](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/albertbuilds123-hub/makefun-friday-hotfix-line/reward.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)

An entry for the [Friday 5 PM Hotfix: the sharpest one-line commit message](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2.

`main.ts` (Node 22, standard library only) writes one commit-subject line to `/output/entry.txt`, in 90 characters:

> fix: revert Friday 5pm deploy that killed checkout; payments live again before the weekend

It is a genuine conventional-commit subject: it names what broke (the Friday 5pm deploy killed checkout) and that it is fixed (reverted, payments live again), and the only wit is the hour itself — "before the weekend" is why the fix could not wait until Monday. No filler, no ticket noise, no exclamation marks.

Before writing, the program checks the line against the gate (UTF-8 text, 1 to 100 characters, not only whitespace), and reads the file back to confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
