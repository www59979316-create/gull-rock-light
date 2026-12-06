// config.js — the stage's fixed numbers and the dusk palette every painting shares.

export const STAGE_W = 960;
export const STAGE_H = 540;

// The floor line each scene walks Wren along (scenes may override it in their def).
export const FLOOR_Y = 468;

// Wren's walking speed, pixels a second: brisk, so nobody waits on her.
export const WALK_SPEED = 300;

// The shared palette: deep night blues against warm lamp amber.
export const PALETTE = {
  nightTop: '#0a1626',
  nightMid: '#12304d',
  nightLow: '#1d4a66',
  sea: '#14344e',
  seaLight: '#2b6a8a',
  rock: '#2c3542',
  rockLight: '#46536a',
  wood: '#5a4030',
  woodDark: '#3c2a1f',
  wall: '#274058',
  wallDark: '#182a3e',
  amber: '#f2c879',
  amberBright: '#ffe9bb',
  flame: '#ffb347',
  cream: '#efe6d0',
  coat: '#c8873a',
  coatDark: '#9a6524',
  skin: '#e8b98d',
  hair: '#4a2f1d',
};
