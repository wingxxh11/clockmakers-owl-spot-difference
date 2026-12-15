// hunt-main.js — frame, HUD and input for The Clockmaker's Owl.
// Two near-identical pictures sit side by side; found differences
// ring in green on BOTH panels, the counter of how many remain
// sits big at top centre, and level tabs, score, clock and hints
// stay visible so the whole hunt reads at a glance.

import { LEVELS, PANEL_H, PANEL_W } from "./levels.js";
import { paintAttic } from "./scene-attic.js";
import { paintHarbor } from "./scene-harbor.js";
import { paintGarden } from "./scene-garden.js";
import { box, circle, line, star, text } from "./paint-kit.js";
import { clockSeconds, markAt, newHunt, remaining, spendHint,
         starsFor } from "./state.js";
import { chimeFind, fanfareClear, sparkleHint, thudMiss }
  from "./audio.js";

const PAINTERS = { attic: paintAttic, harbor: paintHarbor,
                   garden: paintGarden };
const LEFT_X = 24;
const RIGHT_X = 660;
const PANEL_Y = 128;
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let hunt = newHunt(0);
let campaignScore = 0;
let reticle = { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2, on: false };
let shakeUntil = 0;
let pops = [];
let startedAt = performance.now() / 1000;
let frozenClock = null;

const params = new URLSearchParams(location.search);
const shot = params.get("shot");

// Screenshot staging: ?shot=cover|harbor|garden|complete freezes a
// mid-hunt frame with real finds ringed and several still unfound.
function stageShot() {
  const plans = {
    cover: [0, 5, 96, 1250],
    harbor: [1, 4, 118, 980],
    garden: [2, 6, 141, 1640],
    complete: [0, 12, 132, 2380],
  };
  const plan = plans[shot];
  if (!plan) return;
  const [levelIndex, finds, clock, score] = plan;
  hunt = newHunt(levelIndex);
  hunt.level.differences.slice(0, finds)
    .forEach((d) => hunt.found.add(d.id));
  hunt.score = score;
  hunt.bestCombo = 4;
  frozenClock = clock;
  if (remaining(hunt) === 0) {
    hunt.cleared = true;
    hunt.running = false;
    hunt.message = "Every difference found!";
  } else {
    hunt.message = hunt.level.differences[finds - 1].label + "!";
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

function drawPanel(originX, changed, now) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(originX, PANEL_Y, PANEL_W, PANEL_H, 16);
  ctx.clip();
  ctx.translate(originX, PANEL_Y);
  PAINTERS[hunt.level.id](ctx, changed);
  // Found markers ring the same spot on both pictures.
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
  // A spent hint sparkles around one unfound difference.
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
  // Expanding pop rings where the last finds landed.
  for (const pop of pops) {
    const age = now - pop.at;
    if (age > 0.55) continue;
    ctx.beginPath();
    ctx.arc(pop.x, pop.y, 18 + age * 130, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(29,158,87,${0.85 - age * 1.4})`;
    ctx.lineWidth = 6;
    ctx.stroke();
  }
  ctx.restore();
  ctx.beginPath();
  ctx.roundRect(originX, PANEL_Y, PANEL_W, PANEL_H, 16);
  ctx.strokeStyle = "#0d2b2e";
  ctx.lineWidth = 5;
  ctx.stroke();
}

function drawHud(now) {
  // Header band.
  ctx.fillStyle = "#17494d";
  ctx.fillRect(0, 0, 1280, 116);
  text(ctx, "THE CLOCKMAKER'S OWL", 24, 34, 27, "#ffe9a8", "left");
  text(ctx, "spot the difference", 24, 66, 19, "#bfe3dd", "left",
       "italic");
  // Level tabs, kept clear of the counter card.
  const tabLabels = ["1 · Attic", "2 · Harbor", "3 · Garden"];
  LEVELS.forEach((level, i) => {
    const x = 24 + i * 158;
    const active = i === hunt.levelIndex;
    box(ctx, x, 84, 148, 26, active ? "#ffd166" : "#1f5c61", 13);
    text(ctx, tabLabels[i], x + 74, 98, 16,
         active ? "#3b2a20" : "#d8f3dc");
  });
  // The counter: how many differences remain, impossible to miss.
  const left = remaining(hunt);
  box(ctx, 512, 10, 256, 96, "#fff8e7", 16);
  text(ctx, String(left), 592, 52, 62, "#a63d40");
  text(ctx, left === 1 ? "TO FIND" : "TO FIND", 688, 40, 25,
       "#3b2a20");
  text(ctx, `${hunt.found.size} of ${hunt.level.differences.length} found`,
       688, 72, 18, "#7f5539");
  // Progress pips under the counter.
  hunt.level.differences.forEach((diff, i) => {
    const px = 640 - (hunt.level.differences.length - 1) * 9
      + i * 18;
    circle(ctx, px, 98, 6.5,
           hunt.found.has(diff.id) ? "#1d9e57" : "#e8dcc3", 2);
  });
  // Score, clock, hints, combo on the right.
  text(ctx, "SCORE", 1012, 26, 16, "#bfe3dd");
  text(ctx, String(campaignScore + hunt.score), 1012, 56, 38,
       "#ffffff");
  const overPar = clockSeconds(hunt) > hunt.level.parSeconds;
  text(ctx, "TIME", 1146, 26, 16, "#bfe3dd");
  text(ctx, formatClock(clockSeconds(hunt)), 1146, 56, 38,
       overPar ? "#ffb703" : "#ffffff");
  text(ctx, `par ${formatClock(hunt.level.parSeconds)}`, 1146, 86,
       15, "#bfe3dd");
  text(ctx, "HINTS (H)", 402, 26, 15, "#bfe3dd", "left");
  for (let i = 0; i < hunt.level.hints; i++) {
    star(ctx, 416 + i * 34, 56, 14,
         i < hunt.hintsLeft ? "#ffb703" : "#3d6b6f");
  }
  if (hunt.combo >= 2 && hunt.running) {
    box(ctx, 836, 76, 118, 30, "#a63d40", 15);
    text(ctx, `COMBO x${hunt.combo}`, 895, 92, 17, "#ffffff");
  }
  // Footer: message line and controls.
  ctx.fillStyle = "#17494d";
  ctx.fillRect(0, 700, 1280, 100);
  text(ctx, hunt.message, 640, 732, 27, "#ffe9a8");
  text(ctx,
    "Click either picture to mark a difference · " +
    "Arrows + Enter mark by keyboard · H hint · R restart · " +
    "1/2/3 choose scene",
    640, 770, 19, "#bfe3dd");
  // Panel labels.
  box(ctx, LEFT_X + 14, PANEL_Y + 12, 118, 32, "rgba(13,43,46,0.82)", 16);
  text(ctx, "ORIGINAL", LEFT_X + 73, PANEL_Y + 29, 17, "#ffffff");
  box(ctx, RIGHT_X + 14, PANEL_Y + 12, 118, 32, "rgba(13,43,46,0.82)", 16);
  text(ctx, "CHANGED", RIGHT_X + 73, PANEL_Y + 29, 17, "#ffd166");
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
  text(ctx, isLast ? "CAMPAIGN COMPLETE!" : "SCENE CLEAR!",
       640, 348, 42, "#a63d40");
  const stars = starsFor(hunt);
  for (let i = 0; i < 3; i++) {
    star(ctx, 584 + i * 56, 402, 24,
         i < stars ? "#ffb703" : "#e8dcc3");
  }
  text(ctx,
    `${formatClock(clockSeconds(hunt))} · ${hunt.misses} misses · ` +
    `best combo x${Math.max(hunt.bestCombo, 1)} · ` +
    `score ${campaignScore + hunt.score}`,
    640, 446, 22, "#3b2a20");
  text(ctx,
    isLast ? "Press 1 to play the attic again"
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
  const allChanged = new Set(
    hunt.level.differences.map((d) => d.id));
  drawPanel(LEFT_X, new Set(), now);
  drawPanel(RIGHT_X, allChanged, now);
  ctx.restore();
  drawHud(now);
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
    if (hunt.cleared) fanfareClear();
  } else if (result === "miss") {
    shakeUntil = nowSeconds() + 0.32;
    thudMiss();
  }
  return result;
}

canvas.addEventListener("pointerdown", (event) => {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * (1280 / rect.width);
  const y = (event.clientY - rect.top) * (800 / rect.height);
  // Level tabs.
  if (y >= 84 && y <= 110) {
    LEVELS.forEach((level, i) => {
      const tx = 24 + i * 158;
      if (x >= tx && x <= tx + 148) startLevel(i);
    });
    return;
  }
  if (hunt.cleared) {
    if (hunt.levelIndex < LEVELS.length - 1) {
      startLevel(hunt.levelIndex + 1);
    }
    return;
  }
  for (const ox of [LEFT_X, RIGHT_X]) {
    if (x >= ox && x <= ox + PANEL_W &&
        y >= PANEL_Y && y <= PANEL_Y + PANEL_H) {
      attempt(x - ox, y - PANEL_Y);
      return;
    }
  }
});

window.addEventListener("keydown", (event) => {
  const step = event.shiftKey ? 42 : 16;
  const key = event.key;
  if (key === "ArrowLeft") {
    reticle.on = true;
    reticle.x -= step;
    if (reticle.x < 0 && reticle.panel === 1) {
      reticle.panel = 0;
      reticle.x = PANEL_W + reticle.x;
    }
    reticle.x = Math.max(0, reticle.x);
  } else if (key === "ArrowRight") {
    reticle.on = true;
    reticle.x += step;
    if (reticle.x > PANEL_W && reticle.panel === 0) {
      reticle.panel = 1;
      reticle.x -= PANEL_W;
    }
    reticle.x = Math.min(PANEL_W, reticle.x);
  } else if (key === "ArrowUp") {
    reticle.on = true;
    reticle.y = Math.max(0, reticle.y - step);
  } else if (key === "ArrowDown") {
    reticle.on = true;
    reticle.y = Math.min(PANEL_H, reticle.y + step);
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
  } else if (["1", "2", "3"].includes(key)) {
    startLevel(Number(key) - 1);
  } else {
    return;
  }
  event.preventDefault();
});

// Playtest hook: lets a headless driver verify finds, misses and
// clears against the real rules without guessing pixel positions.
window.__spotdiff = {
  hunt: () => hunt,
  attempt,
  startLevel,
  remaining: () => remaining(hunt),
};
