// art.js — the canvas painting kit: gradients, soft shapes and glow, shared by every
// scene painting so the three rooms read as one painted world.

export function skyGradient(ctx, w, h, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  return g;
}

export function glow(ctx, x, y, radius, colour, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, colour);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  ctx.restore();
}

// A soft-edged ellipse of light on the floor under a lamp or a fire.
export function lightPool(ctx, x, y, rx, ry, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#f2c879';
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Plank wall or floor boards: a base fill with darker seams every `gap` pixels.
export function planks(ctx, x, y, w, h, base, seam, gap, horizontal = true) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = seam;
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (horizontal) {
    for (let yy = y + gap; yy < y + h; yy += gap) { ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); }
  } else {
    for (let xx = x + gap; xx < x + w; xx += gap) { ctx.moveTo(xx, y); ctx.lineTo(xx, y + h); }
  }
  ctx.stroke();
}

// A five-pointed star, for the night sky.
export function star(ctx, x, y, r, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#dfe9f7';
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    const a2 = a + Math.PI / 5;
    ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    ctx.lineTo(x + Math.cos(a2) * r * 0.45, y + Math.sin(a2) * r * 0.45);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// A fixed scatter of stars, the same sky in every outdoor scene (seeded by hand, so
// screenshots are deterministic).
export const STARS = [
  [60, 42, 3], [150, 90, 2], [238, 30, 2.4], [330, 70, 3], [415, 38, 2],
  [505, 84, 2.6], [590, 26, 2], [668, 66, 3], [742, 36, 2.2], [828, 78, 2.8],
  [905, 44, 2], [120, 150, 2], [700, 130, 2], [880, 150, 2.4], [40, 190, 2],
];

export function paintStars(ctx) {
  for (const [x, y, r] of STARS) star(ctx, x, y, r, 0.85);
}

// The sea: layered horizontal strokes that shimmer with time t (seconds).
export function paintSea(ctx, x, y, w, h, t, base, light) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = light;
  ctx.lineWidth = 2;
  for (let row = 0; row < 5; row++) {
    const yy = y + 12 + row * ((h - 16) / 5);
    ctx.globalAlpha = 0.25 + 0.12 * Math.sin(t * 1.3 + row * 1.7);
    ctx.beginPath();
    for (let xx = x + 6; xx < x + w - 12; xx += 46) {
      const off = Math.sin(t * 1.1 + xx * 0.05 + row) * 3;
      ctx.moveTo(xx, yy + off);
      ctx.lineTo(xx + 22, yy + off);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
