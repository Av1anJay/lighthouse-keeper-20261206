// View and world constants for The Lighthouse Keeper's Last Light.
export const VIEW = { width: 960, height: 540 };
export const FLOOR_Y = 462;
export const WALK_SPEED = 210; // px per second
export const SCENES = ['cliff', 'keeper', 'lantern'];
export const INVENTORY = { x: 8, y: 488, slot: 56, gap: 6, height: 34 };
export const DIALOGUE = { x: 60, y: 24, width: 840, height: 64 };

// Item definitions: id -> label and the colour of its drawn icon.
export const ITEMS = {
  fish: { label: 'Silver fish', color: '#c8d6e5' },
  oil: { label: 'Oil can', color: '#d98e32' },
  key: { label: 'Brass key', color: '#e8c15a' },
  wick: { label: 'Spare wick', color: '#f2e6c9' },
  matches: { label: 'Matches', color: '#c0392b' },
};
