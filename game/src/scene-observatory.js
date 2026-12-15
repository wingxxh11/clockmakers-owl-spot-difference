// scene-observatory.js — Level 6 painter (Expert): the winter
// observatory fair. Professor Waddles the penguin stands
// centre-frame between the ferris wheel and his telescope; the
// `changed` set names which planted differences this panel shows.

import { INK, box, circle, ellipse, flame, line, seeded, shape,
         star, text } from "./paint-kit.js";

export function paintObservatory(ctx, changed) {
  const has = (id) => changed.has(id);
  const rand = seeded(303);

  // Deep purple night over snow.
  const sky = ctx.createLinearGradient(0, 0, 0, 440);
  sky.addColorStop(0, "#1d1b4b");
  sky.addColorStop(1, "#4a3a75");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 596, 560);
  for (let i = 0; i < 70; i++) {
    star(ctx, 8 + rand() * 580, 6 + rand() * 300,
         2.6 + rand() * 2.4, "#ffe9a8");
  }
  ctx.fillStyle = "#eef4fb";
  ctx.fillRect(0, 440, 596, 120);
  ellipse(ctx, 90, 452, 150, 26, "#ffffff");
  ellipse(ctx, 510, 452, 150, 26, "#ffffff");
  line(ctx, 0, 440, 596, 440, "#c8d6e8", 4);
  // Ice rink in front; it can crack.
  ellipse(ctx, 298, 518, 150, 34, "#bfe3f2");
  ellipse(ctx, 298, 518, 150, 34, null);
  ellipse(ctx, 262, 508, 60, 13, "rgba(255,255,255,0.65)", 0);
  if (has("icerink")) {
    line(ctx, 232, 504, 282, 518, "#457b9d", 5);
    line(ctx, 282, 518, 334, 506, "#457b9d", 5);
    line(ctx, 282, 518, 296, 538, "#457b9d", 5);
    line(ctx, 334, 506, 362, 522, "#457b9d", 4.5);
    line(ctx, 256, 512, 246, 530, "#457b9d", 4.5);
  }
  // Snow sparkles.
  for (let i = 0; i < 22; i++) {
    star(ctx, 12 + rand() * 572, 452 + rand() * 96, 3.4, "#ffffff");
  }

  // Saturn top-left; its ring can vanish.
  circle(ctx, 104, 98, 34, "#e9c46a");
  ctx.save();
  ctx.beginPath();
  ctx.arc(104, 98, 34, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = "#d9a05b";
  ctx.fillRect(70, 88, 68, 9);
  ctx.fillRect(70, 106, 68, 7);
  ctx.restore();
  circle(ctx, 104, 98, 34, null);
  if (!has("saturn")) {
    ctx.beginPath();
    ctx.ellipse(104, 104, 58, 16, -0.32, 0, Math.PI * 2);
    ctx.strokeStyle = "#f2d8a7"; ctx.lineWidth = 9; ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(104, 104, 58, 16, -0.32, 0, Math.PI * 2);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  }

  // Constellation top-centre; a star can join it.
  const cons = [[196, 52], [224, 84], [252, 58], [280, 88],
                [306, 62]];
  ctx.beginPath();
  cons.forEach(([x, y], i) => {
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = "rgba(191,227,221,0.8)";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  for (const [x, y] of cons) star(ctx, x, y, 10, "#fff3b0");
  if (has("constellation")) {
    line(ctx, 306, 62, 238, 96, "rgba(191,227,221,0.8)", 2.5);
    star(ctx, 238, 100, 11, "#ffd166");
  }

  // Comet top-right; its tail can grow.
  const tail = has("comet") ? 96 : 54;
  shape(ctx, "rgba(168,218,220,0.8)", (c) => {
    c.moveTo(456, 34);
    c.lineTo(462 - tail, 10);
    c.lineTo(450, 48);
    c.lineTo(462 - tail * 0.72, 70);
    c.closePath();
  }, 2);
  line(ctx, 452, 40, 462 - tail * 0.88, 22, "#eaf6f6", 4);
  line(ctx, 450, 54, 462 - tail * 0.66, 62, "#eaf6f6", 3.5);
  circle(ctx, 462, 48, 15, "#fff3b0");
  star(ctx, 462, 48, 12, "#ffd166");

  // Fair banner across the top; one flag can change colour.
  ctx.beginPath();
  ctx.moveTo(120, 118);
  ctx.quadraticCurveTo(298, 168, 476, 118);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke();
  const bannerCols = ["#ef476f", "#ffd166", "#06d6a0", "#118ab2",
                      "#ef476f", "#ffd166", "#06d6a0"];
  bannerCols.forEach((col, i) => {
    const t = (i + 0.5) / bannerCols.length;
    const x = 120 + t * 356;
    const y = 118 + 50 * 2 * t * (1 - t) + 12;
    const fill = has("banner") && i === 3 ? "#7b2cbf" : col;
    shape(ctx, fill, (c) => {
      c.moveTo(x - 21, y - 16); c.lineTo(x + 21, y - 16);
      c.lineTo(x, y + 24);
    }, 2.5);
  });
  text(ctx, "WINTER FAIR", 298, 100, 19, "#ffe9a8");

  // String bulbs right; one bulb can change colour.
  ctx.beginPath();
  ctx.moveTo(330, 96);
  ctx.quadraticCurveTo(462, 150, 596, 104);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const t = (i + 0.5) / 6;
    const x = 330 + t * 266;
    const y = 96 + 54 * 2 * t * (1 - t) + 8 + t * 8;
    let fill = ["#ffd166", "#ef476f", "#06d6a0"][i % 3];
    if (has("bulbs") && i === 2) fill = "#7b2cbf";
    line(ctx, x, y - 12, x, y, INK, 2);
    circle(ctx, x, y + 6, 8, fill, 2);
  }

  // Ferris wheel left; one cabin can change colour.
  line(ctx, 88, 268, 44, 440, "#5e548e", 9);
  line(ctx, 88, 268, 132, 440, "#5e548e", 9);
  circle(ctx, 88, 268, 104, null, 6);
  circle(ctx, 88, 268, 76, null, 3);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    const x = 88 + Math.cos(a) * 104;
    const y = 268 + Math.sin(a) * 104;
    line(ctx, 88, 268, x, y, "#8d7fc4", 4);
    let fill = ["#ef476f", "#ffd166", "#06d6a0", "#118ab2"][i % 4];
    if (has("ferris") && i === 6) fill = "#7b2cbf";
    box(ctx, x - 17, y - 4, 34, 30, fill, 8);
    box(ctx, x - 11, y + 2, 22, 13, "#eaf6f6", 4);
  }
  circle(ctx, 88, 268, 15, "#ffd166");
  star(ctx, 88, 268, 10, "#e76f51");

  // Telescope right on its tripod; the tube band can change
  // colour and a small owl can fly off the top.
  line(ctx, 446, 330, 404, 452, "#7f5539", 9);
  line(ctx, 446, 330, 492, 452, "#7f5539", 9);
  line(ctx, 446, 330, 446, 452, "#6d4423", 8);
  ctx.save();
  ctx.translate(446, 262);
  ctx.rotate(-0.62);
  box(ctx, -96, -27, 192, 54, "#457b9d", 16);
  ctx.fillStyle = has("telescope") ? "#e63946" : "#e9c46a";
  ctx.fillRect(28, -27, 26, 54);
  ctx.fillStyle = "#2f5670";
  ctx.fillRect(-96, -27, 22, 54);
  ellipse(ctx, 98, 0, 13, 30, "#bfe3f2");
  box(ctx, -122, -11, 28, 22, "#264653", 6);
  ctx.restore();
  if (!has("scopeowl")) {
    ellipse(ctx, 478, 182, 19, 23, "#8a5a33");
    ellipse(ctx, 478, 190, 12, 15, "#f2d8a7");
    circle(ctx, 471, 172, 6.5, "#fff8e7", 2);
    circle(ctx, 485, 172, 6.5, "#fff8e7", 2);
    circle(ctx, 471, 173, 3, INK, 0);
    circle(ctx, 485, 173, 3, INK, 0);
    shape(ctx, "#e76f51", (c) => {
      c.moveTo(472, 180); c.lineTo(484, 180); c.lineTo(478, 188);
    }, 2);
    shape(ctx, "#75502c", (c) => {
      c.moveTo(462, 164); c.lineTo(458, 148); c.lineTo(472, 158);
    }, 2);
    shape(ctx, "#75502c", (c) => {
      c.moveTo(494, 164); c.lineTo(498, 148); c.lineTo(484, 158);
    }, 2);
  }

  // Fair stall right; its awning can change colour.
  box(ctx, 470, 372, 112, 76, "#7f5539", 6);
  box(ctx, 480, 386, 92, 34, "#f2d8a7", 4);
  for (let i = 0; i < 4; i++) {
    jarRow(ctx, 494 + i * 24, 404, i);
  }
  for (let i = 0; i < 4; i++) {
    let fill = i % 2 === 0 ? "#06d6a0" : "#fff3d6";
    if (has("stall") && i === 1) fill = "#e63946";
    ctx.fillStyle = fill;
    ctx.fillRect(462 + i * 32, 322, 32, 34);
    ctx.beginPath();
    ctx.arc(462 + i * 32 + 16, 356, 16, 0, Math.PI);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
  line(ctx, 466, 448, 466, 372, INK, 6);
  line(ctx, 586, 448, 586, 372, INK, 6);

  // Gift stack left; the big ribbon can change colour.
  box(ctx, 62, 448, 108, 64, "#118ab2", 8);
  const ribbon = has("gift") ? "#ffd166" : "#e63946";
  ctx.fillStyle = ribbon;
  ctx.fillRect(106, 448, 18, 64);
  ctx.fillRect(62, 472, 108, 15);
  ellipse(ctx, 98, 440, 17, 11, ribbon, -0.5);
  ellipse(ctx, 134, 440, 17, 11, ribbon, 0.5);
  box(ctx, 84, 392, 66, 48, "#ef476f", 7);
  ctx.fillStyle = "#ffd166";
  ctx.fillRect(110, 392, 14, 48);
  // Sled decoy beside the gifts.
  line(ctx, 178, 508, 244, 508, "#a63d40", 6);
  ctx.beginPath();
  ctx.arc(248, 498, 11, -1.4, 1.2);
  ctx.strokeStyle = "#a63d40"; ctx.lineWidth = 6; ctx.stroke();
  box(ctx, 188, 478, 52, 24, "#bc6c25", 5);

  // Snowman right; his carrot nose can vanish.
  ellipse(ctx, 516, 506, 42, 34, "#ffffff");
  circle(ctx, 516, 448, 30, "#ffffff");
  circle(ctx, 506, 440, 4, INK, 0);
  circle(ctx, 526, 440, 4, INK, 0);
  if (!has("snowman")) {
    shape(ctx, "#f4845f", (c) => {
      c.moveTo(514, 450); c.lineTo(548, 456); c.lineTo(514, 460);
    }, 2.5);
  }
  ctx.beginPath();
  ctx.arc(516, 452, 15, 0.3, Math.PI - 0.3);
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  box(ctx, 488, 404, 56, 12, "#264653", 5);
  box(ctx, 496, 368, 40, 38, "#264653", 5);
  ctx.fillStyle = "#e63946";
  ctx.fillRect(496, 394, 40, 9);
  line(ctx, 482, 492, 442, 458, "#7f5539", 6);
  line(ctx, 442, 458, 430, 444, "#7f5539", 4);
  circle(ctx, 516, 492, 5, INK, 0);
  circle(ctx, 516, 512, 5, INK, 0);
  // Lantern on a post decoy.
  line(ctx, 408, 452, 408, 372, "#3b2a20", 7);
  box(ctx, 390, 336, 36, 42, "#ffd166", 7);
  flame(ctx, 408, 360, 0.95);
  box(ctx, 384, 328, 48, 10, "#264653", 4);

  // Professor Waddles the penguin, centre-frame. Earmuff and
  // scarf colours, his star chart and cocoa are differences.
  ellipse(ctx, 298, 532, 86, 15, "rgba(40,30,80,0.25)", 0);
  ellipse(ctx, 262, 520, 32, 13, "#f4845f");
  ellipse(ctx, 334, 520, 32, 13, "#f4845f");
  // Body and belly.
  ellipse(ctx, 298, 402, 88, 112, "#2b2d42");
  ellipse(ctx, 298, 424, 58, 84, "#ffffff");
  // Flippers: left holds the star chart, right the cocoa.
  ellipse(ctx, 216, 392, 24, 66, "#23243a", 0.5);
  ellipse(ctx, 382, 392, 24, 66, "#23243a", -0.5);
  // Star chart scroll; it can gain a star.
  ctx.save();
  ctx.translate(192, 396);
  ctx.rotate(0.16);
  box(ctx, -44, -34, 88, 68, "#f6e7c8", 6);
  const chartStars = [[-26, -16], [-6, 4], [14, -12], [28, 12]];
  ctx.beginPath();
  chartStars.forEach(([x, y], i) => {
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = "#457b9d"; ctx.lineWidth = 2.5; ctx.stroke();
  for (const [x, y] of chartStars) star(ctx, x, y, 8, "#e9c46a");
  if (has("starchart")) star(ctx, -28, 18, 9, "#e63946");
  ellipse(ctx, -44, 0, 9, 34, "#e8c48c");
  ellipse(ctx, 44, 0, 9, 34, "#e8c48c");
  ctx.restore();
  // Cocoa mug; its marshmallow can vanish.
  box(ctx, 382, 398, 46, 40, "#e63946", 8);
  ctx.beginPath();
  ctx.arc(432, 418, 13, -1.2, 1.2);
  ctx.strokeStyle = "#e63946"; ctx.lineWidth = 8; ctx.stroke();
  ellipse(ctx, 405, 400, 23, 8, "#7f5539");
  if (!has("cocoa")) {
    box(ctx, 394, 386, 22, 16, "#ffffff", 6);
  }
  ctx.beginPath();
  ctx.moveTo(398, 382);
  ctx.quadraticCurveTo(390, 366, 398, 352);
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 4;
  ctx.stroke();
  star(ctx, 405, 420, 10, "#ffd166");
  // Head with earmuffs and a scarf.
  ellipse(ctx, 298, 286, 64, 60, "#2b2d42");
  shape(ctx, "#ffffff", (c) => {
    c.moveTo(252, 268);
    c.quadraticCurveTo(298, 238, 344, 268);
    c.quadraticCurveTo(342, 330, 298, 344);
    c.quadraticCurveTo(254, 330, 252, 268);
  });
  circle(ctx, 274, 284, 8, INK, 0);
  circle(ctx, 322, 284, 8, INK, 0);
  circle(ctx, 277, 281, 2.8, "#ffffff", 0);
  circle(ctx, 325, 281, 2.8, "#ffffff", 0);
  shape(ctx, "#f4845f", (c) => {
    c.moveTo(282, 302); c.lineTo(314, 302); c.lineTo(298, 320);
  });
  circle(ctx, 250, 310, 10, "rgba(239,111,81,0.55)", 0);
  circle(ctx, 346, 310, 10, "rgba(239,111,81,0.55)", 0);
  const muffs = has("earmuffs") ? "#2a9d8f" : "#e63946";
  ctx.beginPath();
  ctx.arc(298, 282, 66, Math.PI * 1.08, Math.PI * 1.92);
  ctx.strokeStyle = muffs; ctx.lineWidth = 11; ctx.stroke();
  circle(ctx, 236, 286, 21, muffs);
  circle(ctx, 360, 286, 21, muffs);
  circle(ctx, 236, 286, 11, "#fff3d6", 2);
  circle(ctx, 360, 286, 11, "#fff3d6", 2);
  const scarf = has("scarf2") ? "#7b2cbf" : "#06d6a0";
  shape(ctx, scarf, (c) => {
    c.moveTo(238, 338);
    c.quadraticCurveTo(298, 364, 358, 338);
    c.lineTo(358, 362);
    c.quadraticCurveTo(298, 388, 238, 362);
    c.closePath();
  });
  box(ctx, 322, 356, 30, 62, scarf, 8);
  ctx.fillStyle = "#fff3d6";
  ctx.fillRect(322, 378, 30, 9);
  ctx.fillRect(322, 398, 30, 9);
  for (let i = 0; i < 4; i++) {
    line(ctx, 326 + i * 8, 418, 326 + i * 8, 432, scarf, 4);
  }
  // A tiny brass key on a ribbon decoy on his belly.
  line(ctx, 298, 388, 298, 412, "#e63946", 4);
  circle(ctx, 298, 420, 10, null, 5);
  line(ctx, 298, 430, 298, 452, "#e9c46a", 6);
  line(ctx, 298, 444, 310, 444, "#e9c46a", 5);
}

function jarRow(ctx, x, y, i) {
  box(ctx, x - 10, y - 16, 20, 32, "#eaf6f6", 5);
  ctx.fillStyle = ["#e63946", "#f4845f", "#e9c46a", "#588157"][i];
  ctx.fillRect(x - 7, y - 4, 14, 17);
  box(ctx, x - 11, y - 22, 22, 8, "#a63d40", 3);
}
