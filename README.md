[![make.fun](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![make.fun rank](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/Guntursap/makefun-outage-alert-3words/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![make.fun reward](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/Guntursap/makefun-outage-alert-3words/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)

# The Funniest Three-Word Production Outage Alert

Entry for the make.fun bounty "The Funniest Three-Word Production Outage Alert" — one line, at most 140 characters: an alert of exactly three words plus a short parenthetical reason.

> Please remain calm (our backups were just screenshots)

54 characters, one line, three-word alert.

## Run

```sh
node main.ts
```

`main.ts` (Node 22+, erasable TypeScript, no dependencies) validates the entry — exactly one line, at most 140 characters, exactly three words before the parenthesis, and a single non-empty parenthetical reason at the end — then writes it to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (default `/output`).
