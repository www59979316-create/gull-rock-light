// items.js — everything Wren can carry, each with its own drawn satchel icon and the
// line she says when she looks at it. Icons are small inline SVGs, drawn for this game.

// A tiny helper so each icon below stays a one-liner of shapes.
const svg = (inner) =>
  `<svg viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

export const ITEMS = {
  letter: {
    name: 'Harbour Letter',
    examine: 'From the harbourmaster: “The mail ship Petrel rounds Gull Rock at first light. See the lamp burns.”',
    icon: svg(`<rect x="7" y="13" width="34" height="23" rx="2" fill="#efe6d0" stroke="#8a7a55" stroke-width="2"/>
      <path d="M7 15 L24 27 L41 15" stroke="#8a7a55" stroke-width="2"/>
      <circle cx="37" cy="31" r="4" fill="#b3402e" stroke="#7e2a1e" stroke-width="1.5"/>`),
  },
  brassKey: {
    name: 'Brass Key',
    examine: 'A heavy brass key, green at the edges. It has hung by the cottage door for forty years.',
    icon: svg(`<circle cx="15" cy="15" r="7" fill="none" stroke="#d9a84e" stroke-width="3.5"/>
      <path d="M20 20 L37 37 M31 31 L37 25 M35 35 L41 29" stroke="#d9a84e" stroke-width="3.5"/>`),
  },
  oilFlask: {
    name: 'Oil Flask',
    examine: 'Lamp oil, stoppered tight. Enough for the lamp — or for anything else that has seized up.',
    icon: svg(`<path d="M20 6 h8 M22 6 v6 c-5 3 -8 7 -8 13 a10 10 0 0 0 20 0 c0 -6 -3 -10 -8 -13 V6" fill="#7fa6c9" stroke="#4d6f8f" stroke-width="2"/>
      <path d="M15 27 a9 6 0 0 0 18 0" fill="#f2c879" opacity="0.85"/>`),
  },
  crank: {
    name: 'Well Crank',
    examine: 'The old well crank, its handle worn smooth. It fits the lighthouse door winch, too — same smith, same square socket.',
    icon: svg(`<path d="M10 38 V14 h18 v10 h10" stroke="#9aa7ba" stroke-width="4" fill="none"/>
      <circle cx="38" cy="24" r="4" fill="#5a4030" stroke="#3c2a1f" stroke-width="2"/>
      <rect x="6" y="34" width="8" height="8" fill="#6b7889" stroke="#414d5e" stroke-width="1.5"/>`),
  },
  striker: {
    name: 'Flint Striker',
    examine: 'Tomas’s flint striker. One good spark is all the great lamp asks for.',
    icon: svg(`<path d="M12 36 L30 12" stroke="#c8cfda" stroke-width="4"/>
      <path d="M30 12 l6 -4 -2 8 z" fill="#8b95a7" stroke="#5d6879" stroke-width="1.5"/>
      <path d="M14 14 l-3 -3 M18 10 l-1 -4 M24 12 l3 -4" stroke="#ffd98f" stroke-width="2"/>`),
  },
};

// The item a fresh game starts with in hand: none — everything is earned in the scenes.
export const STARTING_ITEMS = [];
