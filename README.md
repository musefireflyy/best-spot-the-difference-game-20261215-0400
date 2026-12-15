# Firefly Cove — Twin Postcards

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/musefireflyy/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/musefireflyy/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

An original spot-the-difference game for the make.fun bounty
"Make the best spot the difference game".

Six hand-drawn-in-code postcards of a little cove — Harbor Dawn, Sun Market,
Garden Tea, Night Observatory, Bakery Window and Seaside Train — each shown
as a pair of near-identical twins. Click either picture where they differ:
7 to 10 differences per postcard, found ones circled with a check, a big
counter of how many remain, a countdown with time bar, 5 mistakes allowed
(miss: −50 points, −5 seconds), 3 firefly hints per postcard, combo scoring,
time and care bonuses, star ratings, level unlocks, pause/restart, sound
synthesised with WebAudio, and full keyboard play (arrows + Enter, H/R/P/M).

Everything is drawn with canvas code — no images, fonts, libraries or network
requests. It plays offline in a desktop browser from its own files.

## Play

Open `game/index.html`, or serve it:

```
node serve.ts
```

then open the printed address.

## Hand in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to the output directory and writes `dossier.json` with the kit's vendored
`vendor/makefun-game.ts`.

## Layout

- `game/index.html` — page shell
- `game/src/scenes.js` — the six postcard scenes and their differences
- `game/src/game.js` — state, scoring, input and the canvas UI
- `game/src/audio.js` — synthesised chimes
- `game/src/main.js` — boot and frame loop
- `screenshots/` — real renders of the game (`?shot=1..4` presets)
