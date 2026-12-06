// shots.js — the posed moments the entry's screenshots are taken from. Each pose sets
// the state a real player would be in, pins one dialogue line open, and holds the
// hover chip over a hotspot, so every screenshot is the game itself, mid-play:
//   cover — the cottage: Wren, Tomas, hotspots, a spoken line, two things in the satchel.
//   yard  — the well: the oil flask held ready over the rusted crank.
//   lamp  — the lamp room after the lighting: the beam, the ship safe past the rocks.

export const SHOT_POSES = {
  cover: {
    setup(state) {
      state.scene = 'cottage';
      state.flags.metTomas = true;
      state.flags.readLetter = true;
      state.flags.tookKey = true;
      state.inventory = ['letter', 'brassKey'];
      state.wren.x = 468;
      state.wren.dir = 1;
    },
    line: { who: 'Tomas', text: 'The Petrel rounds the point at first light, Wren. That lamp has to burn.' },
    chip: { text: 'Open Cabinet', x: 700, y: 268 },
  },
  yard: {
    setup(state) {
      state.scene = 'yard';
      state.flags.metTomas = true;
      state.flags.readLetter = true;
      state.flags.tookKey = true;
      state.flags.cabinetOpen = true;
      state.flags.tookFlask = true;
      state.flags.hasStriker = true;
      state.inventory = ['letter', 'brassKey', 'oilFlask'];
      state.selected = 'oilFlask';
      state.wren.x = 452;
      state.wren.dir = 1;
    },
    line: 'The crank has not turned in years — rusted stiff. Oil first, muscle second.',
    chip: { text: 'Use Oil Flask on Well Crank', x: 430, y: 348 },
  },
  lamp: {
    setup(state) {
      state.scene = 'lamp';
      state.flags.metTomas = true;
      state.flags.readLetter = true;
      state.flags.tookKey = true;
      state.flags.cabinetOpen = true;
      state.flags.tookFlask = true;
      state.flags.hasStriker = true;
      state.flags.crankFree = true;
      state.flags.tookCrank = true;
      state.flags.doorOpen = true;
      state.flags.lampLit = true;
      state.flags.lookedOut = true;
      state.inventory = ['letter', 'brassKey', 'striker'];
      state.wren.x = 372;
      state.wren.dir = 1;
    },
    line: { who: 'Wren', text: 'She is past the rocks. She is safe.' },
    chip: { text: 'Look through Window', x: 216, y: 168 },
  },
};
