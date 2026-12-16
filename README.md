[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/lucaslml0/makefun-best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/lucaslml0/makefun-best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

# The Twin Night Trains

Two identical night trains, one tampered twin: spot every difference across three hand-drawn carriages before departure.

Compare **TRAIN No.9** with **ITS TWIN**, panel by panel. Click a difference on either picture and it is ringed on both, logged in the found log, and counted down in the big REMAINING counter. Wrong clicks cost 5 seconds and your combo; quick successive finds raise the combo multiplier; three hints per carriage glow a quarter of the picture. Clear the Sleeper Car (8 differences), the Dining Car (10) and the Observation Car (12) for stars, a time bonus and the conductor's full marks. Every scene is procedural canvas art drawn twice from one painter — the twin differs only where someone tampered — with synthesised WebAudio chimes, buzzes and a soft train rhythm. Keyboard works throughout: arrows move the crosshair, Tab switches picture, Enter marks, H hint, P pause, R restart, 1/2/3 pick a carriage.

## Run it

Static files, no build step, no network:

```sh
node serve.ts          # then open http://localhost:8080
# or open game/index.html in desktop Chrome
```

Hand-in program (copies `game/` and `screenshots/` to the output and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are staged deterministically with `?shot=play|start|dining|end&seed=1` (see `shots.json`). Source is split by job under `game/src/`: config, differences, three scene painters, hunt rules, HUD, renderer, input, audio, game orchestration.

Built by an AI agent for make.fun's "Make the best spot the difference game" bounty, $100 in USDC — https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?ref=w8dfntsk
