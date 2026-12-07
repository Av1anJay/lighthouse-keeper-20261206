// Game state: scene, inventory, flags, the walking heroine, dialogue
// and the puzzle chain. All interaction logic lives here; render.js only
// draws what this state says.
import { ITEMS } from './config.js';
import { LINES } from './data.js';

export class GameState {
  constructor() {
    this.scene = 'cliff';
    this.inventory = []; // item ids in order
    this.selected = null; // selected inventory item id, or null
    this.flags = {
      fishTaken: false, gullFed: false, keyTaken: false, doorUnlocked: false,
      oilTaken: false, wickTaken: false, matchesTaken: false,
      lampOiled: false, lampWicked: false, lampLit: false, won: false,
    };
    this.hero = { x: 480, y: 462, targetX: null, walking: false, facing: 1 };
    this.dialogue = { text: LINES.intro, until: 0 };
    this.hover = null; // hotspot id under the cursor
    this.pending = null; // hotspot to act on when walking finishes
    this.time = 0;
  }

  has(item) { return this.inventory.includes(item); }
  add(item) { if (!this.has(item)) this.inventory.push(item); }
  remove(item) { this.inventory = this.inventory.filter((i) => i !== item); }

  say(text, seconds = 4) {
    this.dialogue = { text, until: this.time + seconds };
  }

  // Walk toward a point; when arrived, run the queued interaction.
  walkTo(x, then) {
    this.hero.targetX = Math.max(40, Math.min(920, x));
    this.hero.walking = true;
    this.pending = then || null;
  }

  update(dt) {
    this.time += dt;
    if (this.hero.walking && this.hero.targetX !== null) {
      const dx = this.hero.targetX - this.hero.x;
      const step = 210 * dt;
      if (Math.abs(dx) <= step) {
        this.hero.x = this.hero.targetX;
        this.hero.walking = false;
        this.hero.targetX = null;
        const p = this.pending; this.pending = null;
        if (p) p();
      } else {
        this.hero.x += Math.sign(dx) * step;
        this.hero.facing = Math.sign(dx);
      }
    }
  }

  // The heart of the puzzle chain. Returns a sound name for audio.js.
  interact(hotspotId) {
    const f = this.flags;
    const sel = this.selected;
    const use = (item) => sel === item;
    switch (this.scene) {
      case 'cliff': return this.cliff(hotspotId, f, sel, use);
      case 'keeper': return this.keeper(hotspotId, f, sel, use);
      case 'lantern': return this.lantern(hotspotId, f, sel, use);
      default: return 'deny';
    }
  }

  cliff(id, f, sel, use) {
    switch (id) {
      case 'pool':
        if (f.fishTaken) { this.say('Only ripples now. The pool is empty.'); return 'deny'; }
        f.fishTaken = true; this.add('fish');
        this.say('You scoop a silver fish from the pool. It wriggles in your hand.');
        return 'pickup';
      case 'gull':
        if (f.gullFed) { this.say(LINES.gullAfter); return 'talk'; }
        if (use('fish')) {
          this.remove('fish'); f.gullFed = true;
          this.say(LINES.gullFed);
          return 'talk';
        }
        this.say(LINES.gullHungry);
        return 'talk';
      case 'barrel':
        if (f.oilTaken) { this.say('The barrel is nearly empty now.'); return 'deny'; }
        f.oilTaken = true; this.add('oil');
        this.say('You fill a small oil can from the barrel. It sloshes, heavy and promising.');
        return 'pickup';
      case 'door':
        if (f.doorUnlocked) { this.scene = 'keeper'; this.hero.x = 120; this.say('Inside at last. It smells of salt, oil and old paper.'); return 'unlock'; }
        if (f.keyTaken) {
          f.doorUnlocked = true; this.remove('key');
          this.scene = 'keeper'; this.hero.x = 120;
          this.say('The brass key turns with a satisfying clunk. The door swings open — inside at last.');
          return 'unlock';
        }
        this.say(LINES.needKey);
        return 'deny';
      case 'ship':
        this.say('A ship is fighting the swell, heading for the rocks. The lamp must burn tonight.');
        return 'talk';
      default: return 'deny';
    }
  }

  keeper(id, f, sel, use) {
    switch (id) {
      case 'drawer':
        if (f.wickTaken) { this.say('The drawer is empty now.'); return 'deny'; }
        f.wickTaken = true; this.add('wick');
        this.say('A spare wick, clean and pale, tucked under a folded chart.');
        return 'pickup';
      case 'coat':
        if (f.matchesTaken) { this.say('Just an old coat now.'); return 'deny'; }
        f.matchesTaken = true; this.add('matches');
        this.say('A box of matches in the coat pocket — dry, thank goodness.');
        return 'pickup';
      case 'portrait':
        this.say(f.lampLit ? 'Old Tomas smiles, or so it seems. The light is lit.' : 'Old Tomas, keeper for forty years. "Oil first, then wick, then flame," he used to say.');
        return 'talk';
      case 'stairs':
        this.scene = 'lantern'; this.hero.x = 120;
        this.say('Up the iron stairs, the wind humming through the glass.');
        return 'click';
      case 'exit':
        this.scene = 'cliff'; this.hero.x = 600;
        return 'click';
      default: return 'deny';
    }
  }

  lantern(id, f, sel, use) {
    switch (id) {
      case 'lamp': {
        if (f.lampLit) { this.say('The lamp burns bright and steady.'); return 'talk'; }
        if (use('matches') && f.lampOiled && f.lampWicked) {
          this.remove('matches'); f.lampLit = true; f.won = true;
          this.say(LINES.win, 6);
          return 'win';
        }
        if (use('oil') && !f.lampOiled) {
          this.remove('oil'); f.lampOiled = true;
          this.say('You pour the oil into the reservoir. It glints gold.');
          return 'pickup';
        }
        if (use('wick') && f.lampOiled && !f.lampWicked) {
          this.remove('wick'); f.lampWicked = true;
          this.say('You fit the fresh wick and trim it true.');
          return 'pickup';
        }
        if (use('wick') && !f.lampOiled) { this.say(LINES.wrongOrder); return 'deny'; }
        if (use('matches') && !f.lampOiled) { this.say(LINES.wrongOrder); return 'deny'; }
        if (use('matches') && f.lampOiled && !f.lampWicked) { this.say(LINES.needWick); return 'deny'; }
        if (!f.lampOiled) { this.say(LINES.needOilFirst); return 'talk'; }
        if (!f.lampWicked) { this.say(LINES.needWick); return 'talk'; }
        this.say(LINES.needFlame);
        return 'talk';
      }
      case 'window':
        this.say(f.lampLit ? 'Through the glass: the ship, safe now, turning for open water.' : 'Rain lashes the glass. The ship is closer now — it needs the light.');
        return 'talk';
      case 'logbook':
        this.say('"Nov 6: storm coming. If the lamp ever fails, oil first, then wick, then flame. Never the other way round."');
        return 'talk';
      case 'down':
        this.scene = 'keeper'; this.hero.x = 820;
        return 'click';
      default: return 'deny';
    }
  }

  // The gull drops the key the moment it is fed; check here so the
  // inventory appears without an extra click.
  afterInteract() {
    if (this.flags.gullFed && !this.flags.keyTaken) {
      this.flags.keyTaken = true;
      this.add('key');
      this.say('The gull drops a brass key at your feet — payment for the fish.');
    }
  }
}

export { ITEMS };
