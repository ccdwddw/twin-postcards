// brush.js — small canvas painting helpers shared by every postcard scene.
// All coordinates live in the panel's logical 560x420 space.

export function skyWash(ctx, stops, height = 420) {
  const g = ctx.createLinearGradient(0, 0, 0, height);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 560, height);
}

export function disc(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function oval(ctx, x, y, rx, ry, color, tilt = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, tilt, 0, Math.PI * 2);
  ctx.fill();
}

export function box(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function roundBox(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function stroke(ctx, points, color, width, cap = 'round') {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.stroke();
}

export function ring(ctx, x, y, r, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

// A soft puffy cloud built from overlapping discs.
export function cloud(ctx, x, y, scale, color) {
  oval(ctx, x, y, 34 * scale, 15 * scale, color);
  oval(ctx, x - 24 * scale, y + 4 * scale, 22 * scale, 11 * scale, color);
  oval(ctx, x + 26 * scale, y + 4 * scale, 24 * scale, 12 * scale, color);
  oval(ctx, x + 2 * scale, y - 9 * scale, 22 * scale, 13 * scale, color);
}

// A four-point sparkle, used for stars, glints and snow shine.
export function sparkle(ctx, x, y, r, color) {
  poly(ctx, [
    [x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28],
    [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28],
  ], color);
}

// A layered pine: trunk plus three shrinking triangles of needles.
export function pine(ctx, x, groundY, h, greens) {
  box(ctx, x - 3, groundY - h * 0.14, 6, h * 0.14, '#6b4632');
  const tiers = [[0.52, 0.42], [0.36, 0.68], [0.20, 0.92]];
  tiers.forEach(([halfW, topFrac], i) => {
    const w = h * halfW;
    const baseY = groundY - h * (topFrac - 0.34);
    poly(ctx, [[x - w, baseY], [x + w, baseY], [x, groundY - h * topFrac]], greens[i % greens.length]);
  });
}

// Radial glow centred on (x, y), fading to transparent.
export function glow(ctx, x, y, r, inner) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, inner);
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

// Deterministic pseudo-random stream so scenery speckle never flickers
// between the two panels or between frames.
export function seededDots(seed, count, area) {
  let s = seed >>> 0;
  const next = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  const dots = [];
  for (let i = 0; i < count; i++) {
    dots.push({
      x: area.x + next() * area.w,
      y: area.y + next() * area.h,
      r: 0.8 + next() * 1.9,
      a: 0.35 + next() * 0.65,
    });
  }
  return dots;
}
