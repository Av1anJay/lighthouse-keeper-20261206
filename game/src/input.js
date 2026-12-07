// Mouse (and touch) input: hover tracking, hotspot clicks, inventory
// selection, and the cursor that says what will answer back.
import { INVENTORY } from './config.js';
import { SCENES } from './data.js';

export class Input {
  constructor(canvas, state, onAction) {
    this.canvas = canvas;
    this.state = state;
    this.onAction = onAction; // (soundName) => void
    canvas.addEventListener('mousemove', (e) => this.onMove(e));
    canvas.addEventListener('click', (e) => this.onClick(e));
  }

  pos(e) {
    const r = this.canvas.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * (this.canvas.width / r.width),
      y: (e.clientY - r.top) * (this.canvas.height / r.height),
    };
  }

  hotspotAt(x, y) {
    const scene = SCENES[this.state.scene];
    return scene.hotspots.find((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) || null;
  }

  inventoryAt(x, y) {
    const { y: iy, height } = INVENTORY;
    if (y < iy || y > iy + height) return null;
    const idx = Math.floor((x - 620) / (56 + 6));
    if (idx < 0 || idx >= this.state.inventory.length) return null;
    return this.state.inventory[idx];
  }

  onMove(e) {
    const { x, y } = this.pos(e);
    const hs = this.hotspotAt(x, y);
    this.state.hover = hs ? hs.id : null;
    const item = this.inventoryAt(x, y);
    this.canvas.style.cursor = hs ? 'pointer' : item ? 'pointer' : 'default';
  }

  onClick(e) {
    const { x, y } = this.pos(e);
    const state = this.state;
    if (state.flags.won) { this.reset(state); return; }
    const item = this.inventoryAt(x, y);
    if (item) {
      state.selected = state.selected === item ? null : item;
      this.onAction('click');
      return;
    }
    const hs = this.hotspotAt(x, y);
    if (!hs) {
      // Clicked empty ground: walk there, nothing more.
      state.selected = null;
      state.walkTo(x, null);
      this.onAction('click');
      return;
    }
    // Walk to the hotspot first, then act — walking and using answer at once.
    state.walkTo(hs.x + hs.w / 2, () => {
      const sound = state.interact(hs.id);
      state.afterInteract();
      this.onAction(sound);
    });
    this.onAction('click');
  }

  reset(state) {
    const fresh = new (Object.getPrototypeOf(state).constructor)();
    Object.assign(state, fresh);
  }
}
