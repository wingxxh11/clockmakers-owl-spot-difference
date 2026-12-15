// state.js — one hunt's mutable state and its rules: finds,
// misses, combo scoring, hints, the clock and level flow.
// Pure logic, no drawing, so the rules can be playtested alone.

import { LEVELS } from "./levels.js";

export function newHunt(levelIndex = 0) {
  const level = LEVELS[levelIndex];
  return {
    levelIndex,
    level,
    found: new Set(),
    misses: 0,
    combo: 0,
    bestCombo: 0,
    score: 0,
    hintsLeft: level.hints,
    hintId: null,
    hintUntil: 0,
    elapsed: 0,
    penalty: 0,
    running: true,
    cleared: false,
    lastFindAt: -10,
    message: level.host,
    flashes: [],
  };
}

export function remaining(hunt) {
  return hunt.level.differences.length - hunt.found.size;
}

export function clockSeconds(hunt) {
  return hunt.elapsed + hunt.penalty;
}

// A click in panel coordinates. Returns "found", "miss" or
// "already" so the caller can chime, shake and redraw.
export function markAt(hunt, x, y, now) {
  if (!hunt.running || hunt.cleared) return "idle";
  let nearest = null;
  let nearestDist = Infinity;
  for (const diff of hunt.level.differences) {
    const d = Math.hypot(diff.x - x, diff.y - y);
    if (d < nearestDist) {
      nearest = diff;
      nearestDist = d;
    }
  }
  if (nearest && nearestDist <= nearest.r + 16) {
    if (hunt.found.has(nearest.id)) return "already";
    hunt.found.add(nearest.id);
    hunt.combo = now - hunt.lastFindAt < 8 ? hunt.combo + 1 : 1;
    hunt.bestCombo = Math.max(hunt.bestCombo, hunt.combo);
    hunt.lastFindAt = now;
    const speedBonus = Math.max(
      0, Math.round((hunt.level.parSeconds - clockSeconds(hunt)) / 3));
    hunt.score += 100 + (hunt.combo - 1) * 25 + speedBonus;
    hunt.message = nearest.label + "!";
    if (hunt.hintId === nearest.id) hunt.hintId = null;
    if (remaining(hunt) === 0) {
      hunt.cleared = true;
      hunt.running = false;
      hunt.score += hunt.hintsLeft * 150;
      hunt.message = "Every difference found!";
    }
    return "found";
  }
  hunt.misses += 1;
  hunt.combo = 0;
  hunt.penalty += 5;
  hunt.message = "Not there — five seconds added.";
  return "miss";
}

// Spend a hint: pulse one unfound difference for a few seconds.
export function spendHint(hunt, now) {
  if (!hunt.running || hunt.hintsLeft <= 0) return null;
  const open = hunt.level.differences.filter(
    (d) => !hunt.found.has(d.id));
  if (open.length === 0) return null;
  const pick = open[Math.floor(Math.random() * open.length)];
  hunt.hintsLeft -= 1;
  hunt.hintId = pick.id;
  hunt.hintUntil = now + 3.2;
  hunt.message = "A hint sparkles on both pictures…";
  return pick;
}

export function starsFor(hunt) {
  const t = clockSeconds(hunt);
  if (t <= hunt.level.parSeconds && hunt.misses <= 3) return 3;
  if (t <= hunt.level.parSeconds * 1.6 && hunt.misses <= 8) return 2;
  return 1;
}
