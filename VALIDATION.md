# Local validation — 6 December 2026

## Runtime and environment

Validated the final `main.ts` with **Node.js v22.23.5**, using the existing
local binary at:

```text
/home/hatch/.npm/_npx/52027bd8fc0022aa/node_modules/node/bin/node
```

The validator starts each program in a fresh process with a minimal environment:
`PATH`, `LANG=C.UTF-8`, `LC_ALL=C.UTF-8`, `TZ=UTC`, `MAKEFUN_BOT_DIR`, and, for the
explicit-output cases, `MAKEFUN_OUTPUT_DIR`. The required explicit-output runs
use **working directory `/`**, not the repository.

A preliminary smoke run inherited the workspace's `NODE_USE_ENV_PROXY=1` and
emitted Node's `UNDICI-EHPA` experimental warning. The checks below use the
clean environment, which does not enable that runtime proxy feature. Their
captured stderr files are all empty. The entrypoint does not suppress errors
or warnings itself.

## Results

All five cases exited **0**, wrote **only `entry.txt`** inside their output
directory, produced stdout exactly equal to `line.txt`, and had **0 bytes of
stderr**. `diff -u` returned **0** for both output-file/source and stdout/source
comparisons in every case.

| Case | Working directory | Output mode | Runtime |
| --- | --- | --- | ---: |
| Independent run 1, empty output | `/` | `0644` | 0.086691 s |
| Independent run 2, empty output, umask `077` | `/` | `0644` | 0.089139 s |
| Overwrite stale output initially mode `0600` | `/` | `0644` | 0.088610 s |
| `MAKEFUN_OUTPUT_DIR` unset; fallback `./entry.txt` | Separate empty test directory | `0644` | 0.091846 s |
| Output directory initially absent, created by program | `/` | `0644` | 0.088095 s |

Independent runs 1 and 2 have identical file hashes and stdout bytes. The
restrictive umask and existing-private-file cases verify that the explicit
`chmodSync(..., 0o644)` sets final permissions, rather than relying on creation
defaults. `main.ts` was authored from scratch, run, and then revised in a
separate assistant message to enforce that final mode.

## Payload and metadata

- Strict UTF-8 decoding: passed; no BOM, CR, leading/trailing payload spaces,
  or internal newline.
- Payload length: **128 characters**.
- File length: **129 characters / 129 bytes**, including exactly one final LF.
- Actual `wc -m line.txt`: **129**, below the 280-character cap including LF.
- `LINE.md`: byte-identical to `line.txt`.
- SHA-256 of `line.txt`, every `entry.txt`, and every captured stdout:

  ```text
  3e56e9d093e727ff650498761dca74b3aafebfb4e0d58ca5dc0b9d0c07b770b6
  ```

- README image order: live competition-slug badge first, then live repo rank,
  then live reward; all target the specified competition, with concrete
  `katsumitasachiko-afk/indonesia-in-one-line-20261206` repo paths.
- Owner wallet matches the supplied wallet exactly; MIT license present.
- Research verification: **19** hunter/quotation pairs match the numbered
  local source lines exactly; all **8** candidates appear in `RESEARCH.md`
  and remain under 280 characters including LF.
- Code review: the only application file read is the adjacent `line.txt`,
  resolved with `import.meta.url`. Imports are Node built-ins; there is no
  network operation, model call, clock, random input, or executable code
  obtained from outside the repository.

## Durable evidence and reproduction

Local verification scripts are beside the supplied source material:

```sh
python3 ../indonesia-in-one-line-20261206-work/verify-research.py
python3 ../indonesia-in-one-line-20261206-work/verify-local.py
```

Captured stdout, stderr, output files, timings, environment, and structured
results for this validation are retained at:

```text
../indonesia-in-one-line-20261206-work/validation-rsuq8sx2/
../indonesia-in-one-line-20261206-work/validation-rsuq8sx2/results.json
```

The scripts and evidence are local verification aids; the entrypoint depends
only on the tracked repository files. These are local results, not a make.fun
judge score.
