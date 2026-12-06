// character.js — the people (and one gull) of Gull Rock, drawn as readable silhouettes:
// Wren in her mustard oilskin, Tomas wrapped in his blanket, and the yard gull.

import { PALETTE as P } from './config.js';

// Wren, drawn feet-at (x, floorY), about 106 px tall. `bob` is her walk cycle phase;
// `dir` is 1 facing right, -1 facing left.
export function drawWren(ctx, x, floorY, dir, bob, walking) {
  const lift = walking ? Math.abs(Math.sin(bob)) * 4 : 0;
  const y = floorY - lift;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir, 1);

  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 2 + lift, 20, 5, 0, 0, Math.PI * 2); ctx.fill();

  // Legs and boots, swinging as she walks.
  const swing = walking ? Math.sin(bob) * 9 : 0;
  ctx.strokeStyle = '#2c3242';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-3, -34); ctx.lineTo(-3 + swing, -2);
  ctx.moveTo(4, -34); ctx.lineTo(4 - swing, -2);
  ctx.stroke();
  ctx.fillStyle = '#171a21';
  ctx.fillRect(-9 + swing, -6, 13, 6);
  ctx.fillRect(-1 - swing, -6, 13, 6);

  // The oilskin coat: a mustard trapezoid with a darker hem.
  ctx.fillStyle = P.coat;
  ctx.beginPath();
  ctx.moveTo(-13, -78); ctx.lineTo(13, -78); ctx.lineTo(18, -30); ctx.lineTo(-18, -30); ctx.closePath(); ctx.fill();
  ctx.fillStyle = P.coatDark;
  ctx.fillRect(-18, -38, 36, 8);
  // Her arm, and the satchel at her hip.
  ctx.strokeStyle = P.coatDark;
  ctx.lineWidth = 6;
  const armSwing = walking ? Math.sin(bob) * 5 : 0;
  ctx.beginPath(); ctx.moveTo(10, -72); ctx.lineTo(16, -48 + armSwing); ctx.stroke();
  ctx.fillStyle = '#6e4f2a';
  ctx.fillRect(10, -46, 15, 12);
  ctx.strokeStyle = '#54391b'; ctx.lineWidth = 2; ctx.strokeRect(10, -46, 15, 12);

  // Head, hair, and the sou'wester hat that reads at a glance.
  ctx.fillStyle = P.skin;
  ctx.beginPath(); ctx.arc(0, -90, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = P.hair;
  ctx.beginPath(); ctx.arc(-2, -88, 11, Math.PI, Math.PI * 1.75); ctx.fill();
  ctx.fillRect(-13, -90, 5, 16); // hair down her back
  ctx.fillStyle = P.coat;
  ctx.beginPath(); ctx.ellipse(0, -99, 17, 5, 0, 0, Math.PI * 2); ctx.fill(); // the brim
  ctx.beginPath(); ctx.arc(0, -100, 9, Math.PI, 0); ctx.fill(); // the crown
  ctx.restore();
}

// Tomas, the keeper: seated on a stool, blanket over his knees, beard and cap.
// Drawn feet-at (x, floorY). He breathes slowly and, now and then, coughs.
export function drawTomas(ctx, x, floorY, t) {
  const breathe = Math.sin(t * 1.4) * 1.5;
  ctx.save();
  ctx.translate(x, floorY);
  // The stool.
  ctx.fillStyle = '#3c2a1f';
  ctx.fillRect(-24, -34, 48, 8);
  ctx.fillRect(-20, -26, 6, 26); ctx.fillRect(14, -26, 6, 26);
  // Legs under the blanket.
  ctx.fillStyle = '#5e3a2e';
  ctx.beginPath();
  ctx.moveTo(-16, -62); ctx.lineTo(18, -62); ctx.lineTo(26, -28); ctx.lineTo(-22, -28); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#171a21';
  ctx.fillRect(-24, -8, 14, 7); ctx.fillRect(12, -8, 14, 7); // boots
  // Torso, leaning a little with his breathing.
  ctx.fillStyle = '#31435f';
  ctx.beginPath();
  ctx.moveTo(-15, -104 + breathe); ctx.lineTo(15, -104 + breathe);
  ctx.lineTo(17, -60); ctx.lineTo(-17, -60); ctx.closePath(); ctx.fill();
  // Head: grey beard, kind eyes, the keeper's cap.
  ctx.fillStyle = P.skin;
  ctx.beginPath(); ctx.arc(0, -118 + breathe, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#cfd4da';
  ctx.beginPath();
  ctx.moveTo(-10, -110 + breathe); ctx.quadraticCurveTo(0, -88 + breathe, 10, -110 + breathe);
  ctx.quadraticCurveTo(0, -102 + breathe, -10, -110 + breathe); ctx.fill(); // beard
  ctx.fillStyle = '#22314a';
  ctx.beginPath(); ctx.arc(0, -126 + breathe, 13, Math.PI, 0); ctx.fill(); // cap crown
  ctx.fillRect(-16, -128 + breathe, 32, 5); // cap brim
  ctx.restore();
}

// The yard gull, on its post at (x, topY). It watches Wren; once met, it watches
// the sea instead — it has said its piece.
export function drawGull(ctx, x, topY, t, met) {
  const bob = Math.sin(t * 2.2) * 1.5;
  ctx.save();
  ctx.translate(x, topY + bob);
  ctx.fillStyle = '#e8ecf2';
  ctx.beginPath(); ctx.ellipse(0, -12, 17, 10, -0.15, 0, Math.PI * 2); ctx.fill(); // body
  ctx.beginPath(); ctx.arc(met ? -13 : 12, -22, 7.5, 0, Math.PI * 2); ctx.fill(); // head
  ctx.fillStyle = '#c8cfda';
  ctx.beginPath(); ctx.ellipse(3, -14, 12, 6, -0.3, 0, Math.PI * 2); ctx.fill(); // wing
  ctx.fillStyle = '#e8a33a';
  ctx.beginPath();
  const bx = met ? -20 : 19;
  ctx.moveTo(bx, -22); ctx.lineTo(bx + (met ? -7 : 7), -19); ctx.lineTo(bx, -16); ctx.closePath(); ctx.fill(); // beak
  ctx.fillStyle = '#14100c';
  ctx.beginPath(); ctx.arc(met ? -15 : 14, -23, 1.6, 0, Math.PI * 2); ctx.fill(); // eye
  ctx.strokeStyle = '#e8a33a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-4, -3); ctx.lineTo(-4, 2); ctx.moveTo(5, -3); ctx.lineTo(5, 2); ctx.stroke(); // feet
  ctx.restore();
}
