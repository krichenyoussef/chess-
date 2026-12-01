<<<<<<< HEAD
# Chess Coach

A chess board with a Stockfish 19 coach, a comparison with Carlsen's recorded games, and rated puzzles. It installs as an app on phones and computers and works offline once loaded.

## Put it online (free)

Upload **everything in this folder, as it is** (keep the `icons` folder) to any static host that serves HTTPS. Installing as an app only works over HTTPS.

**GitHub Pages**
1. Create a new public repository on github.com.
2. Upload all files from this folder (Add file → Upload files). Upload the four `sf19full-*.wasm` files in a separate batch if the page complains about size.
3. Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
4. After a minute your app is live at `https://<your-username>.github.io/<repo-name>/`.

**Cloudflare Pages**
1. dash.cloudflare.com → Workers & Pages → Create → Pages → Upload assets.
2. Drag in this folder and deploy. You get a `https://<name>.pages.dev` address.

The largest files are about 24 MB each, which fits these hosts' per-file limits.

## How people install it

Share the link. Then:
- **Android (Chrome)** and **computers (Chrome, Edge)**: tap the **Install app** button on the page, or use the browser's menu → Install.
- **iPhone / iPad (Safari)**: Share → **Add to Home Screen**. The page shows this hint on iOS.

## Updating

After changing any file, open `sw.js` and change `VERSION` (for example `chess-coach-v2`), then upload again. Installed copies pick up the update the next time they are opened online.

## What's inside

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `manifest.webmanifest`, `icons/` | App name and icons for installing |
| `sw.js` | Offline cache |
| `stockfish-19-lite-single.*` | Lite engine (about 1.8 MB) |
| `stockfish-19-single.js`, `sf-full-worker.js`, `sf19full-0…3.wasm` | Full engine, split into four parts and joined in the browser |
| `puzzles.json` | 918 rated puzzles from the Lichess puzzle database |
| `carlsen.json` | Opening statistics from 2,119 of Magnus Carlsen's recorded games |

## Credits and licences

- **Stockfish** is free software under the GNU General Public License v3 (see `STOCKFISH-COPYING.txt`). The browser build is stockfish.js 19.0.1 by Nathan Rugg / Chess.com. Source code: https://github.com/official-stockfish/Stockfish (tag `sf_19`) and https://github.com/nmrugg/stockfish.js (v19.0.1). If you distribute the app, keep this notice and these source links available to your users.
- **Puzzles** come from the Lichess puzzle database (https://database.lichess.org), released under CC0.
- **Carlsen's games** were compiled from public game collections. They show what he played, not advice from him; the app is not affiliated with or endorsed by Magnus Carlsen.
=======
# chess-
a chess app for all 
>>>>>>> 9d283ec7c4957efd13b92c5da926c022e9bfb25c
