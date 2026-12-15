// hunt-main.js — frame, HUD and input for The Clockmaker's Owl:
// Grand Tour. Two near-identical pictures sit side by side; found
// differences ring in green on BOTH panels, the counter of how
// many remain sits big at top centre, and six level tabs, the
// campaign strip, score, clock and hints stay visible so the
// whole hunt reads at a glance. A magnifier lens (M) enlarges
// panel detail under the pointer; holding blink-compare (B)
// flips the changed panel back to the original for comparison.

import { LEVELS, PANEL_H, PANEL_W } from "./levels.js";
import { paintAttic } from "./scene-attic.js";
import { paintHarbor } from "./scene-harbor.js";
import { paintGarden } from "./scene-garden.js";
import { paintStation } from "./scene-station.js";
import { paintBakery } from "./scene-bakery.js";
import { paintObservatory } from "./scene-observatory.js";
import { box, circle, line, star, text } from "./paint-kit.js";
import { clockSeconds, markAt, newHunt, remaining, spendHint,
         starsFor } from "./state.js";
import { chimeFind, fanfareClear, sparkleHint, thudMiss }
  from "./audio.js";

const PAINTERS = { attic: paintAttic, harbor: paintHarbor,
                   garden: paintGarden, station: paintStation,
                   bakery: paintBakery,
                   observatory: paintObservatory };
const TOTAL_DIFFS = LEVELS.reduce(
  (sum, level) => sum + level.differences.length, 0);
const LEFT_X = 24;
const RIGHT_X = 660;
const PANEL_Y = 128;
const TAB_Y = 86;
const TAB_W = 196;
const TAB_GAP = 8;
const TAB_X0 = 32;
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let hunt = newHunt(0);
let campaignScore = 0;
const clearedScenes = new Set();
let reticle = { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2, on: false };
let shakeUntil = 0;
let pops = [];
let startedAt = performance.now() / 1000;
let frozenClock = null;
let magnifierOn = false;
let blinkOn = false;
let lens = { panel: 1, x: 430, y: 300, seen: false };

const params = new URLSearchParams(location.search);
const shot = params.get("shot");

// Screenshot staging: ?shot=cover|bakery|observatory|complete
// freezes a mid-hunt frame with real finds ringed, several still
// unfound, and (on the cover) the magnifier lens in use.
function stageShot() {
  const plans = {
    cover: [3, 6, 132, 2650],
    bakery: [4, 6, 158, 2980],
    observatory: [5, 7, 184, 3410],
    complete: [5, 16, 261, 5120],
  };
  const plan = plans[shot];
  if (!plan) return;
  const [levelIndex, finds, clock, score] = plan;
  hunt = newHunt(levelIndex);
  hunt.level.differences.slice(0, finds)
    .forEach((d) => hunt.found.add(d.id));
  hunt.score = score;
  hunt.combo = 3;
  hunt.bestCombo = 5;
  frozenClock = clock;
  for (let i = 0; i < levelIndex; i++) clearedScenes.add(i);
  if (remaining(hunt) === 0) {
    hunt.cleared = true;
    hunt.running = false;
    clearedScenes.add(levelIndex);
    hunt.message = "Every difference found!";
  } else {
    hunt.message = hunt.level.differences[finds - 1].label + "!";
  }
  if (shot === "cover") {
    magnifierOn = true;
    lens = { panel: 1, x: 408, y: 362, seen: true };
  }
}
stageShot();

function nowSeconds() {
  return performance.now() / 1000;
}

function tickClock() {
  if (frozenClock !== null) {
    hunt.elapsed = frozenClock;
    return;
  }
  if (hunt.running) hunt.elapsed = nowSeconds() - startedAt;
}

function formatClock(total) {
  const s = Math.floor(total);
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}

function changedSetFor(panel) {
  // Blink-compare: while held, the changed panel shows the
  // original picture so the eye can flick between the two.
  if (panel === 0 || blinkOn) return new Set();
  return new Set(hunt.level.differences.map((d) => d.id));
}

function drawFoundRings(now) {
  for (const diff of hunt.level.differences) {
    if (!hunt.found.has(diff.id)) continue;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, diff.r * 0.96, 0, Math.PI * 2);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 10;
    ctx.stroke();
    ctx.strokeStyle = "#1d9e57";
    ctx.lineWidth = 6;
    ctx.stroke();
    circle(ctx, diff.x + diff.r * 0.58, diff.y - diff.r * 0.58,
           13, "#1d9e57");
    line(ctx, diff.x + diff.r * 0.58 - 6, diff.y - diff.r * 0.58,
         diff.x + diff.r * 0.58 - 1, diff.y - diff.r * 0.58 + 5,
         "#ffffff", 3.4);
    line(ctx, diff.x + diff.r * 0.58 - 1, diff.y - diff.r * 0.58 + 5,
         diff.x + diff.r * 0.58 + 7, diff.y - diff.r * 0.58 - 6,
         "#ffffff", 3.4);
  }
  if (hunt.hintId && now < hunt.hintUntil) {
    const diff = hunt.level.differences
      .find((d) => d.id === hunt.hintId);
    if (diff) {
      const pulse = 1 + Math.sin(now * 9) * 0.14;
      ctx.beginPath();
      ctx.arc(diff.x, diff.y, diff.r * pulse, 0, Math.PI * 2);
      ctx.strokeStyle = "#ffb703";
      ctx.lineWidth = 5;
      ctx.setLineDash([12, 9]);
      ctx.stroke();
      ctx.setLineDash([]);
      star(ctx, diff.x, diff.y - diff.r - 14, 13, "#ffb703");
    }
  }
  for (const pop of pops) {
    const age = now - pop.at;
    if (age > 0.55) continue;
    ctx.beginPath();
    ctx.arc(pop.x, pop.y, 18 + age * 130, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(29,158,87,${0.85 - age * 1.4})`;
    ctx.lineWidth = 6;
    ctx.stroke();
  }
}

function drawPanel(originX, panel, now) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(originX, PANEL_Y, PANEL_W, PANEL_H, 16);
  ctx.clip();
  ctx.translate(originX, PANEL_Y);
  PAINTERS[hunt.level.id](ctx, changedSetFor(panel));
  drawFoundRings(now);
  ctx.restore();
  ctx.beginPath();
  ctx.roundRect(originX, PANEL_Y, PANEL_W, PANEL_H, 16);
  ctx.strokeStyle = blinkOn && panel === 1 ? "#ffb703" : "#0d2b2e";
  ctx.lineWidth = 5;
  ctx.stroke();
}

// The magnifier: a brass-ringed lens that repaints the panel
// under the pointer at 1.9x, found rings included, so small
// changes can be inspected without losing your place.
function drawLens(now) {
  if (!magnifierOn || hunt.cleared) return;
  const originX = lens.panel === 0 ? LEFT_X : RIGHT_X;
  const cx = originX + lens.x;
  const cy = PANEL_Y + lens.y;
  const R = 96;
  const zoom = 1.9;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = "#123a3d";
  ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
  ctx.translate(cx, cy);
  ctx.scale(zoom, zoom);
  ctx.translate(-lens.x, -lens.y);
  PAINTERS[hunt.level.id](ctx, changedSetFor(lens.panel));
  drawFoundRings(now);
  ctx.restore();
  // Glass sheen, brass ring and handle.
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.strokeStyle = "#3b2a20";
  ctx.lineWidth = 13;
  ctx.stroke();
  ctx.strokeStyle = "#e9c46a";
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx - R * 0.36, cy - R * 0.42, R * 0.42,
          Math.PI * 0.9, Math.PI * 1.45);
  ctx.strokeStyle = "rgba(255,255,255,0.75)";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.stroke();
  const hx = cx + R * 0.72;
  const hy = cy + R * 0.72;
  line(ctx, hx, hy, hx + 52, hy + 52, "#3b2a20", 21);
  line(ctx, hx, hy, hx + 52, hy + 52, "#8a5527", 14);
  box(ctx, cx - 34, cy + R - 16, 68, 28, "rgba(13,43,46,0.88)", 14);
  text(ctx, "1.9×", cx, cy + R - 1, 18, "#ffd166");
}

function toolPill(x, label, active) {
  box(ctx, x, 34, 118, 34, active ? "#ffd166" : "#1f5c61", 17);
  text(ctx, label, x + 59, 52, 16, active ? "#3b2a20" : "#d8f3dc");
}

function drawHud(now) {
  // Header band.
  ctx.fillStyle = "#17494d";
  ctx.fillRect(0, 0, 1280, 116);
  text(ctx, "THE CLOCKMAKER'S OWL", 24, 28, 26, "#ffe9a8", "left");
  text(ctx, `Grand Tour · 6 scenes · ${TOTAL_DIFFS} differences`,
       24, 56, 18, "#bfe3dd", "left", "italic");
  // Hints and the scene's difficulty tier, under the subtitle.
  text(ctx, "HINTS (H)", 24, 78, 14, "#bfe3dd", "left");
  for (let i = 0; i < hunt.level.hints; i++) {
    star(ctx, 108 + i * 28, 78, 11,
         i < hunt.hintsLeft ? "#ffb703" : "#3d6b6f");
  }
  text(ctx, `${hunt.level.title} · ${hunt.level.tier}`,
       196, 78, 16, "#ffd166", "left");
  // Six level tabs across the header's foot.
  LEVELS.forEach((level, i) => {
    const x = TAB_X0 + i * (TAB_W + TAB_GAP);
    const active = i === hunt.levelIndex;
    box(ctx, x, TAB_Y, TAB_W, 26, active ? "#ffd166" : "#1f5c61", 13);
    const done = clearedScenes.has(i) && !active ? " ✓" : "";
    text(ctx, `${level.tab} · ${level.tier}${done}`,
         x + TAB_W / 2, TAB_Y + 14, 15.5,
         active ? "#3b2a20" : "#d8f3dc");
  });
  // The counter: how many differences remain, impossible to miss.
  const left = remaining(hunt);
  box(ctx, 512, 6, 256, 74, "#fff8e7", 16);
  text(ctx, String(left), 584, 44, 56, "#a63d40");
  text(ctx, "TO FIND", 682, 30, 24, "#3b2a20");
  text(ctx, `${hunt.found.size} of ${hunt.level.differences.length} found`,
       682, 58, 17, "#7f5539");
  // Score and clock.
  text(ctx, "SCORE", 836, 22, 15, "#bfe3dd");
  text(ctx, String(campaignScore + hunt.score), 836, 50, 34,
       "#ffffff");
  const overPar = clockSeconds(hunt) > hunt.level.parSeconds;
  text(ctx, "TIME", 946, 22, 15, "#bfe3dd");
  text(ctx, formatClock(clockSeconds(hunt)), 946, 50, 34,
       overPar ? "#ffb703" : "#ffffff");
  text(ctx, `par ${formatClock(hunt.level.parSeconds)}`, 946, 72,
       14, "#bfe3dd");
  // Tool pills: magnifier toggle and blink-compare hold.
  toolPill(1010, "LENS (M)", magnifierOn);
  toolPill(1140, "BLINK (B)", blinkOn);
  if (hunt.combo >= 2 && hunt.running) {
    box(ctx, 784, 64, 118, 28, "#a63d40", 14);
    text(ctx, `COMBO x${hunt.combo}`, 843, 79, 16, "#ffffff");
  }
  // Footer: campaign strip, message line and controls.
  ctx.fillStyle = "#17494d";
  ctx.fillRect(0, 700, 1280, 100);
  LEVELS.forEach((level, i) => {
    const x = TAB_X0 + i * (TAB_W + TAB_GAP);
    const active = i === hunt.levelIndex;
    const done = clearedScenes.has(i);
    box(ctx, x, 706, TAB_W, 26,
        done ? "#1d9e57" : active ? "#ffd166" : "#1f5c61", 13);
    const label = done
      ? `${level.tab} ✓ ${level.differences.length}/${level.differences.length}`
      : active
        ? `${level.tab} ${hunt.found.size}/${level.differences.length}`
        : `${level.tab} · ${level.differences.length}`;
    text(ctx, label, x + TAB_W / 2, 720, 15,
         done ? "#ffffff" : active ? "#3b2a20" : "#d8f3dc");
  });
  text(ctx, hunt.message, 640, 756, 26, "#ffe9a8");
  text(ctx,
    "Click either picture · M magnifier lens · hold B blink-compare · " +
    "H hint · Arrows + Enter · 1–6 choose scene · R restart",
    640, 786, 17, "#bfe3dd");
  // Panel labels.
  box(ctx, LEFT_X + 14, PANEL_Y + 12, 118, 32, "rgba(13,43,46,0.82)", 16);
  text(ctx, "ORIGINAL", LEFT_X + 73, PANEL_Y + 29, 17, "#ffffff");
  box(ctx, RIGHT_X + 14, PANEL_Y + 12, 150, 32, "rgba(13,43,46,0.82)", 16);
  text(ctx, blinkOn ? "BLINK: ORIGINAL" : "CHANGED",
       RIGHT_X + 89, PANEL_Y + 29, 16, blinkOn ? "#ffb703" : "#ffd166");
}

function drawCleared() {
  if (!hunt.cleared) return;
  const isLast = hunt.levelIndex === LEVELS.length - 1;
  box(ctx, 340, 300, 600, 208, "rgba(255,248,231,0.97)", 22);
  ctx.beginPath();
  ctx.roundRect(340, 300, 600, 208, 22);
  ctx.strokeStyle = "#a63d40";
  ctx.lineWidth = 5;
  ctx.stroke();
  text(ctx, isLast ? "GRAND TOUR COMPLETE!" : "SCENE CLEAR!",
       640, 348, 40, "#a63d40");
  const stars = starsFor(hunt);
  for (let i = 0; i < 3; i++) {
    star(ctx, 584 + i * 56, 402, 24,
         i < stars ? "#ffb703" : "#e8dcc3");
  }
  text(ctx,
    `${hunt.level.differences.length} differences · ` +
    `${formatClock(clockSeconds(hunt))} · ${hunt.misses} misses · ` +
    `best combo x${Math.max(hunt.bestCombo, 1)}`,
    640, 446, 22, "#3b2a20");
  text(ctx,
    isLast
      ? `${TOTAL_DIFFS} differences across 6 scenes · score ${campaignScore + hunt.score}`
      : "Press Enter for the next scene",
    640, 480, 21, "#7f5539", "center", "italic");
}

function drawReticle() {
  if (!reticle.on || hunt.cleared) return;
  const ox = reticle.panel === 0 ? LEFT_X : RIGHT_X;
  const x = ox + reticle.x;
  const y = PANEL_Y + reticle.y;
  ctx.beginPath();
  ctx.arc(x, y, 26, 0, Math.PI * 2);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.strokeStyle = "#e63946";
  ctx.lineWidth = 4;
  ctx.stroke();
  line(ctx, x - 38, y, x - 14, y, "#e63946", 4);
  line(ctx, x + 14, y, x + 38, y, "#e63946", 4);
  line(ctx, x, y - 38, x, y - 14, "#e63946", 4);
  line(ctx, x, y + 14, x, y + 38, "#e63946", 4);
}

function frame() {
  const now = nowSeconds();
  tickClock();
  pops = pops.filter((p) => now - p.at < 0.6);
  ctx.fillStyle = "#123a3d";
  ctx.fillRect(0, 0, 1280, 800);
  ctx.save();
  if (now < shakeUntil) {
    ctx.translate(Math.sin(now * 90) * 5, 0);
  }
  drawPanel(LEFT_X, 0, now);
  drawPanel(RIGHT_X, 1, now);
  ctx.restore();
  drawHud(now);
  drawLens(now);
  drawReticle();
  drawCleared();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

function startLevel(index) {
  if (hunt.cleared) campaignScore += hunt.score;
  hunt = newHunt(index);
  pops = [];
  frozenClock = null;
  startedAt = nowSeconds();
}

function attempt(x, y) {
  const result = markAt(hunt, x, y, nowSeconds());
  if (result === "found") {
    pops.push({ x, y, at: nowSeconds() });
    chimeFind(hunt.combo);
    if (hunt.cleared) {
      clearedScenes.add(hunt.levelIndex);
      fanfareClear();
    }
  } else if (result === "miss") {
    shakeUntil = nowSeconds() + 0.32;
    thudMiss();
  }
  return result;
}

function pointerPos(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (1280 / rect.width),
    y: (event.clientY - rect.top) * (800 / rect.height),
  };
}

function trackLens(x, y) {
  for (const [panel, ox] of [[0, LEFT_X], [1, RIGHT_X]]) {
    if (x >= ox && x <= ox + PANEL_W &&
        y >= PANEL_Y && y <= PANEL_Y + PANEL_H) {
      lens = { panel, x: x - ox, y: y - PANEL_Y, seen: true };
      return true;
    }
  }
  return false;
}

canvas.addEventListener("pointermove", (event) => {
  const { x, y } = pointerPos(event);
  trackLens(x, y);
});

canvas.addEventListener("pointerdown", (event) => {
  const { x, y } = pointerPos(event);
  // Tool pills: lens toggles, blink holds while pressed.
  if (y >= 34 && y <= 68 && x >= 1010 && x <= 1128) {
    magnifierOn = !magnifierOn;
    return;
  }
  if (y >= 34 && y <= 68 && x >= 1140 && x <= 1258) {
    blinkOn = true;
    return;
  }
  // Level tabs.
  if (y >= TAB_Y && y <= TAB_Y + 26) {
    LEVELS.forEach((level, i) => {
      const tx = TAB_X0 + i * (TAB_W + TAB_GAP);
      if (x >= tx && x <= tx + TAB_W) startLevel(i);
    });
    return;
  }
  if (hunt.cleared) {
    if (hunt.levelIndex < LEVELS.length - 1) {
      startLevel(hunt.levelIndex + 1);
    }
    return;
  }
  trackLens(x, y);
  for (const ox of [LEFT_X, RIGHT_X]) {
    if (x >= ox && x <= ox + PANEL_W &&
        y >= PANEL_Y && y <= PANEL_Y + PANEL_H) {
      attempt(x - ox, y - PANEL_Y);
      return;
    }
  }
});

window.addEventListener("pointerup", () => {
  blinkOn = false;
});

window.addEventListener("keydown", (event) => {
  const step = event.shiftKey ? 42 : 16;
  const key = event.key;
  if (key === "b" || key === "B") {
    blinkOn = true;
  } else if (key === "m" || key === "M") {
    magnifierOn = !magnifierOn;
    if (magnifierOn && !lens.seen) {
      lens = { panel: reticle.panel, x: reticle.x,
               y: reticle.y, seen: true };
    }
  } else if (key === "ArrowLeft") {
    reticle.on = true;
    reticle.x -= step;
    if (reticle.x < 0 && reticle.panel === 1) {
      reticle.panel = 0;
      reticle.x = PANEL_W + reticle.x;
    }
    reticle.x = Math.max(0, reticle.x);
    lens = { panel: reticle.panel, x: reticle.x,
             y: reticle.y, seen: true };
  } else if (key === "ArrowRight") {
    reticle.on = true;
    reticle.x += step;
    if (reticle.x > PANEL_W && reticle.panel === 0) {
      reticle.panel = 1;
      reticle.x -= PANEL_W;
    }
    reticle.x = Math.min(PANEL_W, reticle.x);
    lens = { panel: reticle.panel, x: reticle.x,
             y: reticle.y, seen: true };
  } else if (key === "ArrowUp") {
    reticle.on = true;
    reticle.y = Math.max(0, reticle.y - step);
    lens = { panel: reticle.panel, x: reticle.x,
             y: reticle.y, seen: true };
  } else if (key === "ArrowDown") {
    reticle.on = true;
    reticle.y = Math.min(PANEL_H, reticle.y + step);
    lens = { panel: reticle.panel, x: reticle.x,
             y: reticle.y, seen: true };
  } else if (key === "Enter" || key === " ") {
    if (hunt.cleared) {
      if (hunt.levelIndex < LEVELS.length - 1) {
        startLevel(hunt.levelIndex + 1);
      }
    } else if (reticle.on) {
      attempt(reticle.x, reticle.y);
    }
  } else if (key === "h" || key === "H") {
    if (spendHint(hunt, nowSeconds())) sparkleHint();
  } else if (key === "r" || key === "R") {
    startLevel(hunt.levelIndex);
  } else if (["1", "2", "3", "4", "5", "6"].includes(key)) {
    startLevel(Number(key) - 1);
  } else {
    return;
  }
  event.preventDefault();
});

window.addEventListener("keyup", (event) => {
  if (event.key === "b" || event.key === "B") blinkOn = false;
});

// Playtest hook: lets a headless driver verify finds, misses,
// clears and both tools against the real rules without guessing
// pixel positions.
window.__spotdiff = {
  hunt: () => hunt,
  attempt,
  startLevel,
  remaining: () => remaining(hunt),
  magnifier: () => magnifierOn,
  blink: () => blinkOn,
  setLens: (panel, x, y) => {
    lens = { panel, x, y, seen: true };
  },
  toggleMagnifier: () => { magnifierOn = !magnifierOn; },
  setBlink: (on) => { blinkOn = Boolean(on); },
  totalDiffs: TOTAL_DIFFS,
  levels: LEVELS.length,
};
