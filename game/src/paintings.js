// paintings.js — the three painted scenes of Gull Rock: the keeper's cottage, the cliff
// yard, and the lamp room. Each painter draws its room from the game state, so a taken
// key leaves an empty hook and a lit lamp throws its beam.

import { PALETTE as P, STAGE_W as W, STAGE_H as H } from './config.js';
import { skyGradient, glow, lightPool, planks, paintStars, paintSea } from './art.js';
import { drawTomas, drawGull } from './character.js';

// ---------------------------------------------------------------- the cottage

export function paintCottage(ctx, state, t) {
  // Wall and floor.
  planks(ctx, 0, 0, W, 432, P.wall, P.wallDark, 54);
  planks(ctx, 0, 432, W, H - 432, P.woodDark, '#2a1d14', 64, false);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(0, 428, W, 5);

  // Window, top left: night, stars, the sea far below.
  ctx.fillStyle = '#0a1626';
  ctx.fillRect(64, 84, 150, 168);
  paintSea(ctx, 70, 190, 138, 56, t, P.sea, P.seaLight);
  ctx.strokeStyle = P.woodDark;
  ctx.lineWidth = 8;
  ctx.strokeRect(64, 84, 150, 168);
  ctx.beginPath(); ctx.moveTo(139, 84); ctx.lineTo(139, 252); ctx.stroke();
  glow(ctx, 105, 120, 26, '#dfe9f7', 0.5);
  ctx.fillStyle = '#e9effa';
  ctx.beginPath(); ctx.arc(105, 120, 15, 0, Math.PI * 2); ctx.fill();

  // The desk under the window, and the harbour letter on it until Wren pockets it.
  ctx.fillStyle = P.wood;
  ctx.fillRect(56, 336, 250, 16);
  ctx.fillRect(66, 352, 14, 92); ctx.fillRect(282, 352, 14, 92);
  ctx.fillStyle = '#31435f';
  ctx.fillRect(96, 306, 46, 30); // a bound logbook, standing
  ctx.fillStyle = P.amber;
  ctx.fillRect(96, 318, 46, 4);
  if (!state.flags.readLetter) {
    ctx.save();
    ctx.translate(215, 322); ctx.rotate(-0.06);
    ctx.fillStyle = P.cream;
    ctx.fillRect(-34, -13, 68, 26);
    ctx.strokeStyle = '#8a7a55'; ctx.lineWidth = 1.5; ctx.strokeRect(-34, -13, 68, 26);
    ctx.beginPath(); ctx.moveTo(-34, -13); ctx.lineTo(0, 4); ctx.lineTo(34, -13); ctx.stroke();
    ctx.fillStyle = '#b3402e';
    ctx.beginPath(); ctx.arc(24, 6, 5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  } else {
    // The ink pot that was under it.
    ctx.fillStyle = '#10151f';
    ctx.beginPath(); ctx.arc(215, 326, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3d4b61';
    ctx.fillRect(228, 306, 3, 22);
  }
  // The desk lamp, lit: the cottage's warm heart.
  ctx.strokeStyle = '#22252c'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(272, 336); ctx.lineTo(272, 292); ctx.stroke();
  glow(ctx, 272, 282, 66, P.flame, 0.5 + 0.06 * Math.sin(t * 7));
  ctx.fillStyle = P.amberBright;
  ctx.beginPath(); ctx.ellipse(272, 282, 10, 14, 0, 0, Math.PI * 2); ctx.fill();

  // Portrait of a young keeper, centre wall: the clue that Tomas was this man.
  ctx.fillStyle = '#1b2a3f';
  ctx.fillRect(372, 74, 104, 128);
  ctx.strokeStyle = '#8a6a34'; ctx.lineWidth = 6; ctx.strokeRect(372, 74, 104, 128);
  ctx.fillStyle = '#0e1a2a';
  ctx.beginPath(); ctx.arc(424, 128, 22, 0, Math.PI * 2); ctx.fill(); // head
  ctx.beginPath(); ctx.moveTo(392, 202); ctx.quadraticCurveTo(424, 152, 456, 202); ctx.closePath(); ctx.fill();
  ctx.fillStyle = P.amber;
  ctx.fillRect(418, 88, 12, 6); // the little lamp in the portrait's corner

  // The door to the yard, centre, with the key hook beside it.
  ctx.fillStyle = P.woodDark;
  ctx.fillRect(508, 178, 92, 254);
  ctx.strokeStyle = '#241811'; ctx.lineWidth = 4; ctx.strokeRect(508, 178, 92, 254);
  ctx.beginPath(); ctx.moveTo(508, 258); ctx.lineTo(600, 258); ctx.moveTo(508, 344); ctx.lineTo(600, 344); ctx.stroke();
  ctx.fillStyle = '#c8cfda';
  ctx.beginPath(); ctx.arc(586, 308, 5, 0, Math.PI * 2); ctx.fill();
  // The hook, and the brass key on it until it is taken.
  ctx.strokeStyle = '#c8cfda'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(622, 216); ctx.quadraticCurveTo(634, 208, 634, 220); ctx.stroke();
  if (!state.flags.tookKey) {
    ctx.strokeStyle = '#d9a84e'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(634, 234, 9, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(640, 241); ctx.lineTo(656, 257); ctx.moveTo(650, 251); ctx.lineTo(656, 245); ctx.stroke();
    glow(ctx, 638, 240, 20, P.amber, 0.35);
  }

  // The stove, its fire low, and Tomas asleep sitting up beside it.
  ctx.fillStyle = '#22252c';
  ctx.fillRect(648, 330, 62, 96);
  ctx.fillRect(668, 240, 20, 92);
  ctx.fillStyle = '#0c0e12';
  ctx.fillRect(658, 356, 42, 44);
  glow(ctx, 679, 380, 40, P.flame, 0.55 + 0.1 * Math.sin(t * 9 + 1));
  ctx.fillStyle = P.flame;
  ctx.beginPath(); ctx.ellipse(679, 384, 12, 16 + 3 * Math.sin(t * 9), 0, 0, Math.PI * 2); ctx.fill();
  lightPool(ctx, 700, 452, 120, 18, 0.16);
  drawTomas(ctx, 742, 452, t);

  // The cabinet, right: shut, or open on the oil flask.
  ctx.fillStyle = P.wood;
  ctx.fillRect(796, 196, 132, 236);
  ctx.strokeStyle = P.woodDark; ctx.lineWidth = 5; ctx.strokeRect(796, 196, 132, 236);
  if (state.flags.cabinetOpen) {
    ctx.fillStyle = '#17100b';
    ctx.fillRect(806, 206, 112, 216);
    ctx.fillStyle = P.woodDark;
    ctx.fillRect(806, 300, 112, 6); // the shelf
    if (!state.flags.tookFlask) {
      ctx.fillStyle = '#7fa6c9';
      ctx.beginPath();
      ctx.moveTo(848, 300); ctx.lineTo(848, 262); ctx.quadraticCurveTo(848, 250, 856, 246);
      ctx.lineTo(856, 236); ctx.lineTo(868, 236); ctx.lineTo(868, 246);
      ctx.quadraticCurveTo(876, 250, 876, 262); ctx.lineTo(876, 300); ctx.closePath(); ctx.fill();
      ctx.fillStyle = P.amber;
      ctx.fillRect(848, 276, 28, 24);
      glow(ctx, 862, 272, 26, P.amber, 0.3);
    }
    ctx.fillStyle = '#31435f';
    ctx.fillRect(826, 388, 72, 26); // folded charts below
  } else {
    ctx.beginPath(); ctx.moveTo(862, 196); ctx.lineTo(862, 432); ctx.stroke();
    ctx.fillStyle = '#d9a84e';
    ctx.beginPath(); ctx.arc(850, 316, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(874, 316, 5, 0, Math.PI * 2); ctx.fill();
    // The keyhole that wants the brass key.
    ctx.fillStyle = '#14100c';
    ctx.beginPath(); ctx.arc(862, 300, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(860, 300, 4, 9);
  }
}

// ---------------------------------------------------------------- the yard

export function paintYard(ctx, state, t) {
  skyGradient(ctx, W, H, [[0, P.nightTop], [0.55, P.nightMid], [1, P.nightLow]]);
  paintStars(ctx);
  ctx.fillStyle = '#e9effa';
  ctx.beginPath(); ctx.arc(848, 74, 24, 0, Math.PI * 2); ctx.fill();
  glow(ctx, 848, 74, 70, '#dfe9f7', 0.35);

  // The sea, left and below the cliff, and the far headland.
  paintSea(ctx, 0, 330, 620, 210, t, P.sea, P.seaLight);
  ctx.fillStyle = '#0d2236';
  ctx.beginPath();
  ctx.moveTo(0, 330); ctx.lineTo(180, 306); ctx.lineTo(330, 330); ctx.closePath(); ctx.fill();

  // The cliff ground Wren walks on.
  ctx.fillStyle = P.rock;
  ctx.beginPath();
  ctx.moveTo(300, 540); ctx.lineTo(340, 420); ctx.lineTo(960, 400); ctx.lineTo(960, 540); ctx.closePath(); ctx.fill();
  ctx.fillStyle = P.rockLight;
  ctx.beginPath();
  ctx.moveTo(340, 420); ctx.lineTo(960, 400); ctx.lineTo(960, 424); ctx.lineTo(360, 444); ctx.closePath(); ctx.fill();
  // Path stones.
  ctx.fillStyle = '#39445a';
  for (const [x, y, r] of [[420, 486, 20], [520, 478, 16], [640, 470, 19], [740, 462, 15]]) {
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.36, 0, 0, Math.PI * 2); ctx.fill();
  }

  // The cottage, left: one warm window, and its door back inside.
  ctx.fillStyle = '#1d2f47';
  ctx.fillRect(0, 250, 218, 190);
  ctx.fillStyle = '#131f31';
  ctx.beginPath(); ctx.moveTo(-8, 252); ctx.lineTo(110, 176); ctx.lineTo(228, 252); ctx.closePath(); ctx.fill();
  ctx.fillStyle = P.woodDark;
  ctx.fillRect(28, 322, 62, 118);
  ctx.strokeStyle = '#241811'; ctx.lineWidth = 3; ctx.strokeRect(28, 322, 62, 118);
  ctx.fillStyle = P.amberBright;
  ctx.fillRect(138, 300, 48, 56);
  glow(ctx, 162, 328, 52, P.flame, 0.5);
  ctx.strokeStyle = P.woodDark; ctx.lineWidth = 4; ctx.strokeRect(138, 300, 48, 56);
  ctx.beginPath(); ctx.moveTo(162, 300); ctx.lineTo(162, 356); ctx.stroke();

  // The well, centre: stone ring, two posts, a beam — and its crank on the side.
  ctx.fillStyle = '#57617a';
  ctx.fillRect(398, 396, 118, 62);
  ctx.fillStyle = '#454f66';
  ctx.fillRect(398, 396, 118, 12);
  ctx.fillStyle = '#0a1220';
  ctx.beginPath(); ctx.ellipse(457, 402, 52, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = P.woodDark;
  ctx.fillRect(404, 300, 12, 100); ctx.fillRect(498, 300, 12, 100);
  ctx.beginPath(); ctx.moveTo(396, 302); ctx.lineTo(457, 262); ctx.lineTo(518, 302); ctx.closePath();
  ctx.fillStyle = '#31435f'; ctx.fill();
  ctx.strokeStyle = '#7d6a4a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(457, 306); ctx.lineTo(457, 372); ctx.stroke(); // the rope
  ctx.fillStyle = '#6b7889';
  ctx.fillRect(444, 372, 26, 20); // the bucket, down in the dark
  if (!state.flags.tookCrank) {
    // The crank, stuck fast on the well's side, rustier until the oil reaches it.
    const rust = state.flags.crankFree ? '#9aa7ba' : '#8a5a33';
    ctx.strokeStyle = rust; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(516, 420); ctx.lineTo(544, 420); ctx.lineTo(544, 398); ctx.lineTo(562, 398); ctx.stroke();
    ctx.fillStyle = P.wood;
    ctx.beginPath(); ctx.arc(564, 398, 6, 0, Math.PI * 2); ctx.fill();
    if (!state.flags.crankFree) {
      ctx.fillStyle = '#a86a35';
      ctx.fillRect(512, 414, 10, 4); ctx.fillRect(538, 404, 8, 4);
    }
  }

  // The gull post, and the gull.
  ctx.fillStyle = P.woodDark;
  ctx.fillRect(596, 356, 12, 108);
  drawGull(ctx, 602, 356, t, state.flags.gullMet);

  // The lighthouse, right: a tower of banded stone, its door at the base.
  ctx.fillStyle = '#8d99ad';
  ctx.beginPath();
  ctx.moveTo(716, 470); ctx.lineTo(736, 120); ctx.lineTo(884, 120); ctx.lineTo(904, 470); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#b3402e';
  ctx.fillRect(733, 210, 154, 44); ctx.fillRect(725, 330, 162, 44);
  ctx.fillStyle = '#0e1a2a';
  ctx.fillRect(792, 150, 36, 44); // a tower window
  // The lamp chamber at the top: dark, or burning.
  ctx.fillStyle = '#141c29';
  ctx.fillRect(748, 58, 124, 62);
  ctx.strokeStyle = '#22252c'; ctx.lineWidth = 6; ctx.strokeRect(748, 58, 124, 62);
  ctx.beginPath(); ctx.moveTo(738, 58); ctx.lineTo(810, 26); ctx.lineTo(882, 58); ctx.closePath();
  ctx.fillStyle = '#22252c'; ctx.fill();
  if (state.flags.lampLit) {
    glow(ctx, 810, 90, 120, P.amber, 0.8);
    ctx.fillStyle = P.amberBright;
    ctx.beginPath(); ctx.arc(810, 90, 16, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#263650';
    ctx.beginPath(); ctx.arc(810, 90, 12, 0, Math.PI * 2); ctx.fill();
  }
  // The door and its winch.
  ctx.fillStyle = state.flags.doorOpen ? '#0a0f18' : P.woodDark;
  ctx.fillRect(778, 356, 66, 114);
  ctx.strokeStyle = '#241811'; ctx.lineWidth = 4; ctx.strokeRect(778, 356, 66, 114);
  if (!state.flags.doorOpen) {
    ctx.fillStyle = '#57617a';
    ctx.fillRect(772, 402, 78, 12); // the bar the winch draws back
  }
  // The winch socket beside the door; the crank sits in it once the door is open.
  ctx.fillStyle = '#39445a';
  ctx.fillRect(862, 404, 26, 26);
  ctx.fillStyle = '#0a0f18';
  ctx.fillRect(870, 412, 10, 10);
  if (state.flags.doorOpen) {
    ctx.strokeStyle = '#9aa7ba'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(875, 417); ctx.lineTo(875, 388); ctx.lineTo(898, 388); ctx.stroke();
    ctx.fillStyle = P.wood;
    ctx.beginPath(); ctx.arc(900, 388, 5, 0, Math.PI * 2); ctx.fill();
  }
}

// ---------------------------------------------------------------- the lamp room

export function paintLampRoom(ctx, state, t) {
  // The round room: iron walls curving away, a riveted floor.
  skyGradient(ctx, W, H, [[0, '#101c2e'], [0.7, '#1a2c44'], [1, '#0c1420']]);
  ctx.fillStyle = '#141f31';
  ctx.fillRect(0, 428, W, H - 428);
  ctx.strokeStyle = '#0a101c'; ctx.lineWidth = 2;
  for (let x = 60; x < W; x += 90) { ctx.beginPath(); ctx.moveTo(x, 428); ctx.lineTo(x - 18, 540); ctx.stroke(); }
  ctx.fillStyle = '#263650';
  for (const [x, y] of [[120, 470], [330, 500], [560, 462], [800, 505], [905, 466]]) {
    ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
  }

  // The great window, left: the sea, the rocks, and the Petrel.
  ctx.fillStyle = '#0a1626';
  ctx.fillRect(52, 74, 300, 268);
  paintSea(ctx, 58, 250, 288, 86, t, P.sea, P.seaLight);
  // The rocks the ship must clear.
  ctx.fillStyle = '#05080e';
  ctx.beginPath();
  ctx.moveTo(52, 342); ctx.lineTo(120, 268); ctx.lineTo(168, 342); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(150, 342); ctx.lineTo(196, 292); ctx.lineTo(232, 342); ctx.closePath(); ctx.fill();
  // The Petrel: before the light, close on the rocks; after it, past them and safe.
  const shipX = state.flags.lampLit ? 268 : 96;
  const shipY = state.flags.lampLit ? 252 : 258;
  ctx.fillStyle = '#0b1220';
  ctx.fillRect(shipX, shipY, 52, 12);
  ctx.fillRect(shipX + 24, shipY - 26, 4, 26);
  ctx.beginPath();
  ctx.moveTo(shipX + 26, shipY - 26); ctx.lineTo(shipX + 26, shipY - 4); ctx.lineTo(shipX + 48, shipY - 4); ctx.closePath();
  ctx.fillStyle = '#cfd9e8'; ctx.fill();
  ctx.fillStyle = P.amberBright;
  ctx.beginPath(); ctx.arc(shipX + 8, shipY + 4, 3, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#3d5875'; ctx.lineWidth = 10; ctx.strokeRect(52, 74, 300, 268);
  ctx.beginPath(); ctx.moveTo(202, 74); ctx.lineTo(202, 342); ctx.stroke();

  // The great lamp, centre: pedestal, brasswork, and the lens.
  ctx.fillStyle = '#39445a';
  ctx.fillRect(452, 330, 96, 108);
  ctx.fillStyle = '#57617a';
  ctx.fillRect(440, 322, 120, 14);
  ctx.fillStyle = '#8a6a34';
  ctx.fillRect(470, 240, 60, 84);
  ctx.strokeStyle = '#5e471f'; ctx.lineWidth = 3; ctx.strokeRect(470, 240, 60, 84);
  // The lens: dark glass, or the heart of the light.
  if (state.flags.lampLit) {
    const sweep = Math.sin(t * 0.7) * 0.5;
    // The beam, sweeping out of the window side and across the room.
    ctx.save();
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = P.amberBright;
    ctx.beginPath();
    ctx.moveTo(500, 200);
    ctx.lineTo(60, 150 + sweep * 90); ctx.lineTo(60, 300 + sweep * 90);
    ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(500, 200);
    ctx.lineTo(940, 120 - sweep * 70); ctx.lineTo(940, 260 - sweep * 70);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    glow(ctx, 500, 200, 150, P.amber, 0.9);
    ctx.fillStyle = '#fff6dd';
    ctx.beginPath(); ctx.ellipse(500, 200, 30, 42, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = P.flame;
    ctx.beginPath(); ctx.ellipse(500, 208, 13, 22, 0, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#1b2f47';
    ctx.beginPath(); ctx.ellipse(500, 200, 30, 42, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#31435f'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(500, 200, 30, 42, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(470, 200); ctx.lineTo(530, 200); ctx.stroke();
  }
  ctx.fillStyle = '#22252c';
  ctx.fillRect(462, 148, 76, 12); // the lamp's cap and vent
  ctx.fillRect(492, 128, 16, 22);

  // The logbook stand, right, with the keeper's book open.
  ctx.fillStyle = P.woodDark;
  ctx.fillRect(724, 348, 12, 92);
  ctx.fillRect(700, 440, 60, 10);
  ctx.save();
  ctx.translate(730, 338); ctx.rotate(-0.16);
  ctx.fillStyle = P.cream;
  ctx.fillRect(-42, -12, 84, 26);
  ctx.strokeStyle = '#8a7a55'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(0, 14); ctx.stroke();
  ctx.strokeStyle = '#9a8a68';
  for (const yy of [-5, 2, 9]) { ctx.beginPath(); ctx.moveTo(-36, yy); ctx.lineTo(-6, yy); ctx.moveTo(6, yy); ctx.lineTo(36, yy); ctx.stroke(); }
  ctx.restore();

  // The stair hatch, bottom right: the way back down.
  ctx.fillStyle = '#0a0f18';
  ctx.fillRect(838, 402, 92, 66);
  ctx.strokeStyle = '#39445a'; ctx.lineWidth = 4; ctx.strokeRect(838, 402, 92, 66);
  ctx.strokeStyle = '#57617a'; ctx.lineWidth = 3;
  for (const yy of [420, 436, 452]) { ctx.beginPath(); ctx.moveTo(846, yy); ctx.lineTo(922, yy); ctx.stroke(); }

  if (state.flags.lampLit) lightPool(ctx, 500, 452, 210, 22, 0.14);
}
