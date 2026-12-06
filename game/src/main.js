// main.js — boots Gull Rock Light: builds the state, the dialogue bar and the engine,
// then either poses a screenshot moment (?shot=cover|yard|lamp, see shots.js) or opens
// on the title card, behind which the cottage waits.

import { createState } from './state.js';
import { Dialogue } from './dialogue.js';
import { Game } from './engine.js';
import { SHOT_POSES } from './shots.js';

const dom = {
  canvas: document.getElementById('scene'),
  chip: document.getElementById('chip'),
  dialogueBar: document.getElementById('dialogue'),
  inventory: document.getElementById('inventory'),
  endCard: document.getElementById('endCard'),
  endText: document.getElementById('endText'),
};

const state = createState();
const dialogue = new Dialogue(
  dom.dialogueBar,
  dom.dialogueBar.querySelector('.who'),
  dom.dialogueBar.querySelector('.text'),
  document.getElementById('status'),
);
const game = new Game(dom, state, dialogue);
game.start();

const shot = new URLSearchParams(location.search).get('shot');
if (shot && SHOT_POSES[shot]) {
  // A screenshot pose: no title card, the moment held still.
  game.poseShot(SHOT_POSES[shot]);
  document.title = `Gull Rock Light — ${shot}`;
} else {
  const titleCard = document.getElementById('titleCard');
  titleCard.style.display = 'flex';
  document.getElementById('beginBtn').addEventListener('click', () => {
    titleCard.style.display = 'none';
    state.startedAt = Date.now();
    dialogue.say([
      'Gull Rock Cottage, an hour before midnight. The great lamp above is dark for the third night running.',
      { who: 'Wren', text: 'Tomas is burning up in his chair, and the Petrel comes at first light. Right. One thing at a time.' },
    ]);
  });
}

document.getElementById('againBtn').addEventListener('click', () => location.reload());
