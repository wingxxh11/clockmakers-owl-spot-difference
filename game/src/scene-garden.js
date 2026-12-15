// scene-garden.js — Level 3 painter: the fox's tea garden.
// Madame Renard the fox hosts centre-frame behind the tea table;
// the `changed` set names which planted differences show here.

import { INK, box, circle, ellipse, flame, leaf, line,
         seeded, shape, star } from "./paint-kit.js";

export function paintGarden(ctx, changed) {
  const has = (id) => changed.has(id);
  const rand = seeded(43);

  // Sky, hedge and lawn.
  const sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, "#a7d8f0");
  sky.addColorStop(1, "#e8f6df");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 596, 560);
  circle(ctx, 64, 58, 30, "#ffd166", 0);
  ctx.fillStyle = "#7fb069";
  ctx.fillRect(0, 300, 596, 260);
  ctx.fillStyle = "#588157";
  ctx.beginPath();
  ctx.ellipse(80, 318, 150, 62, 0, Math.PI, Math.PI * 2);
  ctx.ellipse(300, 306, 190, 70, 0, Math.PI, Math.PI * 2);
  ctx.ellipse(520, 318, 150, 62, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 26; i++) {
    const fx = 16 + rand() * 564;
    const fy = 420 + rand() * 124;
    circle(ctx, fx, fy, 4, ["#ef476f", "#ffd166", "#ffffff"][i % 3], 1);
  }
  // Stepping stones; the middle one can crack.
  for (const [sx, sy, sr] of [[298, 516, 44], [240, 544, 34],
                              [362, 544, 34]]) {
    ellipse(ctx, sx, sy, sr, sr * 0.42, "#ced4da");
  }
  if (has("path")) {
    line(ctx, 272, 506, 296, 518, INK, 3);
    line(ctx, 296, 518, 322, 508, INK, 3);
    line(ctx, 296, 518, 300, 532, INK, 3);
  }

  // Bunting across the top; one flag can change colour.
  ctx.beginPath();
  ctx.moveTo(0, 36);
  ctx.quadraticCurveTo(298, 108, 596, 36);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke();
  const flagCols = ["#ef476f", "#ffd166", "#06d6a0", "#118ab2",
                    "#ef476f", "#ffd166", "#06d6a0", "#118ab2",
                    "#ef476f"];
  flagCols.forEach((col, i) => {
    const t = (i + 0.5) / flagCols.length;
    const x = t * 596;
    const y = 36 + 72 * 2 * t * (1 - t) + 18;
    const fill = has("bunting") && i === 4 ? "#7b2cbf" : col;
    shape(ctx, fill, (c) => {
      c.moveTo(x - 20, y - 16); c.lineTo(x + 20, y - 16);
      c.lineTo(x, y + 22);
    }, 2);
  });

  // Butterfly and bee; both can change or leave.
  const wing = has("butterfly") ? "#118ab2" : "#ef476f";
  ellipse(ctx, 138, 112, 17, 24, wing, -0.6);
  ellipse(ctx, 164, 112, 17, 24, wing, 0.6);
  ellipse(ctx, 151, 122, 5, 17, INK);
  line(ctx, 151, 106, 140, 90, INK, 2);
  line(ctx, 151, 106, 162, 90, INK, 2);
  if (!has("bee")) {
    ellipse(ctx, 430, 140, 17, 12, "#ffd166");
    line(ctx, 424, 130, 424, 150, INK, 5);
    line(ctx, 436, 130, 436, 150, INK, 5);
    ellipse(ctx, 430, 124, 12, 7, "#ffffff", -0.4);
    circle(ctx, 416, 138, 2.6, INK, 0);
  }

  // Birdhouse on a pole; its door can move.
  line(ctx, 84, 330, 84, 226, "#7f5539", 9);
  box(ctx, 50, 168, 68, 62, "#e9c46a", 4);
  shape(ctx, "#a63d40", (c) => {
    c.moveTo(42, 170); c.lineTo(84, 132); c.lineTo(126, 170);
  });
  circle(ctx, has("birdhouse") ? 100 : 70, 196, 13, "#264653");
  line(ctx, 66, 222, 102, 222, "#7f5539", 5);
  ellipse(ctx, 84, 214, 12, 9, "#118ab2");
  circle(ctx, 94, 206, 7, "#118ab2");
  shape(ctx, "#ffb703", (c) => {
    c.moveTo(100, 206); c.lineTo(112, 209); c.lineTo(100, 212);
  });

  // Sunflowers right; the tall one can lose its petal ring tone.
  const sunflower = (x, y, r, pale) => {
    line(ctx, x, 430, x, y + r, "#588157", 7);
    leaf(ctx, x, y + 92, 38, -0.5, "#7fb069");
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ellipse(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r,
              r * 0.42, r * 0.2, pale ? "#f4e1a1" : "#ffb703", a);
    }
    circle(ctx, x, y, r * 0.62, "#7f5539");
  };
  sunflower(528, 250, 34, has("sunflower"));
  sunflower(470, 306, 24, false);

  // Garden lantern on a hook; it can light up.
  line(ctx, 470, 268, 470, 300, INK, 3);
  box(ctx, 450, 300, 40, 56, has("lantern2") ? "#ffd166" : "#adb5bd", 6);
  if (has("lantern2")) flame(ctx, 470, 334, 1.1);
  box(ctx, 446, 292, 48, 10, "#264653", 3);
  box(ctx, 446, 354, 48, 10, "#264653", 3);

  // Madame Renard behind the table, centre-frame. Her bow is a
  // difference; her expression never changes.
  ellipse(ctx, 298, 330, 64, 58, "#e76f51");
  shape(ctx, "#e76f51", (c) => {
    c.moveTo(252, 238); c.lineTo(240, 184); c.lineTo(286, 216);
  });
  shape(ctx, "#e76f51", (c) => {
    c.moveTo(344, 238); c.lineTo(356, 184); c.lineTo(310, 216);
  });
  shape(ctx, "#ffd6ba", (c) => {
    c.moveTo(256, 228); c.lineTo(250, 200); c.lineTo(276, 216);
  });
  shape(ctx, "#ffd6ba", (c) => {
    c.moveTo(340, 228); c.lineTo(346, 200); c.lineTo(320, 216);
  });
  circle(ctx, 298, 262, 54, "#f4a261");
  ellipse(ctx, 298, 292, 34, 24, "#fff3e4");
  circle(ctx, 276, 256, 6, INK, 0);
  circle(ctx, 320, 256, 6, INK, 0);
  line(ctx, 264, 240, 286, 236, INK, 4);
  line(ctx, 332, 240, 310, 236, INK, 4);
  ellipse(ctx, 298, 282, 9, 7, INK);
  ctx.beginPath();
  ctx.arc(298, 290, 13, 0.25, Math.PI - 0.25);
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  circle(ctx, 256, 278, 9, "#f7a8b8", 0);
  circle(ctx, 340, 278, 9, "#f7a8b8", 0);
  const bow = has("foxbow") ? "#06d6a0" : "#ef476f";
  shape(ctx, bow, (c) => {
    c.moveTo(298, 300); c.lineTo(266, 286); c.lineTo(266, 314);
  });
  shape(ctx, bow, (c) => {
    c.moveTo(298, 300); c.lineTo(330, 286); c.lineTo(330, 314);
  });
  circle(ctx, 298, 300, 8, bow);
  // Arms resting either side of the table.
  ellipse(ctx, 226, 366, 18, 40, "#e76f51", 0.5);
  ellipse(ctx, 370, 366, 18, 40, "#e76f51", -0.5);

  // Tea table with cloth, teapot, cake and cups.
  shape(ctx, "#ffffff", (c) => {
    c.moveTo(150, 392); c.lineTo(446, 392); c.lineTo(424, 486);
    c.lineTo(172, 486);
  });
  ctx.fillStyle = "#f7a8b8";
  for (let x = 176; x < 430; x += 36) {
    ctx.beginPath();
    ctx.arc(x, 486, 13, 0, Math.PI);
    ctx.fill();
  }
  line(ctx, 196, 486, 188, 530, "#7f5539", 9);
  line(ctx, 400, 486, 408, 530, "#7f5539", 9);
  // Teapot; its spots can vanish.
  ellipse(ctx, 238, 372, 36, 27, "#118ab2");
  circle(ctx, 238, 346, 8, "#118ab2");
  shape(ctx, "#118ab2", (c) => {
    c.moveTo(204, 366); c.lineTo(176, 350); c.lineTo(202, 384);
  });
  ctx.beginPath();
  ctx.arc(278, 372, 15, -1.1, 1.1);
  ctx.strokeStyle = "#118ab2"; ctx.lineWidth = 8; ctx.stroke();
  if (!has("teapot")) {
    circle(ctx, 224, 366, 6, "#ffffff", 1);
    circle(ctx, 248, 380, 6, "#ffffff", 1);
    circle(ctx, 238, 356, 5, "#ffffff", 1);
  }
  // Cake stand; a cherry can leave.
  line(ctx, 362, 392, 362, 376, "#adb5bd", 6);
  ellipse(ctx, 362, 392, 42, 8, "#ced4da");
  box(ctx, 326, 348, 72, 28, "#f7a8b8", 5);
  box(ctx, 326, 348, 72, 11, "#ffffff", 5);
  const cherries = has("cake") ? [340, 384] : [340, 362, 384];
  for (const cx of cherries) {
    circle(ctx, cx, 342, 8, "#d90429");
    line(ctx, cx, 336, cx + 5, 326, "#588157", 2);
  }
  // Cups; the middle cup can change colour, a napkin can vanish.
  const cup = (x, y, col) => {
    shape(ctx, col, (c) => {
      c.moveTo(x - 17, y - 10); c.lineTo(x + 17, y - 10);
      c.lineTo(x + 12, y + 12); c.lineTo(x - 12, y + 12);
    }, 2);
    ellipse(ctx, x, y + 15, 20, 5, "#ffffff");
  };
  cup(298, 404, has("cup") ? "#06d6a0" : "#ef476f");
  cup(196, 416, "#ffd166");
  cup(404, 416, "#118ab2");
  if (!has("napkin")) {
    shape(ctx, "#a7d8f0", (c) => {
      c.moveTo(178, 402); c.lineTo(196, 384); c.lineTo(214, 402);
    }, 2);
  }
  star(ctx, 298, 448, 13, "#ffd166");

  // Mushrooms left; a spot can vanish. Watering can right.
  const mushroom = (x, y, s, spots) => {
    box(ctx, x - 9 * s, y, 18 * s, 26 * s, "#fff3e4", 5);
    shape(ctx, "#d90429", (c) => {
      c.moveTo(x - 30 * s, y + 4 * s);
      c.quadraticCurveTo(x, y - 34 * s, x + 30 * s, y + 4 * s);
    });
    for (const [dx, dy] of spots) {
      circle(ctx, x + dx * s, y + dy * s, 5 * s, "#ffffff", 1);
    }
  };
  mushroom(96, 486, 1, has("mushroom")
    ? [[-14, -8], [12, -14]] : [[-14, -8], [0, -20], [12, -14]]);
  mushroom(150, 504, 0.65, [[-10, -10], [10, -12]]);
  const canCol = has("can") ? "#ef476f" : "#06d6a0";
  box(ctx, 474, 452, 52, 40, canCol, 7);
  shape(ctx, canCol, (c) => {
    c.moveTo(526, 462); c.lineTo(556, 438); c.lineTo(530, 480);
  });
  ellipse(ctx, 558, 436, 12, 8, canCol, -0.6);
  ctx.beginPath();
  ctx.arc(474, 472, 17, Math.PI * 0.5, Math.PI * 1.5);
  ctx.strokeStyle = canCol; ctx.lineWidth = 8; ctx.stroke();
  line(ctx, 486, 452, 514, 452, INK, 4);

  // Flower pots flanking the table (decoys).
  for (const px of [128, 452]) {
    shape(ctx, "#bc6c25", (c) => {
      c.moveTo(px - 22, 452); c.lineTo(px + 22, 452);
      c.lineTo(px + 16, 492); c.lineTo(px - 16, 492);
    });
    for (let i = 0; i < 5; i++) {
      leaf(ctx, px, 452, 30, -2.4 + i * 0.6, "#588157");
    }
    circle(ctx, px, 424, 9, "#ef476f");
    circle(ctx, px - 18, 436, 7, "#ffd166");
    circle(ctx, px + 18, 436, 7, "#ffffff");
  }
}
