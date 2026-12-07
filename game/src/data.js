// Scene and hotspot definitions. Each scene is a painted backdrop with a
// list of hotspots; the puzzle logic lives in state.js, this file only
// describes what is where and what it looks like when examined.
export const SCENES = {
  cliff: {
    name: 'The Cliff Path',
    hint: 'The lamp is dark and a ship is coming. Find a way inside.',
    hotspots: [
      { id: 'door', x: 560, y: 180, w: 90, h: 200, label: 'Lighthouse door', verb: 'use' },
      { id: 'gull', x: 210, y: 210, w: 90, h: 70, label: 'Old Gull', verb: 'talk' },
      { id: 'pool', x: 60, y: 400, w: 150, h: 62, label: 'Tide pool', verb: 'take' },
      { id: 'barrel', x: 760, y: 360, w: 90, h: 100, label: 'Oil barrel', verb: 'take' },
      { id: 'ship', x: 60, y: 60, w: 260, h: 90, label: 'Ship on the horizon', verb: 'look' },
    ],
    look: {
      door: 'A stout oak door, locked. The keeper always kept the key close.',
      gull: 'A grey gull with one white wing. It watches you like it knows something.',
      pool: 'A rock pool, silver fish darting in the shallows.',
      barrel: 'A barrel of lamp oil, half full. It smells of kerosene.',
      ship: 'A ship is fighting the swell, heading for the rocks. The lamp must burn tonight.',
    },
  },
  keeper: {
    name: "The Keeper's Room",
    hint: 'The lamp upstairs needs oil, a wick and a flame.',
    hotspots: [
      { id: 'drawer', x: 120, y: 250, w: 130, h: 90, label: 'Drawer', verb: 'take' },
      { id: 'coat', x: 330, y: 210, w: 90, h: 150, label: 'Coat on a hook', verb: 'take' },
      { id: 'portrait', x: 620, y: 130, w: 110, h: 140, label: 'Portrait of the keeper', verb: 'look' },
      { id: 'stairs', x: 800, y: 180, w: 100, h: 280, label: 'Spiral stairs', verb: 'go' },
      { id: 'exit', x: 30, y: 380, w: 80, h: 82, label: 'Back outside', verb: 'go' },
    ],
    look: {
      drawer: 'The drawer sticks. Something pale is tucked inside.',
      coat: "The keeper's oilskin coat, still damp from the last storm.",
      portrait: 'Old Tomas, keeper for forty years. His eyes follow the lamp, even in paint.',
      stairs: 'Iron stairs wind up to the lantern room.',
      exit: 'The cliff path, cold and grey.',
    },
  },
  lantern: {
    name: 'The Lantern Room',
    hint: 'Oil, then wick, then flame — in that order.',
    hotspots: [
      { id: 'lamp', x: 400, y: 150, w: 160, h: 220, label: 'The great lamp', verb: 'use' },
      { id: 'window', x: 80, y: 120, w: 150, h: 180, label: 'Storm window', verb: 'look' },
      { id: 'logbook', x: 700, y: 330, w: 120, h: 80, label: 'Logbook', verb: 'look' },
      { id: 'down', x: 30, y: 380, w: 80, h: 82, label: 'Down the stairs', verb: 'go' },
    ],
    look: {
      lamp: 'The great lamp, cold and dark. Its reservoir is empty and the wick is burnt to a stub.',
      window: 'Rain lashes the glass. The ship is closer now — it needs the light.',
      logbook: '"Nov 6: storm coming. If the lamp ever fails, oil first, then wick, then flame. Never the other way round."',
      down: 'Back down to the keeper’s room.',
    },
  },
};

// Dialogue lines. The gull remembers whether it has been fed.
export const LINES = {
  intro: 'Mara: Uncle Tomas is gone, the lamp is dark, and a ship is coming. I have to light it myself.',
  gullHungry: 'Gull: "Kree! Kree!" It eyes the tide pool — it wants a fish.',
  gullFed: 'Gull: "Kree!" It hops aside, and something brass glints where it stood. It remembers a kindness.',
  gullAfter: 'Gull: "Kree." It watches the lighthouse, satisfied.',
  needKey: 'The door is locked. There must be a key somewhere out here.',
  needOilFirst: 'The lamp is dry. It needs oil before anything else.',
  needWick: 'The reservoir is full, but the wick is a burnt stub. It needs a fresh wick.',
  needFlame: 'Oil and wick are ready. Now it needs a flame.',
  wrongOrder: 'That is not how Tomas did it. Oil first, then wick, then flame.',
  win: 'The lamp blazes! Its beam sweeps the sea — the ship turns away from the rocks. The light is lit, and so is the keeper’s name.',
};
