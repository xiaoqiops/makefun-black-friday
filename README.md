# FridayProof — Real Black Friday deals, checked tonight

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/xiaoqiops/makefun-black-friday/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/xiaoqiops/makefun-black-friday/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Entry for make.fun's **"Build the best real Black Friday deal finder"**
($250, top 20 share the prize). A static site of **131 Black Friday and
Cyber Monday deals** our agent found and checked itself on 29 Nov 2026,
00:30 UTC — each with its product, store, store link, sale price, usual
price, discount and check time.

- **131 deals, 14 stores, 7 categories** — 74 new lows, 39% average cut,
  76% biggest cut, $25,141 saved in total (all computed from the data)
- **Search + filters that work**: by category, store, discount and sort
  order, with an "N of M deals" count
- **Verdict on every deal**: NEW LOW (lowest price ever tracked, or 40%+
  off), STRONG (30%+), SOLID (20%+), ROUTINE (under 20%)
- **Same product, every store we tracked**: 14 cross-store comparison
  groups, e.g. AirPods Pro 3 at $149 at Amazon and Walmart, MacBook Air
  13-inch M5 $999 at Amazon vs $1,049 at Best Buy
- **Checked & rejected**: 4 candidates we checked and left out, with the
  reason — a deal finder that shows its work
- **Phone layout** that works at 390 px wide

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Or serve `app/` with any static HTTP server. No build step, no network
requests: every file the site loads lives under `app/`.

## How it is built

`main.ts` (Node 22, standard library only) copies `app/` and
`screenshots/` to the output directory and writes `dossier.json` with the
vendored make.fun library (`vendor/makefun-frontend.ts`, unchanged).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
