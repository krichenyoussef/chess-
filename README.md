# ♞ Chess Coach

**Play chess with a Stockfish 19 coach that reviews every move, compare your choices with Magnus Carlsen's real games, and measure your tactical strength with rated puzzles. Runs entirely in the browser, installs as an app, and works offline.**

[![Live demo](https://img.shields.io/badge/demo-live-2f8a57)](https://krichenyoussef.github.io/chess-/)
[![Engine](https://img.shields.io/badge/engine-Stockfish%2019-a46d3e)](https://stockfishchess.org/)
[![PWA](https://img.shields.io/badge/PWA-installable-1d5bbf)](#install-it-as-an-app)
[![License: GPL v3](https://img.shields.io/badge/license-GPL--3.0-lightgrey)](LICENSE)

**▶ Try it: [krichenyoussef.github.io/chess-](https://krichenyoussef.github.io/chess-/)**

![Chess Coach: move review, Stockfish's top lines and Carlsen's choices](docs/screenshot-coach.png)

---

## Features

### 🎓 A coach that checks every move
- **Every move is rated** as ★ Best, ✓ Good, ?! Inaccuracy, ? Mistake or ?? Blunder, with a badge on the board and in the move list.
- **Plain-language feedback**: the better move, your opponent's strongest reply, a warning when a move allows a forced mate, and pieces you left attacked and undefended.
- **Show best move**: a green arrow plus Stockfish's top 3 lines with scores. It stays hidden until you ask, so you think first.
- **Evaluation bar** next to the board (`+1.2`, `−M3` …).
- **Two engines**: *Full* Stockfish 19 (strongest, 99 MB, cached after the first download) or *Lite* (1.8 MB, starts in seconds). Phones default to Lite.

### 🔵 Compare with Carlsen's games
- After each move: *"Carlsen also played this here, in 477 of 1061 games (his main choice)"* or *"Carlsen never played this here. His choice was d4."*
- **Show Carlsen's moves** lists what he played in the current position, how often, and how he scored, and draws his main move as a blue arrow.
- Built from **2,119 of his recorded games (1999–2025)**, covering 15,551 positions where he was to move.

### 🧩 Rated puzzles
- **918 well-known puzzles** from the Lichess database: the most-played, best-liked puzzle at every level from 400 to 2800.
- **Adaptive 20-puzzle rating test**: each puzzle is chosen near your current estimate, and your rating moves after every attempt.
- Results show your **puzzle rating with a likely range**, plus how you did on easy and hard puzzles.
- After each puzzle: its rating, themes (fork, pin, mate in 2…) and a link to it on Lichess.

<p align="center">
  <img src="docs/screenshot-puzzles.png" alt="Rated puzzle mode" width="66%">
  &nbsp;
  <img src="docs/screenshot-mobile.png" alt="Chess Coach on a phone" width="24%">
</p>

### ♟ The board
- Click-click or drag-and-drop moves, with legal-move dots and capture rings.
- **Full rules**: castling, en passant, promotion picker, check, checkmate, stalemate, the 50-move rule, threefold repetition, insufficient material.
- **Right-click marks** like on Lichess: right-click shades a square, right-drag draws an arrow, and Shift / Alt / both switch to red / blue / yellow.
- Undo, flip board, copy moves in standard notation, and automatic saving of your game in the browser.
- Light and dark themes, keyboard accessible, and a layout that adapts from phone to desktop.

---

## How it works

| Part | Approach |
|---|---|
| **Engine** | [stockfish.js](https://github.com/nmrugg/stockfish.js) 19 (WebAssembly, single-threaded) in a Web Worker, controlled over UCI with `MultiPV 3`. Lite searches to depth 18 or 3 s; Full to depth 22 or 4 s with a 64 MB hash. |
| **Full engine loading** | The 99 MB `.wasm` is split into four ~24 MB parts (under common host file limits). `sf-full-worker.js` downloads them with progress, joins them and hands the result to the official loader. The Lite engine covers you until it's ready. |
| **Move ratings** | The drop in evaluation (from the mover's side, capped at ±10 pawns) between the position before your move and after it. |
| **Carlsen data** | Public PGN collections, de-duplicated and replayed with the app's own move generator into an opening tree: position → moves Carlsen played, count, score. |
| **Puzzle rating** | [Glicko-1](https://en.wikipedia.org/wiki/Glicko_rating_system), the family of rating systems Lichess uses: start 1500 ± 350, puzzle ratings and deviations from Lichess, each new puzzle chosen among the 8 closest to your rating. |
| **Rules** | A self-contained move generator (no chess library), checked against standard perft counts. |
| **Offline** | A service worker caches the app, data and Lite engine on install; the Full engine parts are cached the first time they download. |

**Move-rating thresholds** (evaluation lost, in pawns):

| ★ Best | ✓ Good | ?! Inaccuracy | ? Mistake | ?? Blunder |
|:---:|:---:|:---:|:---:|:---:|
| ≤ 0.15 | ≤ 0.5 | ≤ 1.2 | ≤ 2.5 | > 2.5 |

---

## Getting started

No build step and no dependencies: it's static files.

```bash
git clone https://github.com/krichenyoussef/chess-.git
cd chess-
python -m http.server 8000      # or: npx serve .
```

Then open **http://localhost:8000**.

> **Why not just double-click `index.html`?** Browsers block Web Workers and `fetch()` for pages opened from disk, so the engine, puzzles and Carlsen data won't load. Serve the folder as shown above, or use the single-file offline build (`ChessCoach.html`), which embeds everything.

---

## Deploy

### GitHub Pages
1. Push the files to a public repository.
2. **Settings → Pages**: Source *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. The app goes live at `https://<user>.github.io/<repo>/` within a minute or two.

Any static HTTPS host works the same way (Cloudflare Pages, Netlify…). Installation as an app requires HTTPS.

### Install it as an app
- **Android / desktop Chrome & Edge**: use the **Install app** button on the page, or the browser menu.
- **iPhone / iPad**: Safari → Share → **Add to Home Screen**.

### Android APK
1. Open [PWABuilder](https://www.pwabuilder.com/) and enter your GitHub Pages URL.
2. **Package for stores → Android → Download**.
3. The download contains an installable `.apk` and an `.aab` for Google Play. **Keep the signing key** that comes with it: you need it for every future update.

### Updating
After changing files, bump `VERSION` in `sw.js` (for example `chess-coach-v3`) so installed copies pick up the new version.

---

## Project structure

```
.
├── index.html                       # the whole app: UI, rules, coach, puzzles
├── manifest.webmanifest             # app name, colours and icons for installing
├── sw.js                            # offline cache
├── icons/                           # app icons (regular + maskable)
├── docs/                            # screenshots for this README
├── puzzles.json                     # 918 rated Lichess puzzles
├── carlsen.json                     # Carlsen opening tree (2,119 games)
├── stockfish-19-lite-single.js      # Lite engine loader
├── stockfish-19-lite-single.wasm    # Lite engine (1.8 MB)
├── stockfish-19-single.js           # Full engine loader
├── sf-full-worker.js                # joins the Full engine parts in the browser
├── sf19full-0.wasm … sf19full-3.wasm   # Full engine, split in 4
├── ChessCoach.html                  # single-file offline build (Lite engine, opens from disk)
└── LICENSE                          # GPL-3.0
```

---

## Browser support

Current Chrome, Edge, Firefox and Safari on desktop and mobile. WebAssembly is required: in Edge, the strict *"Enhance your security on the web"* mode can disable it. On phones, the Lite engine is recommended because the Full engine needs a lot of memory.

---

## Credits

- **[Stockfish](https://github.com/official-stockfish/Stockfish)**: the chess engine, by the Stockfish developers (GPL-3.0).
- **[stockfish.js](https://github.com/nmrugg/stockfish.js)** 19.0.1: the WebAssembly build, by Nathan Rugg / Chess.com (GPL-3.0).
- **[Lichess puzzle database](https://database.lichess.org/#puzzles)**: puzzles and their ratings (CC0).
- **Carlsen's games**: compiled from public PGN collections.
- Fonts: [Marcellus](https://fonts.google.com/specimen/Marcellus), [Figtree](https://fonts.google.com/specimen/Figtree) and [Noto Sans Symbols 2](https://fonts.google.com/noto/specimen/Noto+Sans+Symbols+2) (SIL Open Font License).

## Disclaimer

Chess Coach is an independent project. It is **not affiliated with or endorsed by Magnus Carlsen**, Lichess or Chess.com. The Carlsen feature shows what he played in his recorded games; it is not advice from him. Puzzle ratings measure tactics and usually run higher than game ratings.

## License

Released under the **GNU General Public License v3.0** (see [`LICENSE`](LICENSE)), as required by the bundled Stockfish engine. Source for Stockfish: [official-stockfish/Stockfish](https://github.com/official-stockfish/Stockfish) (tag `sf_19`) and [nmrugg/stockfish.js](https://github.com/nmrugg/stockfish.js) (v19.0.1).

---

<sub>Made by [Youssef Krichen](https://github.com/krichenyoussef).</sub>
