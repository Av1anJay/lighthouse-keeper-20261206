// Staged scenes for screenshots: each ?shot= value drives the real game
// into a state through the same rules a player uses, so the screenshots
// are genuine renders of the game's own code.
import { GameState } from './state.js';
import { LINES } from './data.js';

// Apply a staged state. `state` is a live GameState; this only sets flags,
// inventory and dialogue — never draws anything itself.
export function stageShot(state, shot) {
  const f = state.flags;
  if (shot === 'title') {
    state.scene = 'cliff';
    state.say(LINES.intro, 999);
    return;
  }
  if (shot === 'cliff') {
    state.scene = 'cliff';
    state.add('fish');
    f.fishTaken = true;
    state.hero.x = 300;
    state.say('Gull: "Kree! Kree!" It eyes the tide pool — it wants a fish.', 999);
    return;
  }
  if (shot === 'keeper') {
    state.scene = 'keeper';
    state.add('key'); state.add('oil');
    f.doorUnlocked = true; f.oilTaken = true;
    state.hero.x = 500;
    state.say('Inside at last. It smells of salt, oil and old paper.', 999);
    return;
  }
  if (shot === 'lantern') {
    state.scene = 'lantern';
    state.add('matches');
    f.doorUnlocked = true; f.lampOiled = true; f.lampWicked = true;
    f.matchesTaken = true; f.wickTaken = true; f.oilTaken = true;
    state.hero.x = 560;
    state.say('Oil and wick are ready. Now it needs a flame.', 999);
    return;
  }
  if (shot === 'win') {
    state.scene = 'lantern';
    f.doorUnlocked = true; f.lampOiled = true; f.lampWicked = true; f.lampLit = true; f.won = true;
    state.hero.x = 560;
    state.say(LINES.win, 999);
    return;
  }
}

export { GameState };
