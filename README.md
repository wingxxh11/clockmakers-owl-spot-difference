# clockmakers-owl-spot-difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/wingxxh11/clockmakers-owl-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/wingxxh11/clockmakers-owl-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**The Clockmaker's Owl: Grand Tour** — a spot-the-difference
campaign in six hand-painted canvas scenes with 84 differences
in rising difficulty tiers: Professor Hoot's attic (12, Gentle),
Captain Miso's dawn harbor (12, Easy), Madame Renard's tea
garden (14, Medium), Conductor Bram's night train station
(15, Hard), Pippa the pig's bakery market (15, Harder), and
Professor Waddles' winter observatory fair (16, Expert). Two
near-identical pictures sit side by side; found differences ring
green on both panels and the counter shows how many remain. A
magnifier lens (M) enlarges panel detail at 1.9× under the
pointer, and holding blink-compare (B) flips the changed panel
back to the original for comparison. Combo scoring, limited
pulsing hints, a five-second miss penalty, par times, star
ratings, a campaign progress strip and full keyboard play
(arrows + Enter, H hint, M lens, hold B blink, 1–6 scenes).

## Play it

```sh
node serve.ts   # then open http://localhost:8080
```

Static files only, no network requests, no build step.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Writes `out/game/`, `out/screenshots/` and `out/dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
