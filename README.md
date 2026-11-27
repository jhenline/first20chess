# Chess Opening Trainer

A web app for memorizing chess openings by spaced repetition. Drill curated
opening lines, get your mistakes flagged instantly, and then play the position
out against an adjustable-strength Stockfish opponent. Progress is saved to a
user account on the server so you can train from your phone and laptop with the
same data.

## Features

- **User accounts** – email + password sign-in; your progress and settings are
  stored server-side and sync across devices.
- **Curated openings** with main lines and common opponent variations:
  London System, Dutch Defense (Leningrad), Italian Game, Polerio Defense
  (vs Fried Liver), Caro-Kann, and the Queen's Gambit. Each is authored as a move tree so the trainer knows the
  "book" and can detect deviations.
- **Drill mode** – step through a line playing your side; the opponent answers
  with book moves. Wrong moves are flagged with the correct continuation and you
  retry, reinforcing the pattern.
- **Play-out mode** – drill the opening, then hand off to Stockfish to finish the
  game at a difficulty you choose.
- **Spaced repetition (SM-2)** – every line tracks accuracy and a review
  schedule. Weak and overdue lines are surfaced first.
- **Adjustable opponent strength** via Stockfish's Elo limit / skill level.

## Tech stack

**Frontend**

- [Vite](https://vite.dev/) + React + TypeScript
- [react-chessboard](https://www.npmjs.com/package/react-chessboard) for the board UI
- [chess.js](https://www.npmjs.com/package/chess.js) for move legality and SAN
- [stockfish](https://www.npmjs.com/package/stockfish) (Stockfish 18 lite,
  single-threaded WASM) running in a Web Worker — the engine stays 100% in the browser
- [zustand](https://www.npmjs.com/package/zustand) for state
- Tailwind CSS for styling

**Backend** (`server/`)

- [Express](https://expressjs.com/) API
- [better-sqlite3](https://www.npmjs.com/package/better-sqlite3) — a single SQLite file
- [bcryptjs](https://www.npmjs.com/package/bcryptjs) password hashing + httpOnly session cookies
- [zod](https://zod.dev/) request validation

## Getting started

```bash
npm install
npm run dev
```

`npm run dev` runs both the Vite client (http://localhost:5173) and the API
server (http://localhost:3001) together; Vite proxies `/api` to the server.
Open the client URL, create an account, and start training.

> The Stockfish engine files live in `public/stockfish/`
> (`stockfish-18-lite-single.js` and `.wasm`). They are copied from the
> `stockfish` npm package; if you upgrade that package, recopy them:
>
> ```bash
> cp node_modules/stockfish/bin/stockfish-18-lite-single.* public/stockfish/
> ```

## Scripts

- `npm run dev` – run client + server together (development)
- `npm run dev:client` / `npm run dev:server` – run one side only
- `npm run build` – type-check and build the client into `dist/`
- `npm start` – production: serve the built `dist/` **and** the API from one Node
  process (run `npm run build` first)

## Configuration (environment variables)

The server reads these (all optional):

| Variable             | Default                     | Purpose                                             |
| -------------------- | --------------------------- | --------------------------------------------------- |
| `PORT`               | `3001`                      | Port the API/prod server listens on                 |
| `DB_PATH`            | `./data/chess-trainer.db`   | Location of the SQLite database file                |
| `ALLOW_REGISTRATION` | `true`                      | Set to `false` to disable sign-ups (personal instance) |
| `SESSION_DAYS`       | `30`                        | Session cookie lifetime in days                     |

## Production / deployment

```bash
npm run build      # builds the SPA into dist/
npm start          # Node serves dist/ + /api on one port (default 3001)
```

Because everything is served from one Node process on one origin, there is no
CORS to configure and the `.wasm` engine file is served with the correct MIME
type automatically. Put it behind a reverse proxy (Nginx/Apache) with HTTPS in
production, and back up the SQLite file in `DB_PATH`.

Notes:

- **Data is server-side**, so unlike a purely static host you need a running
  Node process (a good fit for a small container or a `systemd` service).
- **Offline**: the app caches your latest progress per-user in `localStorage`
  for instant load and read-only offline use, but writes require the server.
- **Multi-device merges**: line reviews are merged per line (monotonic
  attempt/accuracy counters; the most recent review sets the schedule), so
  training the same line on two devices won't clobber your history.

## How it works

Each opening is a tree of moves (`src/data/openings/`). At build time the tree is
"compiled" into all root-to-leaf lines using chess.js, which normalizes the SAN
and validates legality. During a drill:

- On **your** turn, your move must match the line's next book move; otherwise it's
  flagged as a mistake and you retry.
- On the **opponent's** turn during the book phase, the trainer auto-plays the
  line's move.
- When the book runs out, drill mode scores the line and updates its spaced-
  repetition schedule; play-out mode hands the position to Stockfish.

### Adding lines

There is no hard cap on lines per opening. **Line count = number of leaves in the
move tree** — every root-to-leaf path becomes one drill line when
`compileOpening()` runs. To add a line, branch the tree with a new sibling at the
point where you want a variation, or extend an existing branch deeper before
ending with `[]` (a leaf):

```ts
n('d5', [
  n('Bf4', [ /* existing line */ ]),
  n('c5', [  // new sibling branch → new line
    n('e3', [
      n('Nc6', [ /* ... continue 2–4 more plies */ ], 'comment'),
    ], 'comment'),
  ], 'Black strikes at d4 before finishing development.'),
], '...'),
```

Each node can carry an optional `comment` string; those become per-move hints in
the trainer. After editing, run `npx tsx scripts/validate-openings.ts` to check
line count, move legality, and missing comments.

## Adding your own openings

Add a new file in `src/data/openings/` exporting an `Opening`, then register it in
`src/data/openings/index.ts`. Use the `n(san, children, comment?)` helper to build
the move tree. Moves are authored in SAN and validated automatically.
