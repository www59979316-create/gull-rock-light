// state.js — the whole game state in one object, plus the small helpers the scenes
// use to change it. Nothing here touches the DOM or the canvas.

import { STARTING_ITEMS } from './items.js';

// A fresh night on Gull Rock.
export function createState() {
  return {
    scene: 'cottage', // 'cottage' | 'yard' | 'lamp'
    inventory: [...STARTING_ITEMS],
    selected: null, // the inventory item id Wren holds ready, or null
    flags: {
      readLetter: false, // the harbour letter has been read
      tookKey: false,
      cabinetOpen: false,
      tookFlask: false,
      metTomas: false, // Tomas has been spoken to at least once
      hasStriker: false, // Tomas has handed over the flint striker
      crankFree: false, // the well crank has been oiled loose
      tookCrank: false,
      doorOpen: false, // the lighthouse door winch has been cranked
      lampLit: false,
      gullMet: false,
      lookedOut: false, // the lamp-room window has been looked through
    },
    wren: { x: 300, dir: 1, walking: false, targetX: null, after: null, bob: 0 },
    ended: false,
    clicks: 0,
    startedAt: Date.now(),
  };
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function giveItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((x) => x !== id);
  if (state.selected === id) state.selected = null;
}
