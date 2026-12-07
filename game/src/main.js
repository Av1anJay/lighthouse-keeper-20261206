// The Lighthouse Keeper's Last Light — entry point.
// Boots the game loop, wires input and sound, and exposes a tiny headless
// hook (window.__game) so a scripted playthrough can be driven and checked.
import { GameState } from './state.js';
import { Renderer } from './render.js';
import { Input } from './input.js';
import { Sfx } from './audio.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const state = new GameState();
const renderer = new Renderer(canvas);
const sfx = new Sfx();

const input = new Input(canvas, state, (sound) => {
  if (sound === 'pickup') sfx.pickup();
  else if (sound === 'unlock') sfx.unlock();
  else if (sound === 'deny') sfx.deny();
  else if (sound === 'talk') sfx.talk();
  else if (sound === 'win') sfx.win();
  else sfx.click();
});

// Staged screenshot scenes: ?shot=title|cliff|keeper|lantern|win
const shot = new URLSearchParams(location.search).get('shot');
if (shot) stageShot(state, shot);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  state.update(dt);
  renderer.draw(state, now / 1000);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Headless hook: lets a test drive the real rules to the win state.
window.__game = {
  state,
  // Walk instantly to a hotspot and act on it, exactly as a click does
  // after the walk finishes.
  act(id) {
    state.hero.x = 480;
    const sound = state.interact(id);
    state.afterInteract();
    return sound;
  },
  select(item) { state.selected = item; },
  inventory() { return [...state.inventory]; },
};
