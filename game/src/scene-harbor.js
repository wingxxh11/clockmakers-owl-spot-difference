// scene-harbor.js — Level 2 painter: dawn at Gull Harbor.
// Captain Miso the cat sits centre-frame on the dock; the
// `changed` set names which planted differences this panel shows.

import { INK, box, circle, ellipse, flame, leaf, line,
         seeded, shape, star, text } from "./paint-kit.js";

export function paintHarbor(ctx, changed) {
  const has = (id) => changed.has(id);
  const rand = seeded(21);

  // Dawn sky and sun.
  const sky = ctx.createLinearGradient(0, 0, 0, 380);
  sky.addColorStop(0, "#8ecae6");
  sky.addColorStop(0.65, "#ffe5b4");
  sky.addColorStop(1, "#ffb703");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 596, 560);
  circle(ctx, 298, 352, 44, "#fff3b0", 0);

  // Clouds; the right one can grow a bump.
  const cloud = (x, y, s) => {
    ellipse(ctx, x, y, 52 * s, 22 * s, "#ffffff");
    ellipse(ctx, x - 34 * s, y + 6 * s, 34 * s, 17 * s, "#ffffff");
    ellipse(ctx, x + 36 * s, y + 6 * s, 36 * s, 18 * s, "#ffffff");
  };
  cloud(150, 74, 0.9);
  cloud(500, 84, 1);
  if (has("cloud")) ellipse(ctx, 500, 58, 30, 24, "#ffffff");

  // Gulls; one can join the flock.
  const gull = (x, y, s) => {
    ctx.beginPath();
    ctx.arc(x - 13 * s, y, 13 * s, Math.PI * 1.15, Math.PI * 1.95);
    ctx.arc(x + 13 * s, y, 13 * s, Math.PI * 1.05, Math.PI * 1.85);
    ctx.strokeStyle = "#264653";
    ctx.lineWidth = 3.4;
    ctx.stroke();
    ellipse(ctx, x, y + 3 * s, 8 * s, 5 * s, "#ffffff");
  };
  gull(300, 88, 1);
  gull(356, 112, 0.8);
  gull(262, 124, 0.7);
  if (has("gulls")) gull(330, 66, 0.9);

  // Sea with foam curls; the left curl can change shape.
  ctx.fillStyle = "#219ebc";
  ctx.fillRect(0, 380, 596, 180);
  ctx.strokeStyle = "#8ecae6";
  ctx.lineWidth = 4;
  for (let i = 0; i < 16; i++) {
    const wx = 20 + rand() * 550;
    const wy = 396 + rand() * 130;
    ctx.beginPath();
    ctx.arc(wx, wy, 16, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  }
  ctx.beginPath();
  if (has("foam")) {
    ctx.arc(120, 462, 30, Math.PI * 0.9, Math.PI * 2.1);
    ctx.arc(146, 462, 18, Math.PI, Math.PI * 2);
  } else {
    ctx.arc(120, 462, 30, Math.PI, Math.PI * 2);
  }
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 7;
  ctx.stroke();

  // Lighthouse on its rock; stripe and lamp are differences.
  shape(ctx, "#6c757d", (c) => {
    c.moveTo(38, 470); c.lineTo(196, 470); c.lineTo(168, 402);
    c.lineTo(70, 402);
  });
  shape(ctx, "#ffffff", (c) => {
    c.moveTo(84, 402); c.lineTo(96, 176); c.lineTo(142, 176);
    c.lineTo(154, 402);
  });
  const stripe = has("stripe") ? "#2a9d8f" : "#e63946";
  shape(ctx, stripe, (c) => {
    c.moveTo(90, 318); c.lineTo(148, 318); c.lineTo(144, 250);
    c.lineTo(94, 250);
  });
  shape(ctx, stripe, (c) => {
    c.moveTo(96, 196); c.lineTo(142, 196); c.lineTo(140, 176);
    c.lineTo(98, 176);
  });
  box(ctx, 106, 352, 26, 40, "#7f5539", 10);
  circle(ctx, 119, 228, 10, "#264653");
  box(ctx, 92, 158, 54, 20, "#264653", 3);
  box(ctx, 98, 112, 42, 48, has("lantern") ? "#495057" : "#ffd166", 4);
  if (!has("lantern")) flame(ctx, 119, 140, 1.3);
  shape(ctx, "#e63946", (c) => {
    c.moveTo(88, 112); c.lineTo(150, 112); c.lineTo(119, 76);
  });

  // Cottages behind the dock; one window can light.
  const cottage = (x, wall, roof, litWindow) => {
    box(ctx, x, 306, 84, 76, wall, 3);
    shape(ctx, roof, (c) => {
      c.moveTo(x - 8, 308); c.lineTo(x + 42, 262); c.lineTo(x + 92, 308);
    });
    box(ctx, x + 30, 340, 24, 42, "#7f5539", 3);
    box(ctx, x + 8, 322, 18, 18, litWindow ? "#ffd166" : "#264653", 2);
    box(ctx, x + 58, 322, 18, 18, "#264653", 2);
  };
  cottage(196, "#ffe5d9", "#a63d40", has("window"));
  cottage(292, "#d8f3dc", "#606c38", false);

  // Fishing boat; sail emblem and mast flag are differences.
  shape(ctx, "#a63d40", (c) => {
    c.moveTo(392, 420); c.lineTo(536, 420); c.lineTo(508, 462);
    c.lineTo(416, 462);
  });
  box(ctx, 392, 408, 144, 14, "#7f5539", 3);
  line(ctx, 452, 408, 452, 188, "#7f5539", 7);
  shape(ctx, "#fff8e7", (c) => {
    c.moveTo(460, 206); c.lineTo(460, 398); c.lineTo(530, 398);
  });
  shape(ctx, "#ffe5b4", (c) => {
    c.moveTo(444, 226); c.lineTo(444, 398); c.lineTo(392, 398);
  });
  if (has("sail")) circle(ctx, 484, 318, 20, "#e76f51");
  else star(ctx, 484, 318, 24, "#e76f51");
  shape(ctx, has("flag") ? "#2a9d8f" : "#e63946", (c) => {
    c.moveTo(452, 188); c.lineTo(492, 198); c.lineTo(452, 210);
  });
  circle(ctx, 430, 440, 9, "#ffd166");
  circle(ctx, 464, 440, 9, "#ffd166");
  circle(ctx, 498, 440, 9, "#ffd166");

  // Buoy bobbing right; its colour is a difference.
  shape(ctx, has("buoy") ? "#e9c46a" : "#e63946", (c) => {
    c.moveTo(498, 470); c.lineTo(542, 470); c.lineTo(532, 424);
    c.lineTo(508, 424);
  });
  box(ctx, 504, 444, 32, 10, "#ffffff", 2);
  circle(ctx, 520, 414, 9, "#ffd166");

  // Dock planks across the foreground.
  ctx.fillStyle = "#b5763f";
  ctx.fillRect(0, 488, 596, 72);
  ctx.strokeStyle = "#8a5527";
  ctx.lineWidth = 3;
  for (let x = 24; x < 596; x += 52) {
    ctx.beginPath(); ctx.moveTo(x, 488); ctx.lineTo(x - 8, 560); ctx.stroke();
  }
  line(ctx, 0, 488, 596, 488, INK, 4);
  for (const px of [60, 540]) box(ctx, px, 470, 18, 62, "#7f5539", 3);

  // Fish sign on a post; the fish can flip direction.
  line(ctx, 196, 488, 196, 420, "#7f5539", 8);
  box(ctx, 148, 420, 96, 52, "#fff8e7", 8);
  ctx.save();
  ctx.translate(196, 446);
  if (has("sign")) ctx.scale(-1, 1);
  ellipse(ctx, -6, 0, 30, 15, "#219ebc");
  shape(ctx, "#219ebc", (c) => {
    c.moveTo(20, 0); c.lineTo(40, -14); c.lineTo(40, 14);
  });
  circle(ctx, -20, -3, 3.4, INK, 0);
  ctx.restore();
  text(ctx, "FISH", 196, 462, 13, "#264653");

  // Rope coil and crates; the coil can vanish.
  if (!has("rope")) {
    circle(ctx, 392, 494, 30, null, 8);
    ctx.strokeStyle = "#e9c46a";
    ctx.beginPath(); ctx.arc(392, 494, 30, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(392, 494, 19, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(392, 494, 9, 0, Math.PI * 2); ctx.stroke();
  }
  box(ctx, 452, 496, 52, 44, "#bc6c25", 3);
  line(ctx, 452, 496, 504, 540, "#8a5527", 4);
  line(ctx, 504, 496, 452, 540, "#8a5527", 4);
  box(ctx, 84, 504, 44, 38, "#a9713f", 3);

  // Captain Miso, centre-frame. Scarf colour is a difference.
  ellipse(ctx, 298, 462, 56, 44, "#e76f51");
  ellipse(ctx, 298, 476, 34, 28, "#ffe5d9");
  circle(ctx, 298, 392, 42, "#f4a261");
  shape(ctx, "#f4a261", (c) => {
    c.moveTo(266, 366); c.lineTo(258, 326); c.lineTo(292, 350);
  });
  shape(ctx, "#f4a261", (c) => {
    c.moveTo(330, 366); c.lineTo(338, 326); c.lineTo(304, 350);
  });
  shape(ctx, "#ffd6ba", (c) => {
    c.moveTo(268, 358); c.lineTo(264, 338); c.lineTo(282, 350);
  });
  shape(ctx, "#ffd6ba", (c) => {
    c.moveTo(328, 358); c.lineTo(332, 338); c.lineTo(314, 350);
  });
  for (const sx of [-24, 0, 24]) {
    line(ctx, 298 + sx, 356, 298 + sx, 370, "#c85a32", 5);
  }
  circle(ctx, 282, 392, 6, INK, 0);
  circle(ctx, 314, 392, 6, INK, 0);
  shape(ctx, "#e63946", (c) => {
    c.moveTo(292, 404); c.lineTo(304, 404); c.lineTo(298, 412);
  });
  ctx.beginPath();
  ctx.arc(298, 412, 10, 0.2, Math.PI - 0.2);
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  for (const side of [-1, 1]) {
    line(ctx, 298 + side * 26, 404, 298 + side * 52, 398, INK, 2);
    line(ctx, 298 + side * 26, 412, 298 + side * 52, 416, INK, 2);
  }
  const scarf = has("scarf") ? "#457b9d" : "#e63946";
  shape(ctx, scarf, (c) => {
    c.moveTo(258, 420); c.quadraticCurveTo(298, 442, 338, 420);
    c.lineTo(338, 440); c.quadraticCurveTo(298, 462, 258, 440);
  });
  box(ctx, 322, 436, 20, 44, scarf, 4);
  line(ctx, 322, 468, 342, 468, "#ffd166", 4);
  ellipse(ctx, 262, 502, 20, 10, "#f4a261");
  ellipse(ctx, 334, 502, 20, 10, "#f4a261");
  ctx.beginPath();
  ctx.arc(356, 478, 30, -0.6, 1.8);
  ctx.strokeStyle = "#f4a261"; ctx.lineWidth = 13; ctx.stroke();
  line(ctx, 372, 452, 384, 444, "#c85a32", 6);

  // A seagull decoy perched on the left post.
  ellipse(ctx, 69, 458, 18, 12, "#ffffff");
  circle(ctx, 84, 446, 9, "#ffffff");
  shape(ctx, "#ffb703", (c) => {
    c.moveTo(92, 446); c.lineTo(106, 450); c.lineTo(92, 454);
  });
  circle(ctx, 86, 444, 2.4, INK, 0);
  leaf(ctx, 40, 540, 30, -0.7, "#606c38");
  leaf(ctx, 556, 544, 30, -2.2, "#606c38");
}
