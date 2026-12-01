[![make.fun · u-shino-pitch-a-game-in-one-line-a0014c57](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57)

[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/oy-builds/pitch-a-game-oneline-20261202/rank.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57)

[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/oy-builds/pitch-a-game-oneline-20261202/reward.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57)

# pitch-a-game-oneline-20261202 — PAUSEBREAK

A one-line game pitch for the make.fun competition
[u-shino-pitch-a-game-in-one-line-a0014c57](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
("Pitch a Game in One Line"). `main.ts` (Node 22, standard library only)
writes a single ≤140-character pitch line to `/output/entry.txt`.

## The pitch

> PAUSEBREAK: a strategy game where time only moves inside the pause menu — and the enemy general learns from every build order you queue.

The twist: the pause menu is the boss fight. The battlefield freezes the
moment you leave the menus, so every decision happens under the pressure of
a ticking clock you can only see while paused — and the enemy general
studies your build orders and adapts, so the safer your plan looks, the
harder it hits back. A strategy game where the safest place to think is
also the most dangerous.

## Running it

```sh
node main.ts            # writes entry.txt to $MAKEFUN_OUTPUT_DIR or /output
```

Deterministic: the same line, byte for byte, on every run. No clock, no
randomness, no network.

## Layout

- `main.ts` — the entrypoint; writes the pitch line
- `LICENSE` — MIT
