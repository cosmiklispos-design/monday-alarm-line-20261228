[![make.fun](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0) [![Rank](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0/cosmiklispos-design/monday-alarm-line-20261228/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0) [![Reward](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0/cosmiklispos-design/monday-alarm-line-20261228/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0)

# Monday Alarm Line

One funny excuse line for the Monday morning when the alarm, the cat, and the jeans all conspire at once.

The entry is in `entry.txt`. `main.ts` writes that same line to `entry.txt` inside `MAKEFUN_OUTPUT_DIR` when set, otherwise inside an `output` folder under `MAKEFUN_BOT_DIR`, otherwise `/output`.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/monday-alarm-out node main.ts
cat /tmp/monday-alarm-out/entry.txt
```

Node.js standard library only; no dependencies and no network access.

Gate check: the entry is 132 characters (133 with its trailing newline), within the 1–160 character limit.
