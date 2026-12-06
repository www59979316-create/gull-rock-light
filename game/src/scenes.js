// scenes.js — the story of Gull Rock Light as data and small acts: three scenes, their
// hotspots, their dialogue, and the puzzle chain that links them —
//   read the harbour letter → take the brass key → open the cabinet for the oil flask
//   → oil the rusted well crank → crank the lighthouse door open → strike the great lamp.
// Tomas remembers what Wren has done, and his talk changes with it.

import { paintCottage, paintYard, paintLampRoom } from './paintings.js';
import { hasItem } from './state.js';
import { sound } from './sound.js';

// A line of narration is a bare string; a spoken line names its speaker.
const WREN = (text) => ({ who: 'Wren', text });
const TOMAS = (text) => ({ who: 'Tomas', text });

// ------------------------------------------------------------------ the cottage

const cottageHotspots = [
  {
    id: 'letter', label: () => 'Harbour Letter', verb: () => 'Read',
    rect: [176, 298, 84, 44], standX: 218,
    visible: (s) => !s.flags.readLetter,
    use(api) {
      api.state.flags.readLetter = true;
      api.give('letter');
      sound.pickup();
      api.say([
        'A stiff envelope, sealed with red wax. Wren breaks it open.',
        WREN('“The mail ship Petrel rounds Gull Rock at first light. See the lamp burns. — Harbormaster Venn.”'),
        WREN('First light. And the lamp dark as a cave. Tomas was right to send for me.'),
      ]);
    },
  },
  {
    id: 'brassKey', label: () => 'Brass Key', verb: () => 'Take',
    rect: [614, 204, 52, 62], standX: 628,
    visible: (s) => !s.flags.tookKey,
    use(api) {
      api.state.flags.tookKey = true;
      api.give('brassKey');
      sound.pickup();
      api.say([WREN('The cabinet key. Forty years on its hook, and still the brightest thing in the room.')]);
    },
  },
  {
    id: 'cabinet', label: () => 'Cabinet', verb: (s) => (s.flags.cabinetOpen ? (s.flags.tookFlask ? 'Search' : 'Take the Flask') : 'Open'),
    rect: [796, 196, 132, 236], standX: 838,
    use(api) {
      const s = api.state;
      if (!s.flags.cabinetOpen) {
        sound.fail();
        api.say([WREN('Locked, and the lock is brass. A brass keyhole wants a brass key — there is one by the door.')]);
      } else if (!s.flags.tookFlask) {
        s.flags.tookFlask = true;
        api.give('oilFlask');
        sound.pickup();
        api.say([WREN('A flask of lamp oil, stoppered tight. For the lamp — or for anything that has seized up.')]);
      } else {
        api.say(['Charts, twine, a spare wick, a tin of tea gone to dust. Nothing else I need.']);
      }
    },
    useItem(item, api) {
      const s = api.state;
      if (item === 'brassKey' && !s.flags.cabinetOpen) {
        s.flags.cabinetOpen = true;
        sound.unlock();
        api.say([
          'The brass key turns like it was poured yesterday.',
          WREN('Inside, on the shelf: a flask of lamp oil.'),
        ]);
        return true;
      }
      if (item === 'brassKey') { api.say([WREN('It is already open. The key has done its work.')]); return true; }
      return false;
    },
  },
  {
    id: 'tomas', label: () => 'Tomas', verb: () => 'Talk to',
    rect: [676, 322, 128, 138], standX: 664,
    use(api) {
      const s = api.state;
      const f = s.flags;
      if (f.lampLit) {
        api.say([TOMAS('I saw the light from my chair, girl. Forty years I kept it. Tonight it kept itself — through you.')]);
      } else if (!f.metTomas) {
        f.metTomas = true;
        api.say([
          TOMAS('Wren? That you, girl? My eyes are all fever and fog.'),
          WREN('It is me, Tomas. The lamp — I came because the lamp is dark.'),
          TOMAS('Dark since Tuesday. My legs gave out on the stair. The letter on the desk — read it. Then we will talk of what to do.'),
        ]);
        if (f.readLetter) giveStriker(api);
      } else if (!f.readLetter) {
        api.say([TOMAS('The letter, girl. On the desk, under the lamp. Read it, and you will know the size of the night.')]);
      } else if (!f.hasStriker) {
        giveStriker(api);
      } else if (!f.doorOpen) {
        api.say([TOMAS('Mind the yard crank, Wren. Rusted stiff since autumn. Oil first, muscle second — same as your grandfather taught me.')]);
      } else {
        api.say([TOMAS('Up you go, then. One spark is all she asks. She has never once refused a true spark.')]);
      }
    },
    useItem(item, api) {
      if (item === 'letter') {
        api.say([
          TOMAS('Aye, I know Venn’s hand. First light, he says. Then we have the night, and the night is enough — if you are quick.'),
        ]);
        return true;
      }
      return false;
    },
  },
  {
    id: 'stove', label: () => 'Stove', verb: () => 'Warm Hands at',
    rect: [644, 316, 74, 116], standX: 636,
    use(api) {
      const lines = [
        'The stove ticks and sighs. Somebody has to keep Tomas warm tonight, too — but the light comes first.',
        WREN('Low fire, long night. Like everything on this rock, it wants tending.'),
      ];
      api.say([lines[api.state.clicks % lines.length]]);
    },
  },
  {
    id: 'portrait', label: () => 'Portrait', verb: () => 'Look at',
    rect: [372, 74, 104, 128], standX: 424,
    use(api) {
      if (api.state.flags.metTomas) {
        api.say([WREN('Tomas at twenty, beside the lamp he had just lit for the first time. He has that same look tonight — only the beard has changed sides with the hair.')]);
      } else {
        api.say(['A young keeper beside a great lamp, painted the year the tower was raised. The face is Tomas’s, forty years early.']);
      }
    },
  },
  {
    id: 'door', label: () => 'Door to the Yard', verb: () => 'Go out through',
    rect: [508, 178, 92, 254], standX: 554,
    use(api) { api.goto('yard', 92); },
  },
];

// Tomas hands over the flint striker — only once Wren knows what the night asks.
function giveStriker(api) {
  const s = api.state;
  s.flags.hasStriker = true;
  api.give('striker');
  sound.pickup();
  api.say([
    TOMAS('You have read it, then. Take my striker — there, from my coat. One spark lights her.'),
    TOMAS('And Wren: the yard crank is rusted stiff, and the door winch wants it. Oil first. Muscle second.'),
    WREN('Oil first. Muscle second. I will have her lit before the Petrel rounds the point.'),
  ]);
}

// ------------------------------------------------------------------ the yard

const yardHotspots = [
  {
    id: 'cottageDoor', label: () => 'Cottage Door', verb: () => 'Go in through',
    rect: [24, 316, 70, 126], standX: 96,
    use(api) { api.goto('cottage', 554); },
  },
  {
    id: 'crank', label: () => 'Well Crank', verb: (s) => (s.flags.crankFree ? 'Take' : 'Try the'),
    rect: [506, 382, 68, 52], standX: 486,
    visible: (s) => !s.flags.tookCrank,
    use(api) {
      const s = api.state;
      if (!s.flags.crankFree) {
        sound.fail();
        api.say([
          'Wren hauls on the crank. It does not move a hair.',
          WREN('Rusted solid, like Tomas said. This wants oil, not muscle.'),
        ]);
      } else {
        s.flags.tookCrank = true;
        api.give('crank');
        sound.pickup();
        api.say([WREN('Free, and turning sweet as a new hinge. Off it comes — the door winch takes the same square socket.')]);
      }
    },
    useItem(item, api) {
      const s = api.state;
      if (item === 'oilFlask' && !s.flags.crankFree) {
        s.flags.crankFree = true;
        sound.unlock();
        api.say([
          'Oil, worked into the rust a drop at a time. Something deep in the iron gives a small, satisfied click.',
          WREN('There you are. Forty years of weather, undone by patience.'),
        ]);
        return true;
      }
      if (item === 'oilFlask') { api.say([WREN('It turns freely already. Save the oil.')]); return true; }
      return false;
    },
  },
  {
    id: 'gull', label: () => 'The Gull', verb: () => 'Greet',
    rect: [576, 296, 54, 66], standX: 580,
    use(api) {
      const s = api.state;
      sound.squawk();
      if (!s.flags.gullMet) {
        s.flags.gullMet = true;
        api.say([
          'The gull regards Wren with one amber eye, then the other.',
          WREN('Evening, Captain. Yes, I know. The light is out. I am seeing to it.'),
          'The gull makes a sound like a rusty hinge laughing, and turns to watch the sea.',
        ]);
      } else if (s.flags.lampLit) {
        api.say(['The gull is asleep, head under one wing, in the lamplight. Even captains rest.']);
      } else {
        api.say(['The gull watches the horizon, where the Petrel will come. It is waiting, too.']);
      }
    },
  },
  {
    id: 'lighthouseDoor', label: () => 'Lighthouse Door', verb: (s) => (s.flags.doorOpen ? 'Climb the Stair' : 'Try the'),
    rect: [778, 350, 66, 120], standX: 806,
    use(api) {
      const s = api.state;
      if (!s.flags.doorOpen) {
        sound.fail();
        api.say([WREN('Barred from inside by iron, and the bar is drawn by the winch beside the door. The winch wants its crank — the well crank fits it.')]);
      } else {
        api.goto('lamp', 862);
      }
    },
    useItem(item, api) {
      if (item === 'crank') {
        api.say([WREN('The crank fits the winch beside the door, not the door itself.')]);
        return true;
      }
      return false;
    },
  },
  {
    id: 'winch', label: () => 'Door Winch', verb: () => 'Look at',
    rect: [856, 398, 40, 40], standX: 838,
    use(api) {
      const s = api.state;
      if (s.flags.doorOpen) api.say(['The bar is drawn back and the crank sits in the socket, done. The door stands open.']);
      else if (hasItem(s, 'crank')) api.say([WREN('A square socket, empty and waiting. The crank in my satchel is its twin.')]);
      else api.say(['A square socket, empty. Whatever turns this is somewhere else — the well has a crank like it.']);
    },
    useItem(item, api) {
      const s = api.state;
      if (item === 'crank' && !s.flags.doorOpen) {
        s.flags.doorOpen = true;
        api.remove('crank');
        sound.unlock();
        api.say([
          'The crank seats home. Wren leans her whole weight on it, and somewhere inside the wall the great bar groans back.',
          WREN('Open. Now — up, and one spark.'),
        ]);
        return true;
      }
      if (item === 'crank') { api.say([WREN('The door is already open.')]); return true; }
      return false;
    },
  },
];

// ------------------------------------------------------------------ the lamp room

const lampHotspots = [
  {
    id: 'window', label: () => 'Window', verb: () => 'Look through',
    rect: [52, 74, 300, 268], standX: 216,
    use(api) {
      const s = api.state;
      if (s.flags.lampLit) {
        api.say([WREN('There — past the rocks, making for the harbour, all her lights lit. She never knew how close it was. That is the job.')]);
      } else if (!s.flags.lookedOut) {
        s.flags.lookedOut = true;
        api.say([
          'Below, the sea worries the black rocks. And there — a sail, and a lantern: the Petrel, early, feeling her way in the dark.',
          WREN('She is closer than first light promised. The lamp, Wren. Now.'),
        ]);
      } else {
        api.say([WREN('Closer. The Petrel is much too close to those rocks.')]);
      }
    },
  },
  {
    id: 'lamp', label: () => 'The Great Lamp', verb: () => 'Look at',
    rect: [428, 104, 144, 240], standX: 428,
    use(api) {
      const s = api.state;
      if (s.flags.lampLit) api.say(['It burns — steady, gold, and patient, the way it has burned ten thousand nights.']);
      else api.say([WREN('The great lamp, cold in its brass cradle. Trimmed, oiled, and waiting on one thing only: a spark. Tomas’s striker would do it.')]);
    },
    useItem(item, api) {
      const s = api.state;
      if (item === 'striker' && !s.flags.lampLit) {
        s.flags.lampLit = true;
        s.pendingEnd = true;
        sound.spark();
        setTimeout(() => sound.lit(), 350);
        api.say([
          'Wren strikes the flint. Once — nothing. Twice — a tongue of blue. Three times, and the wick takes hold.',
          WREN('There you are. There you are. Burn, then. Burn for her.'),
          'Below, the Petrel’s lantern steadies, turns — and swings wide of the rocks, toward the harbour, toward home.',
        ]);
        return true;
      }
      if (item === 'striker') { api.say([WREN('It is lit. Some nights one spark is a whole night’s work.')]); return true; }
      if (item === 'oilFlask') { api.say([WREN('The lamp’s own tank is full to the brim. The oil was never for this — it was for the crank.')]); return true; }
      return false;
    },
  },
  {
    id: 'logbook', label: () => 'Logbook', verb: () => 'Read',
    rect: [676, 296, 112, 66], standX: 726,
    use(api) {
      const s = api.state;
      if (!s.flags.hasStriker) {
        api.say([
          'The keeper’s logbook, in Tomas’s round hand: “Lamp trimmed. Striker hangs by my chair. Well crank rusted — oil in the cabinet, key by the door.”',
          WREN('The whole night, written down in advance. Keepers.'),
        ]);
      } else {
        api.say(['The last page but one: “Forty years I have lit her. She has never once refused a true spark.”']);
      }
    },
  },
  {
    id: 'hatch', label: () => 'Stair Hatch', verb: () => 'Climb down',
    rect: [838, 402, 92, 66], standX: 862,
    use(api) { api.goto('yard', 806); },
  },
];

// ------------------------------------------------------------------ the scenes

export const SCENES = {
  cottage: { floorY: 470, paint: paintCottage, hotspots: cottageHotspots },
  yard: { floorY: 472, paint: paintYard, hotspots: yardHotspots },
  lamp: { floorY: 464, paint: paintLampRoom, hotspots: lampHotspots },
};

// The line Wren thinks when an item meets a hotspot that has no use for it.
export function wrongUseLine(itemName, spotLabel) {
  return `The ${itemName.toLowerCase()} does not help with the ${spotLabel.toLowerCase()}.`;
}
