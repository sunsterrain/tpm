# Recovery baseline

The recovered application was frozen on December 25, 2026, before any architectural change.

| Item | Value |
| --- | --- |
| Git tag | `recovery-baseline` (commit `2bdc1ae`, regeneration `bh`) |
| Digest of `source/` | `2ddd547c37bcd26a1c3e7888386ec37841c894956009744ed7ef9be567db6779` |
| Files | 2224 JavaScript files, 227,591 lines |
| Circular groups | 45, largest 245 files |
| Files named `.jsx` without JSX | 617 |
| Short files with one importer | 740 |
| Component calls with more than 30 props | 35, widest 246 |
| Factories, re-export statements | 11, 305 |

`source/` is now maintained by hand. `npm run recover` rebuilds the tagged baseline from the original export and
nothing newer. It is kept as evidence, needs a separate output folder and must never be written over `source/`.

Check the baseline: `git checkout recovery-baseline`, then `node scripts/digest.mjs source`.
The digest `2d9b1b06...` quoted in the conversion plan belongs to another copy (`typingmind-main 3/next-app`); it was not
found in this repository's records.

`npm run architecture` prints the same measurements for the current tree (`-- --json` for complete lists,
`-- --max-loop 245 --max-props 246` to fail when they get worse).

The values 245 and 246 are those of the baseline. The limits for the current tree are 1 and 62, set in `package.json` (`npm run check-architecture`).
