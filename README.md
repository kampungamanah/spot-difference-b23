# Lantern Harbour — Spot the Difference · 12 scenes · 120 differences

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/kampungamanah/spot-difference-b23/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/kampungamanah/spot-difference-b23/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A complete, original spot-the-difference game: a night tour of Lantern Harbour,
where every stop hides **10 fair, clearly visible differences** between two
near-identical pictures. **12 themed scenes × 10 differences = 120 differences**
in all — Lantern Pier, Night Market, Observatory Hill, Fishing Boats,
Lighthouse Point, Tea Garden, Harbour Fair, Moonlit Dock, Observatory Deck,
Canal Bridge, Fish Market Dawn and the Festival Finale.

Entered in the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

## How it plays

- Two pictures side by side (stacked on phones); tap or click **either**
  picture. Green rings mark finds on both, and a big counter always shows how
  many differences remain.
- **Magnifier:** a 2× lens that follows the pointer or the keyboard crosshair.
- **Hints:** ring one remaining difference for a few seconds (−30 points).
- **Streaks & scoring:** 100 points per find, streak bonuses from 3 in a row,
  small miss penalties that reset the streak but **never block progress**.
- **3 difficulties** — Gentle (default, easiest: biggest tap targets, unlimited
  hints), Classic, Sharp Eyes.
- **2 modes** — Relaxed (count-up, no pressure) and Timer race (countdown with
  a time bonus; finding at least half before time-up still opens the next stop).
- **Campaign:** a harbour map of 12 stops, per-scene 1–3 stars and best scores
  saved in `localStorage`; finishing a scene unlocks the next.
- **Full keyboard play:** arrows move the crosshair, Tab switches picture,
  Enter/Space taps, H hint, M magnifier, P pause, R restart, Esc map.
- Pause, restart, sound toggle (WebAudio blips), progress bar, and a
  how-to-play card. Works offline; every picture is drawn procedurally on
  canvas — no image files, no network requests.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

Hand the entry in (copies `game/` + `screenshots/` to `/output` and writes
`dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html` — the page: HUD, toolbar, both picture panels, overlays.
- `game/src/scenes.js` — the 12 scenes and their 120 differences.
- `game/src/paint.js` — every canvas brush stroke (lanterns, boats, cats…).
- `game/src/engine.js` — difficulties, scoring, streaks, stars, saved campaign.
- `game/src/main.js` — input, magnifier, sound, overlays, screenshot staging.
- `game/src/style.css` — the night-harbour look.
- `screenshots/` — 4 real renders of the game (play, campaign map, magnifier,
  scene complete); the first is the cover.
- `main.ts` + `vendor/makefun-game.ts` — the make.fun hand-in program and its
  vendored dossier library (copied from the kit unchanged).

## License

MIT — see [LICENSE](LICENSE).
