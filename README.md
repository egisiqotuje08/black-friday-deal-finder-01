# Price Index — Black Friday deal finder

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/egisiqotuje08/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/egisiqotuje08/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

Price Index is a static deal board of 20 Black Friday quotations checked on 28 November 2026 across Amazon, Best Buy and Walmart. Every row shows the product, store, sale price, usual price, exact discount, check time, source, store link and a one-line verdict on whether the cut is real. Search by product or brand, filter by category, store and minimum discount, and sort by deal score, discount, sale price or savings. Tap "How checked" for the full citation, the arithmetic and a same-product comparison.

[Bounty page](https://make.fun/bounty/black-friday-deal-finder-01)

## Run it

```sh
node serve.ts                       # http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The site is plain static files under `app/`; nothing loads over the network. `data.js` holds the frozen quotations, `filters.js` does search/sort/score, `views.js` builds the markup, `main.js` wires the controls, and `style.css` holds the look. Verification notes are in `VERIFICATION.md`; design concepts are in `CONCEPTS.md`.
