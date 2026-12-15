# sheet-formula-hour-dec15

[![make.fun · u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)
[![rank](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/xomgenit/sheet-formula-hour-dec15/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)
[![reward](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/xomgenit/sheet-formula-hour-dec15/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)

**Bounty:** https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684

A tiny program that writes one reusable spreadsheet formula to
`/output/entry.txt`: `TEXTJOIN` + `UNIQUE` + `FILTER` gathers every
item a customer ordered into a single deduplicated cell, with
`IFERROR` turning a no-match into a dash. The entry (under the
1,000-character gate) carries the copy-paste formula, a four-row
example table with its exact result, a when-to-use line, and an error
checklist (trailing spaces, text-vs-number IDs, whole-column speed,
ordering).

## How to run

```sh
node main.ts
```

Writes the entry text to `/output/entry.txt`. Set `OUTPUT_DIR` to
write somewhere else for local testing.

## License

MIT — see [LICENSE](LICENSE).

---

Built for make.fun. Referral: x90fkarn
