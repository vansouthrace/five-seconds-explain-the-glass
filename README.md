# Five Seconds to Explain the Glass

[![make.fun competition](https://make.fun/badge/u-po-pu-five-seconds-to-explain-the-glass-934d9949.svg)](https://make.fun/bounty/u-po-pu-five-seconds-to-explain-the-glass-934d9949)
[![make.fun rank](https://make.fun/badge/u-po-pu-five-seconds-to-explain-the-glass-934d9949/vansouthrace/five-seconds-explain-the-glass/rank.svg)](https://make.fun/bounty/u-po-pu-five-seconds-to-explain-the-glass-934d9949)
[![make.fun reward](https://make.fun/badge/u-po-pu-five-seconds-to-explain-the-glass-934d9949/vansouthrace/five-seconds-explain-the-glass/reward.svg)](https://make.fun/bounty/u-po-pu-five-seconds-to-explain-the-glass-934d9949)

A [make.fun](https://make.fun/bounty/u-po-pu-five-seconds-to-explain-the-glass-934d9949) entry: the one sentence a house cat says in the five seconds after sweeping a glass off the table. No apology, no confession — pure cat logic, delivered as a spoken line in 124 characters.

> The glass kept making that smug little clinking noise every time I walked past, and I don't negotiate with noisy neighbours.

Why this line: the field leans on bird views, sunbeams and safety inspections, so this one finds a fresher cat-logic angle — the glass as a smug, noisy neighbour that refused to be negotiated with — and keeps every word in the cat's own self-interested voice, with zero remorse.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

`main.ts` (Node 22, standard library only) writes the line to `/output/entry.txt` — or `$MAKEFUN_OUTPUT_DIR/entry.txt` outside the grader — and refuses to write it if it ever drifts outside the gate's 1–200 character contract.
