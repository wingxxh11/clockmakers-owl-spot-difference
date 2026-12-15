// scene-bakery.js — Level 5 painter (Harder): the bakery market
// stall. Pippa the pig baker stands centre-frame behind her
// counter; the `changed` set names which planted differences
// this panel shows.

import { INK, box, circle, ellipse, flame, leaf, line, seeded,
         shape, star, text } from "./paint-kit.js";

function loaf(ctx, x, y, fill) {
  ellipse(ctx, x, y, 30, 18, fill);
  for (let i = -1; i <= 1; i++) {
    line(ctx, x + i * 14 - 5, y - 12, x + i * 14 + 5, y - 4,
         "#a9713a", 3.5);
  }
}

function croissant(ctx, x, y, s = 1) {
  shape(ctx, "#e0a458", (c) => {
    c.moveTo(x - 22 * s, y + 6 * s);
    c.quadraticCurveTo(x - 10 * s, y - 16 * s, x, y - 10 * s);
    c.quadraticCurveTo(x + 10 * s, y - 16 * s, x + 22 * s, y + 6 * s);
    c.quadraticCurveTo(x + 10 * s, y + 14 * s, x, y + 10 * s);
    c.quadraticCurveTo(x - 10 * s, y + 14 * s, x - 22 * s, y + 6 * s);
  }, 2.5);
  line(ctx, x - 8 * s, y - 8 * s, x - 6 * s, y + 8 * s, "#a9713a", 2.5);
  line(ctx, x + 8 * s, y - 8 * s, x + 6 * s, y + 8 * s, "#a9713a", 2.5);
}

function jar(ctx, x, y, fill) {
  box(ctx, x - 15, y - 22, 30, 44, "#eaf6f6", 7);
  ctx.fillStyle = fill;
  ctx.fillRect(x - 11, y - 8, 22, 26);
  box(ctx, x - 17, y - 30, 34, 10, "#a63d40", 4);
  circle(ctx, x, y + 4, 6, "#fff8e7", 1.5);
}

export function paintBakery(ctx, changed) {
  const has = (id) => changed.has(id);
  const rand = seeded(202);

  // Warm market wall and chequered floor.
  ctx.fillStyle = "#f7e3c3";
  ctx.fillRect(0, 0, 596, 560);
  ctx.fillStyle = "#f0d3a8";
  for (let x = 0; x < 596; x += 62) ctx.fillRect(x, 0, 3, 452);
  for (let y = 452; y < 560; y += 27) {
    for (let x = 0; x < 596; x += 62) {
      const odd = ((x / 62) + ((y - 452) / 27)) % 2 === 0;
      ctx.fillStyle = odd ? "#d9a05b" : "#f2d8a7";
      ctx.fillRect(x, y, 62, 27);
    }
  }
  line(ctx, 0, 452, 596, 452, INK, 4);

  // Striped awning across the top; the centre stripe can change.
  for (let i = 0; i < 10; i++) {
    let fill = i % 2 === 0 ? "#e63946" : "#fff3d6";
    if (has("awning") && i === 4) fill = "#2a9d8f";
    ctx.fillStyle = fill;
    ctx.fillRect(i * 60, 0, 60, 66);
    ctx.beginPath();
    ctx.arc(i * 60 + 30, 66, 30, 0, Math.PI);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
  line(ctx, 0, 0, 596, 0, INK, 4);

  // Bunting under the awning; one flag can change colour.
  ctx.beginPath();
  ctx.moveTo(0, 108);
  ctx.quadraticCurveTo(298, 176, 596, 108);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke();
  const flagCols = ["#ef476f", "#ffd166", "#06d6a0", "#118ab2",
                    "#ef476f", "#ffd166", "#06d6a0", "#118ab2",
                    "#ef476f"];
  flagCols.forEach((col, i) => {
    const t = (i + 0.5) / flagCols.length;
    const x = t * 596;
    const y = 108 + 68 * 2 * t * (1 - t) + 14;
    const fill = has("bunting2") && i === 2 ? "#7b2cbf" : col;
    shape(ctx, fill, (c) => {
      c.moveTo(x - 19, y - 15); c.lineTo(x + 19, y - 15);
      c.lineTo(x, y + 21);
    }, 2.5);
  });

  // Pretzel sign left; its colour can change.
  box(ctx, 52, 62, 104, 84, "#7f5539", 8);
  box(ctx, 60, 70, 88, 68, "#fff8e7", 5);
  const pretzel = has("pretzel") ? "#2a9d8f" : "#c97b2d";
  ctx.beginPath();
  ctx.arc(104, 100, 24, 0, Math.PI * 2);
  ctx.strokeStyle = pretzel; ctx.lineWidth = 13; ctx.stroke();
  ctx.beginPath();
  ctx.arc(104, 100, 24, 0, Math.PI * 2);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  line(ctx, 86, 116, 122, 88, pretzel, 11);
  line(ctx, 122, 116, 86, 88, pretzel, 11);
  for (let i = 0; i < 6; i++) {
    circle(ctx, 88 + rand() * 32, 84 + rand() * 32, 2.4,
           "#fff8e7", 0);
  }

  // Window right with curtains; the curtain can change colour.
  box(ctx, 468, 78, 104, 104, "#bfe3dd", 8);
  const curtain = has("curtain") ? "#7b2cbf" : "#ef476f";
  shape(ctx, curtain, (c) => {
    c.moveTo(468, 78); c.lineTo(506, 78);
    c.quadraticCurveTo(492, 130, 502, 182); c.lineTo(468, 182);
  });
  shape(ctx, curtain, (c) => {
    c.moveTo(572, 78); c.lineTo(534, 78);
    c.quadraticCurveTo(548, 130, 538, 182); c.lineTo(572, 182);
  });
  line(ctx, 520, 78, 520, 182, INK, 4);
  circle(ctx, 520, 116, 15, "#ffd166", 2);
  box(ctx, 460, 182, 120, 12, "#8a5527", 4);
  for (let i = 0; i < 4; i++) {
    circle(ctx, 482 + i * 26, 174, 8,
           ["#ef476f", "#ffd166", "#e63946", "#f4845f"][i], 2);
    leaf(ctx, 482 + i * 26, 166, 13, -1.1, "#588157");
  }

  // Hanging balance scale left; a weight can vanish.
  line(ctx, 66, 140, 66, 168, INK, 4);
  line(ctx, 26, 168, 106, 168, INK, 5);
  circle(ctx, 66, 168, 7, "#e9c46a");
  for (const px of [26, 106]) {
    line(ctx, px, 168, px - 16, 206, INK, 2.5);
    line(ctx, px, 168, px + 16, 206, INK, 2.5);
    shape(ctx, "#bc6c25", (c) => {
      c.moveTo(px - 20, 206); c.lineTo(px + 20, 206);
      c.quadraticCurveTo(px, 226, px - 20, 206);
    });
  }
  circle(ctx, 26, 198, 10, "#e0a458", 2);
  if (!has("scale")) {
    box(ctx, 96, 182, 20, 22, "#495057", 3);
    circle(ctx, 106, 178, 6, null, 3);
  }

  // Bread shelves right; one loaf can leave. A mouse can scurry
  // off the top shelf.
  box(ctx, 424, 258, 160, 12, "#8a5527");
  box(ctx, 424, 186, 160, 12, "#8a5527");
  loaf(ctx, 462, 238, "#e0a458");
  if (!has("loaves")) loaf(ctx, 522, 238, "#c97b2d");
  loaf(ctx, 556, 240, "#e9b872");
  for (let i = 0; i < 3; i++) {
    croissant(ctx, 456 + i * 44, 168, 0.85);
  }
  if (!has("mouse")) {
    ellipse(ctx, 434, 164, 17, 11, "#adb5bd");
    circle(ctx, 449, 158, 9, "#adb5bd");
    circle(ctx, 444, 149, 6, "#f4acb7", 2);
    circle(ctx, 452, 157, 2, INK, 0);
    ctx.beginPath();
    ctx.arc(412, 168, 12, 0.4, 2.6);
    ctx.strokeStyle = "#f4acb7"; ctx.lineWidth = 4; ctx.stroke();
  }
  // Jam jars on the counter right; one can change flavour.
  jar(ctx, 440, 336, "#e63946");
  jar(ctx, 472, 336, has("jamjar") ? "#7b2cbf" : "#f4845f");
  jar(ctx, 504, 336, "#e9c46a");
  jar(ctx, 536, 336, "#588157");

  // Display case left with a tiered cake; a cherry can leave.
  box(ctx, 28, 356, 150, 14, "#8a5527", 4);
  box(ctx, 28, 252, 150, 104, "rgba(191,227,221,0.45)", 8);
  ellipse(ctx, 103, 344, 56, 12, "#e8eef4");
  box(ctx, 55, 306, 96, 36, "#f4acb7", 8);
  box(ctx, 67, 276, 72, 32, "#fff3d6", 8);
  ctx.fillStyle = "#ef476f";
  ctx.fillRect(55, 306, 96, 11);
  ctx.fillRect(67, 276, 72, 10);
  const cherries = has("cake2") ? [82, 124] : [82, 103, 124];
  for (const cx of cherries) {
    circle(ctx, cx, 268, 9, "#c9184a", 2);
    line(ctx, cx, 260, cx + 6, 248, "#588157", 3);
  }
  for (let i = 0; i < 4; i++) {
    croissant(ctx, 52 + i * 34, 392, 0.8);
  }
  box(ctx, 28, 404, 150, 12, "#8a5527", 4);

  // Counter across the middle-bottom, flour sacks and crates.
  box(ctx, 150, 428, 330, 18, "#a9713a", 5);
  box(ctx, 162, 446, 306, 78, "#8a5527", 5);
  for (let x = 196; x < 468; x += 46) {
    line(ctx, x, 446, x, 524, "#6d4423", 4);
  }
  box(ctx, 492, 452, 88, 62, "#bc6c25", 6);
  for (let i = 0; i < 6; i++) {
    circle(ctx, 512 + (i % 3) * 26, 446 - Math.floor(i / 3) * 20,
           13, "#f4845f", 2.5);
    leaf(ctx, 512 + (i % 3) * 26, 434 - Math.floor(i / 3) * 20,
         12, -0.9, "#588157");
  }
  shape(ctx, "#e8dcc3", (c) => {
    c.moveTo(36, 524); c.quadraticCurveTo(30, 462, 58, 452);
    c.lineTo(96, 452); c.quadraticCurveTo(118, 470, 112, 524);
  });
  text(ctx, "FLOUR", 74, 494, 16, "#a63d40");
  // Rolling pin and wheat sheaf decoys on the counter.
  box(ctx, 216, 414, 74, 16, "#e9c46a", 8);
  box(ctx, 202, 418, 16, 9, "#a9713a", 4);
  box(ctx, 288, 418, 16, 9, "#a9713a", 4);
  for (let i = 0; i < 5; i++) {
    line(ctx, 560, 420, 540 + i * 10, 372, "#d9a05b", 3.5);
    ellipse(ctx, 540 + i * 10, 366, 6, 13, "#e9c46a", (i - 2) * 0.3);
  }

  // Counter flowers; their colour can change.
  box(ctx, 178, 452, 38, 34, "#457b9d", 5);
  const flowerCol = has("flowers") ? "#7b2cbf" : "#ef476f";
  for (const [fx, fy] of [[186, 438], [198, 430], [210, 438]]) {
    line(ctx, 197, 452, fx, fy + 6, "#588157", 3);
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(ctx, fx + Math.cos(a) * 8, fy + Math.sin(a) * 8, 6,
             flowerCol, 1.5);
    }
    circle(ctx, fx, fy, 5, "#ffd166", 1.5);
  }

  // Cat asleep under the counter; it can slip away.
  if (!has("undercat")) {
    ellipse(ctx, 128, 492, 40, 19, "#495057");
    circle(ctx, 96, 482, 16, "#495057");
    shape(ctx, "#495057", (c) => {
      c.moveTo(85, 472); c.lineTo(82, 456); c.lineTo(95, 466);
    });
    shape(ctx, "#495057", (c) => {
      c.moveTo(102, 468); c.lineTo(107, 453); c.lineTo(113, 468);
    });
    line(ctx, 90, 484, 99, 484, "#ffd166", 2.5);
    ctx.beginPath();
    ctx.arc(168, 498, 15, -0.5, 2.1);
    ctx.strokeStyle = "#495057"; ctx.lineWidth = 8; ctx.stroke();
    text(ctx, "z", 76, 448, 20, "#7f5539", "center", "italic");
  }

  // Chalkboard menu right; the price can change.
  box(ctx, 500, 392, 82, 100, "#7f5539", 6);
  box(ctx, 508, 400, 66, 84, "#264653", 4);
  text(ctx, "PIE", 541, 418, 17, "#fff8e7");
  text(ctx, has("chalk") ? "9" : "5", 541, 450, 36, "#ffd166");
  line(ctx, 518, 472, 564, 472, "#bfe3dd", 3);

  // Pippa the pig baker, centre-frame. Hat band, apron emblem
  // and the croissants on her tray are differences.
  ellipse(ctx, 298, 532, 88, 15, "rgba(0,0,0,0.18)", 0);
  // Dress and apron.
  shape(ctx, "#ef476f", (c) => {
    c.moveTo(222, 524);
    c.quadraticCurveTo(224, 392, 258, 338);
    c.lineTo(338, 338);
    c.quadraticCurveTo(372, 392, 374, 524);
    c.closePath();
  });
  shape(ctx, "#fff8e7", (c) => {
    c.moveTo(252, 524);
    c.quadraticCurveTo(254, 420, 272, 368);
    c.lineTo(324, 368);
    c.quadraticCurveTo(342, 420, 344, 524);
    c.closePath();
  });
  box(ctx, 268, 452, 60, 48, "#f2d8a7", 8);
  if (has("apron")) {
    star(ctx, 298, 406, 17, "#e9c46a");
  } else {
    shape(ctx, "#e63946", (c) => {
      c.moveTo(298, 424);
      c.bezierCurveTo(268, 400, 280, 378, 298, 392);
      c.bezierCurveTo(316, 378, 328, 400, 298, 424);
    });
  }
  // Arms: left waves, right holds the tray.
  shape(ctx, "#f4acb7", (c) => {
    c.moveTo(248, 356);
    c.quadraticCurveTo(196, 336, 186, 292);
    c.lineTo(218, 280);
    c.quadraticCurveTo(232, 318, 262, 332);
  });
  circle(ctx, 198, 282, 17, "#f4acb7");
  shape(ctx, "#f4acb7", (c) => {
    c.moveTo(348, 356);
    c.quadraticCurveTo(398, 372, 408, 388);
    c.lineTo(378, 408);
    c.quadraticCurveTo(362, 390, 338, 382);
  });
  circle(ctx, 402, 394, 15, "#f4acb7");
  ellipse(ctx, 414, 372, 58, 13, "#c8cfd8");
  croissant(ctx, 384, 356, 1.05);
  croissant(ctx, 416, 350, 1.1);
  if (!has("tray")) croissant(ctx, 446, 358, 1.0);
  // Head with ears, snout and a tall chef hat.
  shape(ctx, "#f28ba8", (c) => {
    c.moveTo(244, 262); c.lineTo(230, 214); c.lineTo(272, 238);
  });
  shape(ctx, "#f28ba8", (c) => {
    c.moveTo(352, 262); c.lineTo(366, 214); c.lineTo(324, 238);
  });
  ellipse(ctx, 298, 296, 64, 58, "#f4acb7");
  circle(ctx, 272, 288, 7.5, INK, 0);
  circle(ctx, 324, 288, 7.5, INK, 0);
  circle(ctx, 275, 285, 2.6, "#ffffff", 0);
  circle(ctx, 327, 285, 2.6, "#ffffff", 0);
  ctx.beginPath();
  ctx.arc(272, 276, 13, Math.PI * 1.15, Math.PI * 1.85);
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath();
  ctx.arc(324, 276, 13, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  ellipse(ctx, 298, 316, 27, 19, "#f28ba8");
  ellipse(ctx, 288, 316, 5, 8, "#c9184a", 0);
  ellipse(ctx, 308, 316, 5, 8, "#c9184a", 0);
  circle(ctx, 248, 314, 11, "rgba(239,71,111,0.5)", 0);
  circle(ctx, 348, 314, 11, "rgba(239,71,111,0.5)", 0);
  // Chef hat: puffy top, band colour is a difference.
  circle(ctx, 262, 206, 30, "#ffffff");
  circle(ctx, 298, 188, 36, "#ffffff");
  circle(ctx, 334, 206, 30, "#ffffff");
  box(ctx, 248, 214, 100, 26,
      has("hatband") ? "#2a9d8f" : "#e63946", 8);
  // String of garlic and a lit oven glow as decoys.
  for (let i = 0; i < 4; i++) {
    ellipse(ctx, 196, 196 + i * 26, 11, 14, "#f6e7c8");
  }
  line(ctx, 196, 176, 196, 286, "#588157", 3);
  box(ctx, 386, 120, 58, 66, "#7f5539", 8);
  box(ctx, 396, 134, 38, 38, "#3b2a20", 6);
  flame(ctx, 415, 158, 1.0);
}
