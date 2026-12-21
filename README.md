# TypingMind — recovered Next.js client

The active Next.js project is **`source/`**. Run npm commands here in `next-app/`. It builds from editable JSX, npm packages, CSS and static assets. `npm run build` does not run an assembly step, inject the saved HTML, or reference the original `_next` directory. `legacy-wrapper/` contains the previous attempt for comparison only. The original distribution remains in `../src/`.

## Run

Use Node 22 (tested on 22.22.0). From this folder:

```sh
npm ci --legacy-peer-deps
npm run build
npm start
```

Open **http://localhost:3000**. The app checks for localhost or HTTPS. Use `npm run dev` for Next development. The production export is `source/out/`. Do not edit the generated `out` or `.next` directories.

## Engineering handoff — updated December 21, 2026

Read the [current runbook](HANDOFF.md) for the source map, reference distribution, test evidence, outstanding changes and recovery procedure. The [December 17 notes](HANDOFF-2026-12-17.md) preserve earlier investigation and debugging history only.

- Normal builds do not require recovery. Use `npm run audit-source` for the active module tree and `npm test` for local Chromium comparison with the original export.
- Test startup with `npm run test-start` while the app is running on port 3000.
- Recovery requires an explicit input and a fresh external destination. It creates a candidate and does not promote it. The December 21 generator was run three times, compared, and promoted (digest `c9cbd468…bd4`), and a naming pass was promoted after it (digest `3c983228…b1c`). See sections 10 and 11 of the handoff and `docs/EVIDENCE.md` for results, fixes and open items. `npm run test-unit` runs the unit fixtures. xlsx comes from `cdn.sheetjs.com`, so installs need that host reachable.
