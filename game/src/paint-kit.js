// paint-kit.js — small storybook drawing helpers shared by every
// scene painter: flat fills, a consistent ink outline, and the
// shapes (stars, leaves, gears, speech-free props) scenes reuse.

export const INK = "#3b2a20";

export function shape(ctx, fill, draw, lineWidth = 3) {
  ctx.beginPath();
  draw(ctx);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = "round";
  ctx.stroke();
}

export function circle(ctx, x, y, r, fill, lineWidth = 3) {
  shape(ctx, fill, (c) => c.arc(x, y, r, 0, Math.PI * 2), lineWidth);
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  shape(ctx, fill, (c) => c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2));
}

export function box(ctx, x, y, w, h, fill, r = 4) {
  shape(ctx, fill, (c) => c.roundRect(x, y, w, h, r));
}

export function line(ctx, x1, y1, x2, y2, color = INK, width = 3) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}

export function star(ctx, x, y, r, fill) {
  shape(ctx, fill, (c) => {
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 === 0 ? r : r * 0.45;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const px = x + Math.cos(a) * rad;
      const py = y + Math.sin(a) * rad;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
  }, 2);
}

export function leaf(ctx, x, y, len, angle, fill) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  shape(ctx, fill, (c) => {
    c.moveTo(0, 0);
    c.quadraticCurveTo(len * 0.5, -len * 0.34, len, 0);
    c.quadraticCurveTo(len * 0.5, len * 0.34, 0, 0);
  }, 2);
  ctx.restore();
}

export function gear(ctx, x, y, r, teeth, fill, missingTooth = -1) {
  for (let i = 0; i < teeth; i++) {
    if (i === missingTooth) continue;
    const a = (i / teeth) * Math.PI * 2;
    ctx.save();
    ctx.translate(x + Math.cos(a) * r, y + Math.sin(a) * r);
    ctx.rotate(a);
    box(ctx, -5, -8, 14, 16, fill, 3);
    ctx.restore();
  }
  circle(ctx, x, y, r, fill);
  circle(ctx, x, y, r * 0.38, "#f6e7c8");
}

export function flame(ctx, x, y, s = 1) {
  shape(ctx, "#ffb340", (c) => {
    c.moveTo(x, y - 18 * s);
    c.quadraticCurveTo(x + 9 * s, y - 4 * s, x + 6 * s, y + 4 * s);
    c.quadraticCurveTo(x, y + 9 * s, x - 6 * s, y + 4 * s);
    c.quadraticCurveTo(x - 9 * s, y - 4 * s, x, y - 18 * s);
  }, 2);
  ellipse(ctx, x, y + 1, 3.4 * s, 5.5 * s, "#fff3b0");
}

export function text(ctx, str, x, y, size, fill, align = "center",
                     weight = "bold", font = "Georgia, serif") {
  ctx.fillStyle = fill;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(str, x, y);
}

export function seeded(seed) {
  // Tiny deterministic stream so decoy clutter is identical in
  // both panels and across reloads — only listed differences vary.
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
