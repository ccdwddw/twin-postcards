[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/ccdwddw/twin-postcards/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/ccdwddw/twin-postcards/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

# Twin Postcards — Spot the Difference

A complete, original spot-the-difference game that runs offline in a desktop
browser from plain static files. Two prints of the same postcard sit side by
side — and the twin is lying: a flag changed colour, a turtle swapped its
shell, a planet lost its ring. Click either picture where they disagree to
ring the difference on both.

## Play

Serve the repository root with any static file server and open
`game/index.html`, or from the repository root:

```
node serve.ts
```

then open the printed address. No build step, no network requests, no
external assets — every scene is painted procedurally on canvas and every
sound is synthesized with WebAudio.

## The postcards

- **Alpine Lodge** — a snowy morning: ski lift, lodge, snowman, sled.
- **Coral Reef** — a sunlit lagoon floor: turtle, treasure chest, jellyfish.
- **Cherry Temple** — spring by the pond: pagoda, torii gate, koi, crane.
- **Rocket Pad** — dusk at the launch site: rocket, gantry, ringed planet.

Each postcard hides a pool of 16 possible differences in three subtlety
tiers. Easy deals 5, Normal 7, Hard 10, picked by seed — the same seed
always deals the same level.

## How it plays

- Click either panel to mark a difference; green rings mirror on both.
- Found counter, remaining pill, progress pips, timer against par, hearts.
- Wrong clicks cost a heart and +5 seconds; three mistakes end the game
  and dashed rings reveal what you missed.
- Hints pulse an amber ring around an unfound difference (+10 seconds).
- A 2.1× magnifier lens follows the pointer for close inspection.
- Win overlay with a 1–3 star rating from time, mistakes and hints.
- Keyboard: H hint, M magnifier, R restart, N new game, 1/2/3 difficulty.

## Layout

- `game/` — the playable game (`index.html`, `style.css`, `src/` modules:
  `scenes.js` painters and difference pools, `brush.js` painting helpers,
  `levels.js` difficulty/selection/hit-testing, `game.js` state and
  rendering, `audio.js` synthesized chimes, `boot.js` DOM wiring).
- `main.ts` — hand-in program: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` via `vendor/makefun-game.ts`.
- `screenshots/` — four staged states (mid-game, fresh start, hint, win),
  also listed in `shots.json` as `?shot=` URLs the game stages honestly.
