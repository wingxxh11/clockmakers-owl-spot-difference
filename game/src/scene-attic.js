// scene-attic.js — Level 1 painter: the clockmaker's attic.
// Professor Hoot the owl sits centre-frame in both panels; the
// `changed` set names which planted differences this panel shows.

import { INK, box, circle, ellipse, flame, gear, leaf, line,
         seeded, shape, star, text } from "./paint-kit.js";

export function paintAttic(ctx, changed) {
  const has = (id) => changed.has(id);
  const rand = seeded(7);

  // Wall, wainscot and plank floor.
  ctx.fillStyle = "#f2d8a7";
  ctx.fillRect(0, 0, 596, 560);
  ctx.fillStyle = "#e8c48c";
  for (let x = 0; x < 596; x += 74) ctx.fillRect(x, 0, 3, 440);
  ctx.fillStyle = "#b5763f";
  ctx.fillRect(0, 440, 596, 120);
  ctx.strokeStyle = "#8a5527";
  ctx.lineWidth = 3;
  for (let y = 462; y < 560; y += 24) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(596, y); ctx.stroke();
  }
  line(ctx, 0, 440, 596, 440, INK, 4);

  // Rug under the bench — stripe colour is a difference.
  ellipse(ctx, 298, 530, 190, 30, "#a63d40");
  ellipse(ctx, 298, 530, 150, 21, has("rug") ? "#2a9d8f" : "#e9c46a");
  ellipse(ctx, 298, 530, 104, 13, "#a63d40");

  // Round window, moon phase is a difference.
  circle(ctx, 112, 108, 64, "#264653");
  for (let i = 0; i < 14; i++) {
    star(ctx, 62 + rand() * 100, 56 + rand() * 104, 4, "#ffe9a8");
  }
  circle(ctx, 96, 96, 24, "#f6e7c8");
  if (has("moon")) circle(ctx, 110, 88, 21, "#264653", 0);
  circle(ctx, 112, 108, 64, null, 7);
  line(ctx, 48, 108, 176, 108, INK, 5);
  line(ctx, 112, 44, 112, 172, INK, 5);
  shape(ctx, "#a63d40", (c) => {
    c.moveTo(40, 34); c.quadraticCurveTo(76, 90, 52, 168);
    c.quadraticCurveTo(30, 100, 40, 34);
  });
  shape(ctx, "#a63d40", (c) => {
    c.moveTo(184, 34); c.quadraticCurveTo(148, 90, 172, 168);
    c.quadraticCurveTo(194, 100, 184, 34);
  });

  // Wall clock — hand positions are a difference.
  circle(ctx, 470, 105, 56, "#fff8e7", 6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, 470 + Math.cos(a) * 44, 105 + Math.sin(a) * 44,
         470 + Math.cos(a) * 51, 105 + Math.sin(a) * 51, INK, 4);
  }
  const hourA = has("clock") ? 2.6 : -0.9;
  const minA = has("clock") ? 0.5 : -2.2;
  line(ctx, 470, 105, 470 + Math.cos(hourA) * 30,
       105 + Math.sin(hourA) * 30, INK, 7);
  line(ctx, 470, 105, 470 + Math.cos(minA) * 42,
       105 + Math.sin(minA) * 42, "#a63d40", 5);
  circle(ctx, 470, 105, 6, "#e9c46a");

  // Hanging lanterns (decoys, same in both panels).
  for (const lx of [252, 356]) {
    line(ctx, lx, 0, lx, 40, INK, 3);
    box(ctx, lx - 15, 40, 30, 38, "#ffd166", 6);
    flame(ctx, lx, 62, 0.8);
  }

  // Left shelf: books (one green book can vanish) and a plant
  // that can grow a leaf.
  box(ctx, 18, 244, 196, 12, "#8a5527");
  const bookCols = ["#a63d40", "#2a9d8f", "#457b9d", "#e9c46a",
                    "#7f5539", "#606c38"];
  bookCols.forEach((col, i) => {
    if (has("book") && i === 1) return;
    box(ctx, 34 + i * 20, 196 + (i % 3) * 4, 17, 48 - (i % 3) * 4, col, 2);
  });
  box(ctx, 146, 222, 34, 24, "#bc6c25", 3);
  const leaves = has("plant") ? 6 : 5;
  for (let i = 0; i < leaves; i++) {
    leaf(ctx, 163, 222, 34, -2.6 + i * 0.55, "#606c38");
  }

  // Portrait of an ancestor — a hat can appear.
  box(ctx, 26, 316, 96, 104, "#7f5539", 4);
  box(ctx, 36, 326, 76, 84, "#dfe7dd", 2);
  circle(ctx, 74, 362, 22, "#e8b48c");
  ellipse(ctx, 74, 398, 26, 14, "#264653");
  circle(ctx, 66, 358, 3, INK, 0);
  circle(ctx, 82, 358, 3, INK, 0);
  if (has("portrait")) {
    ellipse(ctx, 74, 342, 30, 8, "#a63d40");
    box(ctx, 56, 316, 36, 28, "#a63d40", 3);
  }

  // Right shelves: shelf cat, candles, jar of stars.
  box(ctx, 392, 196, 188, 12, "#8a5527");
  box(ctx, 392, 356, 188, 12, "#8a5527");
  if (!has("cat")) {
    ellipse(ctx, 446, 178, 34, 20, "#495057");
    circle(ctx, 420, 162, 16, "#495057");
    shape(ctx, "#495057", (c) => {
      c.moveTo(408, 152); c.lineTo(404, 134); c.lineTo(418, 146);
    });
    shape(ctx, "#495057", (c) => {
      c.moveTo(424, 148); c.lineTo(428, 132); c.lineTo(436, 148);
    });
    circle(ctx, 415, 160, 2.6, "#ffd166", 0);
    circle(ctx, 427, 160, 2.6, "#ffd166", 0);
    ctx.beginPath();
    ctx.arc(482, 182, 16, -0.4, 2.2);
    ctx.strokeStyle = "#495057"; ctx.lineWidth = 8; ctx.stroke();
  }
  for (let i = 0; i < 4; i++) {
    box(ctx, 500 + i * 20, 158 + (i % 2) * 8, 15, 38 - (i % 2) * 8,
        ["#457b9d", "#a63d40", "#e9c46a", "#606c38"][i], 2);
  }
  // Candles on a mid ledge; the tall one can go out.
  box(ctx, 478, 286, 104, 10, "#8a5527");
  box(ctx, 510, 250, 22, 38, "#fff3d6", 3);
  if (!has("candle")) flame(ctx, 521, 240, 1.1);
  else line(ctx, 521, 250, 521, 238, INK, 3);
  box(ctx, 548, 262, 18, 26, "#ffe3ec", 3);
  flame(ctx, 557, 254, 0.85);
  // Jar of stars; its fill can drain.
  box(ctx, 528, 300, 48, 58, "#cfe8ef", 8);
  const fillTop = has("jar") ? 338 : 312;
  ctx.fillStyle = "#ffd166";
  ctx.fillRect(533, fillTop, 38, 353 - fillTop);
  for (let i = 0; i < 5; i++) {
    star(ctx, 540 + rand() * 26, fillTop + 8 + rand() * 26, 5, "#fff3b0");
  }
  box(ctx, 524, 292, 56, 12, "#a63d40", 4);
  // Teapot and cups decoys on the lower shelf.
  ellipse(ctx, 448, 336, 30, 22, "#2a9d8f");
  circle(ctx, 448, 314, 7, "#2a9d8f");
  shape(ctx, "#2a9d8f", (c) => {
    c.moveTo(474, 330); c.lineTo(496, 318); c.lineTo(478, 344);
  });

  // Workbench with a gear that can lose a tooth, and a brass key
  // that can vanish from its hook.
  box(ctx, 128, 448, 340, 16, "#8a5527");
  box(ctx, 146, 464, 16, 62, "#7f5539");
  box(ctx, 434, 464, 16, 62, "#7f5539");
  gear(ctx, 178, 476, 30, 9, "#e9c46a", has("gear") ? 2 : -1);
  gear(ctx, 246, 428, 20, 8, "#bc6c25");
  gear(ctx, 352, 424, 16, 8, "#457b9d");
  box(ctx, 286, 414, 44, 34, "#a63d40", 4);
  text(ctx, "XII", 308, 432, 17, "#fff8e7");
  if (!has("key")) {
    circle(ctx, 410, 442, 11, null, 5);
    line(ctx, 410, 453, 410, 482, "#e9c46a", 7);
    line(ctx, 410, 470, 424, 470, "#e9c46a", 6);
    line(ctx, 410, 482, 422, 482, "#e9c46a", 6);
  }
  line(ctx, 410, 448, 410, 430, INK, 3);
  circle(ctx, 410, 428, 4, INK, 0);

  // Professor Hoot, centre-frame on his perch. Bow tie colour is
  // a difference; everything else about him never changes.
  line(ctx, 196, 414, 400, 414, "#7f5539", 12);
  ellipse(ctx, 298, 318, 82, 96, "#8a5a33");
  ellipse(ctx, 298, 344, 56, 66, "#f2d8a7");
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 3; col++) {
      ctx.beginPath();
      ctx.arc(268 + col * 30, 318 + row * 26, 11, 0.15, Math.PI - 0.15);
      ctx.strokeStyle = "#c89b62"; ctx.lineWidth = 3; ctx.stroke();
    }
  }
  ellipse(ctx, 224, 322, 26, 62, "#75502c", 0.35);
  ellipse(ctx, 372, 322, 26, 62, "#75502c", -0.35);
  shape(ctx, "#75502c", (c) => {
    c.moveTo(238, 238); c.lineTo(228, 196); c.lineTo(268, 224);
  });
  shape(ctx, "#75502c", (c) => {
    c.moveTo(358, 238); c.lineTo(368, 196); c.lineTo(328, 224);
  });
  circle(ctx, 268, 268, 27, "#fff8e7");
  circle(ctx, 328, 268, 27, "#fff8e7");
  circle(ctx, 268, 270, 12, INK, 0);
  circle(ctx, 328, 270, 12, INK, 0);
  circle(ctx, 272, 265, 4, "#ffffff", 0);
  circle(ctx, 332, 265, 4, "#ffffff", 0);
  shape(ctx, "#e76f51", (c) => {
    c.moveTo(284, 292); c.lineTo(312, 292); c.lineTo(298, 310);
  });
  const bow = has("bowtie") ? "#e63946" : "#2a9d8f";
  shape(ctx, bow, (c) => {
    c.moveTo(298, 356); c.lineTo(262, 340); c.lineTo(262, 372);
  });
  shape(ctx, bow, (c) => {
    c.moveTo(298, 356); c.lineTo(334, 340); c.lineTo(334, 372);
  });
  circle(ctx, 298, 356, 9, bow);
  line(ctx, 272, 408, 272, 420, "#e76f51", 6);
  line(ctx, 324, 408, 324, 420, "#e76f51", 6);

  // Scattered screws and a pocket watch decoy on the bench.
  for (let i = 0; i < 8; i++) {
    circle(ctx, 150 + rand() * 300, 452 + rand() * 8, 3, "#adb5bd", 1);
  }
  circle(ctx, 96, 470, 24, "#e9c46a");
  circle(ctx, 96, 470, 18, "#fff8e7");
  line(ctx, 96, 470, 96, 456, INK, 3);
  line(ctx, 96, 470, 107, 476, INK, 3);
}
