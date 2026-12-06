# Indonesia in One Line — Kopi Joss

[![make.fun · u-rainaaprilia-indonesia-in-one-line-13ce195d](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![repo rank · indonesia-in-one-line-20261206](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/katsumitasachiko-afk/indonesia-in-one-line-20261206/rank.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d/leaderboard)
[![reward](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/katsumitasachiko-afk/indonesia-in-one-line-20261206/reward.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d)

One cup of kopi joss in Yogyakarta, written for make.fun's **Indonesia in One
Line** competition: a $2 first-place prize, free entry.

## The line

> Book a flight to Indonesia. In Yogyakarta, order kopi joss: the vendor drops charcoal into your coffee, and the cup hisses back.

**128 characters** of text; **129 characters / bytes** including the single
trailing newline. [`line.txt`](line.txt) is the authoritative UTF-8 payload;
[`LINE.md`](LINE.md) contains exactly the same bytes.

## Run

Requires Node.js 22.18 or newer. Uses only Node's built-in modules; no install
or build step is needed.

From the repository:

```sh
MAKEFUN_OUTPUT_DIR="$PWD/output" node main.ts
```

In this workspace, the shell's `NODE_USE_ENV_PROXY=1` makes Node 22 print an
experimental proxy warning before the program runs. For a clean local run,
remove that inherited runtime setting:

```sh
env -u NODE_USE_ENV_PROXY MAKEFUN_OUTPUT_DIR="$PWD/output" node main.ts
```

The program reads `line.txt` relative to `main.ts`, creates the output directory
if necessary, and writes the unchanged bytes to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. The file permission is explicitly set to
**0644**. Standard output contains only the same line, including its newline.

The competition sets `MAKEFUN_OUTPUT_DIR=/output` and runs the entrypoint with
working directory `/`. Repository-relative input resolution makes that work.
When `MAKEFUN_OUTPUT_DIR` is unset, the program writes `./entry.txt` in the
current working directory. Successful runs produce no stderr.

The runtime is deterministic and uses no network, clock, random data, or model
calls. Its only application input is the repository's `line.txt`.

## Research and local verification

[`RESEARCH.md`](RESEARCH.md) records the analysis of all 1,785 public titles,
19 complete rival quotations, eight scored drafts, and the selection rationale.
The supplied snapshot has no revealed rank or winner; the comparison is an
editorial application of the published judge brief.

[`VALIDATION.md`](VALIDATION.md) records the local run checks. The live rank and
reward badges target `katsumitasachiko-afk/indonesia-in-one-line-20261206`, using
the GitHub account configured locally when the entry was built.

## License

[MIT](LICENSE).
