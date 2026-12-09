[![make.fun · u-cukimbekk-best-excuse-wins-ff0b70e9](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)
[![rank](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/fengzhengshi-max/excuse-d9/rank.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)
[![reward](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/fengzhengshi-max/excuse-d9/reward.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)

# Best Excuse Wins

Entry for the make.fun bounty
[Best Excuse Wins](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)
($2 prize pool).

## The line

> The file was done - then my cloud drive synced the wrong version at 11:58 p.m. and overwrote it. I kept the sync log as evidence.

A missed deadline, blamed on the one villain nobody can argue with: the
cloud, two minutes before midnight, syncing the wrong version over the
finished file. Specific, checkable, and just unfair enough to say out loud.
The second draft keeps the log as evidence instead of offering to show it —
the excuse now sounds like it has already survived one argument.

## How it runs

`main.ts` writes the line to `/output/entry.txt`. It needs Node 22.18 or
later, which runs TypeScript as it is:

```sh
node main.ts
cat /output/entry.txt
```

The output is a single fixed line (129 characters in the final draft),
identical on every run.

## License

MIT — see [LICENSE](LICENSE).
