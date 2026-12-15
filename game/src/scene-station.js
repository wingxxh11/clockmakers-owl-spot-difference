// scene-station.js — Level 4 painter (Hard): the night train
// station. Conductor Bram the badger stands centre-frame in front
// of the red night train; the `changed` set names which planted
// differences this panel shows.

import { INK, box, circle, ellipse, flame, line, seeded, shape,
         star, text } from "./paint-kit.js";

function pigeon(ctx, x, y, flip) {
  ellipse(ctx, x, y, 17, 12, "#8d99ae");
  circle(ctx, x + flip * 14, y - 10, 8, "#5e6b7e");
  shape(ctx, "#e9c46a", (c) => {
    c.moveTo(x + flip * 20, y - 10);
    c.lineTo(x + flip * 28, y - 7);
    c.lineTo(x + flip * 20, y - 5);
  });
  circle(ctx, x + flip * 15, y - 12, 2, "#ffffff", 0);
  shape(ctx, "#5e6b7e", (c) => {
    c.moveTo(x - flip * 14, y - 2);
    c.lineTo(x - flip * 30, y - 10);
    c.lineTo(x - flip * 26, y + 4);
  });
  line(ctx, x - 4, y + 11, x - 4, y + 18, "#e76f51", 3);
  line(ctx, x + 5, y + 11, x + 5, y + 18, "#e76f51", 3);
}

export function paintStation(ctx, changed) {
  const has = (id) => changed.has(id);
  const rand = seeded(101);

  // Night sky and stone platform.
  const sky = ctx.createLinearGradient(0, 0, 0, 440);
  sky.addColorStop(0, "#14213d");
  sky.addColorStop(1, "#2b4a6f");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 596, 560);
  for (let i = 0; i < 40; i++) {
    star(ctx, 10 + rand() * 576, 8 + rand() * 170, 3.4, "#ffe9a8");
  }
  circle(ctx, 548, 46, 24, "#f6e7c8");
  circle(ctx, 558, 40, 20, "#1b2c4d", 0);
  ctx.fillStyle = "#5b6472";
  ctx.fillRect(0, 440, 596, 120);
  ctx.strokeStyle = "#454c59";
  ctx.lineWidth = 3;
  for (let x = 0; x < 596; x += 74) {
    ctx.beginPath(); ctx.moveTo(x, 440); ctx.lineTo(x - 18, 560);
    ctx.stroke();
  }
  line(ctx, 0, 440, 596, 440, INK, 4);
  ctx.fillStyle = "#e9c46a";
  ctx.fillRect(0, 452, 596, 7);
  // Rails glinting at the platform edge.
  line(ctx, 0, 536, 596, 536, "#c8cfd8", 5);
  line(ctx, 0, 552, 596, 552, "#98a2b3", 5);

  // Canopy beam with string lights and a roost of pigeons; a
  // fourth pigeon can join them.
  box(ctx, 0, 78, 596, 14, "#3b2a20", 2);
  for (let i = 0; i < 11; i++) {
    const x = 30 + i * 54;
    const sag = Math.sin((i / 10) * Math.PI) * 10;
    line(ctx, x, 92, x, 104 + sag, INK, 2);
    circle(ctx, x, 110 + sag, 6,
           ["#ffd166", "#ef476f", "#06d6a0"][i % 3], 2);
  }
  pigeon(ctx, 384, 58, 1);
  pigeon(ctx, 424, 54, -1);
  pigeon(ctx, 462, 60, 1);
  if (has("pigeons")) pigeon(ctx, 500, 52, -1);

  // Station sign — its board colour is a difference.
  box(ctx, 196, 38, 204, 48, has("sign") ? "#2a9d8f" : "#a63d40", 10);
  text(ctx, "OWL STATION", 298, 63, 30, "#fff8e7");
  line(ctx, 232, 38, 232, 14, INK, 4);
  line(ctx, 364, 38, 364, 14, INK, 4);

  // Hanging lamp left of the sign; it can go out.
  line(ctx, 182, 14, 182, 72, INK, 3);
  box(ctx, 164, 72, 36, 46, "#ffd166", 7);
  if (!has("hanglamp")) flame(ctx, 182, 98, 1.05);
  else line(ctx, 182, 104, 182, 92, INK, 3);
  box(ctx, 158, 64, 48, 10, "#264653", 4);

  // Station clock — hand positions are a difference.
  circle(ctx, 92, 118, 42, "#fff8e7", 6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, 92 + Math.cos(a) * 32, 118 + Math.sin(a) * 32,
         92 + Math.cos(a) * 38, 118 + Math.sin(a) * 38, INK, 4);
  }
  const hourA = has("stclock") ? 1.2 : -1.7;
  const minA = has("stclock") ? -0.4 : 0.9;
  line(ctx, 92, 118, 92 + Math.cos(hourA) * 22,
       118 + Math.sin(hourA) * 22, INK, 6);
  line(ctx, 92, 118, 92 + Math.cos(minA) * 31,
       118 + Math.sin(minA) * 31, "#a63d40", 5);
  circle(ctx, 92, 118, 5, "#e9c46a");
  line(ctx, 92, 76, 92, 40, INK, 4);

  // Signal gantry right; the lit lamp can change.
  line(ctx, 516, 196, 516, 84, "#3b2a20", 8);
  box(ctx, 496, 82, 40, 68, "#264653", 8);
  circle(ctx, 516, 100, 12, has("signal") ? "#3d5a63" : "#e63946");
  circle(ctx, 516, 132, 12, has("signal") ? "#2ee66b" : "#3d5a63");

  // The red night train behind Bram, windows glowing. One window
  // can go dark; the chimney steam can grow a puff.
  box(ctx, -10, 196, 616, 196, "#9d2c2c", 14);
  box(ctx, -10, 196, 616, 26, "#6d1f1f", 8);
  ctx.fillStyle = "#e9c46a";
  ctx.fillRect(-10, 352, 616, 10);
  const winX = [36, 118, 200, 368, 450, 532];
  winX.forEach((x, i) => {
    const dark = has("trainwin") && i === 4;
    box(ctx, x, 238, 56, 64, dark ? "#264653" : "#ffd98e", 9);
    line(ctx, x + 28, 238, x + 28, 302, "#6d1f1f", 4);
    if (!dark && i % 2 === 0) {
      circle(ctx, x + 28, 272, 13, "#8a5a33", 2);
      ellipse(ctx, x + 28, 296, 16, 10, "#457b9d", 0);
    }
  });
  box(ctx, 282, 232, 34, 128, "#7c2424", 6);
  circle(ctx, 308, 300, 5, "#e9c46a");
  for (const wx of [70, 180, 420, 530]) {
    circle(ctx, wx, 404, 26, "#333a45", 5);
    circle(ctx, wx, 404, 9, "#98a2b3");
  }
  box(ctx, 512, 168, 30, 32, "#333a45", 4);
  ellipse(ctx, 500, 152, 26, 18, "#e8eef4");
  ellipse(ctx, 528, 138, 30, 21, "#e8eef4");
  ellipse(ctx, 556, 150, 24, 16, "#dbe5ee");
  if (has("steam")) ellipse(ctx, 528, 108, 26, 19, "#f2f7fb");

  // Poster pillar left; its emblem can change star to moon.
  box(ctx, 24, 196, 84, 150, "#7f5539", 5);
  box(ctx, 34, 208, 64, 92, "#f2d8a7", 3);
  if (has("poster")) {
    circle(ctx, 62, 240, 19, "#264653");
    circle(ctx, 71, 234, 16, "#f2d8a7", 0);
  } else {
    star(ctx, 66, 240, 22, "#e76f51");
  }
  text(ctx, "NIGHT", 66, 276, 16, "#a63d40");
  text(ctx, "EXPRESS", 66, 292, 14, "#264653");

  // Bench with a sleeping cat that can wander off.
  box(ctx, 66, 356, 150, 14, "#8a5527", 4);
  box(ctx, 66, 322, 150, 12, "#8a5527", 4);
  box(ctx, 76, 368, 12, 44, "#6d4423", 3);
  box(ctx, 194, 368, 12, 44, "#6d4423", 3);
  if (!has("benchcat")) {
    ellipse(ctx, 140, 340, 38, 18, "#e76f51");
    circle(ctx, 110, 330, 15, "#e76f51");
    shape(ctx, "#e76f51", (c) => {
      c.moveTo(99, 320); c.lineTo(96, 304); c.lineTo(109, 314);
    });
    shape(ctx, "#e76f51", (c) => {
      c.moveTo(116, 317); c.lineTo(121, 302); c.lineTo(127, 317);
    });
    line(ctx, 104, 332, 112, 332, INK, 2.5);
    ctx.beginPath();
    ctx.arc(178, 346, 15, -0.5, 2.1);
    ctx.strokeStyle = "#e76f51"; ctx.lineWidth = 8; ctx.stroke();
    text(ctx, "z", 92, 306, 20, "#bfe3dd", "center", "italic");
  }
  // Timetable board and crates as decoys.
  box(ctx, 226, 420, 62, 44, "#fff8e7", 4);
  for (let i = 0; i < 4; i++) {
    line(ctx, 234, 432 + i * 9, 280, 432 + i * 9, "#98a2b3", 3);
  }
  box(ctx, 452, 402, 52, 40, "#bc6c25", 4);
  line(ctx, 452, 402, 504, 442, "#8a5527", 4);
  line(ctx, 504, 402, 452, 442, "#8a5527", 4);

  // Luggage trolley left; the big suitcase can change colour.
  line(ctx, 44, 492, 44, 420, "#98a2b3", 6);
  line(ctx, 44, 420, 78, 420, "#98a2b3", 6);
  box(ctx, 56, 412, 98, 66, has("suitcase") ? "#7b2cbf" : "#8a5a33", 9);
  ctx.fillStyle = "#5e3d20";
  ctx.fillRect(96, 412, 14, 66);
  box(ctx, 88, 398, 32, 16, null, 6);
  box(ctx, 66, 478, 76, 40, "#2a9d8f", 8);
  ctx.fillStyle = "#1d6f64";
  ctx.fillRect(96, 478, 13, 40);
  circle(ctx, 66, 530, 12, "#333a45");
  circle(ctx, 142, 530, 12, "#333a45");

  // Hatbox stack right; its stripe can change colour.
  box(ctx, 458, 478, 84, 52, "#457b9d", 8);
  ctx.fillStyle = "#2f5670";
  ctx.fillRect(458, 498, 84, 10);
  ellipse(ctx, 498, 448, 44, 34, "#f2d8a7");
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(498, 448, 44, 34, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = has("hatbox") ? "#2a9d8f" : "#e63946";
  ctx.fillRect(454, 440, 88, 15);
  ctx.restore();
  ellipse(ctx, 498, 448, 44, 34, null);
  ellipse(ctx, 498, 418, 30, 11, "#e8c48c");

  // Platform number board; the number can change.
  line(ctx, 552, 392, 552, 300, "#3b2a20", 7);
  box(ctx, 524, 300, 56, 62, "#264653", 9);
  text(ctx, has("platform") ? "7" : "4", 552, 332, 44, "#ffd166");

  // Conductor Bram the badger, centre-frame. Cap badge and tie
  // colours and his lantern flame are differences.
  ellipse(ctx, 298, 512, 86, 16, "rgba(0,0,0,0.25)", 0);
  // Legs and boots.
  box(ctx, 252, 452, 34, 52, "#264653", 8);
  box(ctx, 312, 452, 34, 52, "#264653", 8);
  ellipse(ctx, 264, 512, 30, 13, "#3b2a20");
  ellipse(ctx, 334, 512, 30, 13, "#3b2a20");
  // Uniform body with brass buttons and a ticket pouch.
  shape(ctx, "#1d3557", (c) => {
    c.moveTo(226, 470);
    c.quadraticCurveTo(218, 356, 252, 322);
    c.lineTo(344, 322);
    c.quadraticCurveTo(378, 356, 370, 470);
    c.closePath();
  });
  shape(ctx, "#f6e7c8", (c) => {
    c.moveTo(272, 324); c.lineTo(324, 324); c.lineTo(298, 392);
  });
  const tie = has("tie") ? "#2a9d8f" : "#e63946";
  shape(ctx, tie, (c) => {
    c.moveTo(298, 338); c.lineTo(286, 356); c.lineTo(292, 392);
    c.lineTo(298, 402); c.lineTo(304, 392); c.lineTo(310, 356);
  });
  circle(ctx, 298, 334, 8, tie);
  for (const by of [404, 430, 456]) {
    circle(ctx, 262, by, 6, "#e9c46a", 2);
    circle(ctx, 334, by, 6, "#e9c46a", 2);
  }
  box(ctx, 330, 416, 44, 36, "#8a5a33", 6);
  box(ctx, 338, 404, 28, 18, "#fff8e7", 2);
  text(ctx, "TIX", 352, 436, 13, "#fff8e7");
  // Arms: left holds tickets, right raises the lantern.
  shape(ctx, "#1d3557", (c) => {
    c.moveTo(240, 344);
    c.quadraticCurveTo(192, 372, 186, 410);
    c.lineTo(222, 424);
    c.quadraticCurveTo(232, 388, 254, 366);
  });
  circle(ctx, 198, 420, 17, "#e8e3d8");
  box(ctx, 164, 392, 46, 30, "#fff8e7", 3);
  text(ctx, "OWL", 187, 403, 13, "#a63d40");
  text(ctx, "4 · 9¾", 187, 417, 12, "#264653");
  shape(ctx, "#1d3557", (c) => {
    c.moveTo(356, 344);
    c.quadraticCurveTo(404, 352, 410, 330);
    c.lineTo(378, 312);
    c.quadraticCurveTo(366, 330, 344, 330);
  });
  circle(ctx, 398, 326, 16, "#e8e3d8");
  // Lantern on a short chain from his paw.
  line(ctx, 398, 326, 412, 338, INK, 3);
  box(ctx, 388, 338, 48, 60, "#ffd166", 9);
  box(ctx, 382, 330, 60, 12, "#264653", 5);
  box(ctx, 382, 394, 60, 10, "#264653", 5);
  if (!has("lantern")) flame(ctx, 412, 370, 1.25);
  else line(ctx, 412, 378, 412, 362, INK, 3);
  // Head: grey badger with white face stripes and a peaked cap.
  circle(ctx, 240, 262, 17, "#5e6b7e");
  circle(ctx, 356, 262, 17, "#5e6b7e");
  circle(ctx, 240, 262, 8, "#e8b48c", 0);
  circle(ctx, 356, 262, 8, "#e8b48c", 0);
  ellipse(ctx, 298, 290, 66, 60, "#8d99ae");
  shape(ctx, "#f6f1e7", (c) => {
    c.moveTo(252, 252);
    c.quadraticCurveTo(298, 226, 344, 252);
    c.quadraticCurveTo(340, 322, 298, 344);
    c.quadraticCurveTo(256, 322, 252, 252);
  });
  shape(ctx, "#3b3f46", (c) => {
    c.moveTo(262, 248); c.lineTo(286, 244); c.lineTo(282, 316);
    c.lineTo(262, 300);
  });
  shape(ctx, "#3b3f46", (c) => {
    c.moveTo(334, 248); c.lineTo(310, 244); c.lineTo(314, 316);
    c.lineTo(334, 300);
  });
  circle(ctx, 274, 284, 8, INK, 0);
  circle(ctx, 322, 284, 8, INK, 0);
  circle(ctx, 277, 281, 2.8, "#ffffff", 0);
  circle(ctx, 325, 281, 2.8, "#ffffff", 0);
  ellipse(ctx, 298, 318, 15, 11, "#3b2a20");
  ctx.beginPath();
  ctx.arc(298, 322, 17, 0.25, Math.PI - 0.25);
  ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.stroke();
  circle(ctx, 250, 310, 10, "rgba(239,111,81,0.55)", 0);
  circle(ctx, 346, 310, 10, "rgba(239,111,81,0.55)", 0);
  // Peaked conductor cap with a badge.
  shape(ctx, "#1d3557", (c) => {
    c.moveTo(238, 252);
    c.quadraticCurveTo(244, 198, 298, 196);
    c.quadraticCurveTo(352, 198, 358, 252);
    c.closePath();
  });
  ellipse(ctx, 298, 254, 72, 13, "#14213d");
  ctx.fillStyle = "#e9c46a";
  ctx.fillRect(240, 240, 116, 7);
  star(ctx, 298, 222, 15, has("badge") ? "#e63946" : "#ffd166");
}
