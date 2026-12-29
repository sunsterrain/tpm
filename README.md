# TypingMind web app

The TypingMind client as an independent Next.js and React application in TypeScript. It was recovered from the minified production build in `../src/` and is now maintained by hand. A normal build does not need `../src/`; the comparison tests do.

| Folder | Holds |
|---|---|
| `source/pages` | Routes |
| `source/application` | Providers, theme, startup screens |
| `source/features` | One folder per part of the app: chat, models, agents, plugins, prompts, settings and others |
| `source/services` | Storage, sync, API and browser access |
| `source/shared` | UI elements, icons, hooks, utilities, constants and the types of the core data |
| `scripts`, `tests`, `docs` | Tools, checks and records |

## Run

Use Node 22 (tested on 22.23.5). From this folder:

```sh
npm ci --legacy-peer-deps
npm run build
npm start
```

Open **http://localhost:3000**. The app checks for localhost or HTTPS. Use `npm run dev` for Next development. The production export is `source/out/`. Do not edit the generated `out` or `.next` directories.

## Check

`npm run check` runs the checks that need no build, `npm run test-all` every test at once. One by one, in this order; the comparison checks need the original export at `../src` and Chromium (`npx playwright install chromium`).

```sh
npm run typecheck
npm run audit-source
npm run check-architecture
npm run check-props     # no component is given a prop it ignores
npm run check-calls     # results and options have the names the code uses
npm run check-missing-props   # no component waits for a prop nobody passes
npm run build           # before the rest: they test the built app
npm run test-unit
npm test                # landing, trial, editor and mobile views against the original
npm run test-send       # one message to a mocked provider, no network
npm run test-models     # the model picker, click by click
npm run test-messages   # edit, regenerate, delete, queue, stop, fork, reset
npm run test-editors    # plugin and agent editors, screen by screen
npm run test-editors -- --sweep   # presses every button on every tab
npm run test-account    # signed-in screens, made-up account, four runs at once
```

The tests print a timed line for each step while they run, such as `[0:27] original: 4 of 22 done, editing cancelled`. If one step takes longer than 15 seconds they print `still working` with the time since the last step. These lines are information only; the result is at the end.

To repeat one case of the button sweep, add part of the button's id: `npm run test-editors -- --sweep --only=settings-data`.

The sweep uses up to six browsers at once and `test-account` runs its four runs together. Add `--jobs=N` to change the number, for example `npm run test-editors -- --sweep --jobs=3` when the computer gets too slow. Sweep cases that differ while several browsers run are checked once more alone.

With `npm start` running in another terminal, `npm run test-start` checks startup.

## Documentation

- [HANDOFF.md](HANDOFF.md): code map, conventions, checks and remaining work. Start here.
- [docs/RENAMES.md](docs/RENAMES.md): old and new names of components, icons and files.
- [docs/history/](docs/history/): how the source was recovered and what changed since.
- [worklogchat.md](worklogchat.md): session log.

xlsx comes from `cdn.sheetjs.com`, so installs need that host reachable.
