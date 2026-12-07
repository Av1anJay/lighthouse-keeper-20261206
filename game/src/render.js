// All painting: three scenes, the heroine Mara, hotspots, the inventory
// strip, dialogue box and the win banner. Everything is drawn in code.
import { VIEW, FLOOR_Y, INVENTORY, DIALOGUE, ITEMS } from './config.js';
import { SCENES } from './data.js';

export class Renderer {
  constructor(canvas) {
    this.cv = canvas;
    this.ctx = canvas.getContext('2d');
  }

  draw(state, time) {
    const c = this.ctx;
    c.clearRect(0, 0, VIEW.width, VIEW.height);
    if (state.scene === 'cliff') this.drawCliff(c, state, time);
    else if (state.scene === 'keeper') this.drawKeeper(c, state, time);
    else this.drawLantern(c, state, time);
    this.drawHero(c, state, time);
    this.drawHotspotHints(c, state);
    this.drawInventory(c, state);
    this.drawDialogue(c, state);
    if (state.flags.won) this.drawWin(c, state);
    if (state.scene === 'cliff' && !state.flags.won) this.drawTitle(c);
  }

  // ---------- shared helpers ----------
  sky(c, top, bottom) {
    const g = c.createLinearGradient(0, 0, 0, 420);
    g.addColorStop(0, top); g.addColorStop(1, bottom);
    c.fillStyle = g; c.fillRect(0, 0, VIEW.width, 420);
  }
  ground(c, color) { c.fillStyle = color; c.fillRect(0, FLOOR_Y, VIEW.width, VIEW.height - FLOOR_Y); }
  text(c, s, x, y, size, color, align = 'left', bold = false) {
    c.fillStyle = color;
    c.font = `${bold ? 'bold ' : ''}${size}px Georgia, serif`;
    c.textAlign = align; c.textBaseline = 'alphabetic';
    c.fillText(s, x, y);
  }
  roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }

  // ---------- scene: cliff ----------
  drawCliff(c, state, time) {
    this.sky(c, '#2c3e57', '#7d8ea3');
    // storm clouds
    c.fillStyle = 'rgba(40,52,70,0.85)';
    for (const [x, y, w] of [[60, 40, 220], [380, 24, 260], [700, 55, 200]]) {
      c.beginPath(); c.ellipse(x + Math.sin(time * 0.1 + x) * 6, y, w / 2, 26, 0, 0, Math.PI * 2); c.fill();
    }
    // sea
    c.fillStyle = '#33566e'; c.fillRect(0, 300, VIEW.width, 162);
    c.strokeStyle = 'rgba(255,255,255,0.25)'; c.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      const y = 320 + i * 24;
      c.beginPath();
      for (let x = 0; x <= 960; x += 40) c.lineTo(x, y + Math.sin(time * 1.5 + x * 0.02 + i) * 4);
      c.stroke();
    }
    // ship on the horizon
    const sx = 130 + Math.sin(time * 0.4) * 8, sy = 330;
    c.fillStyle = '#1d2733';
    c.fillRect(sx, sy - 26, 90, 10); c.fillRect(sx + 20, sy - 52, 6, 28); c.fillRect(sx + 55, sy - 44, 6, 20);
    c.fillStyle = '#e8d8a8'; c.beginPath(); c.moveTo(sx + 26, sy - 52); c.lineTo(sx + 26, sy - 28); c.lineTo(sx + 52, sy - 28); c.closePath(); c.fill();
    // cliff ground
    this.ground(c, '#4a4238');
    c.fillStyle = '#5d5344'; c.fillRect(0, FLOOR_Y, VIEW.width, 10);
    // lighthouse tower
    c.fillStyle = '#e8e2d4'; c.fillRect(560, 120, 92, 342);
    c.fillStyle = '#b3402e'; c.fillRect(560, 170, 92, 26); c.fillRect(560, 260, 92, 26); c.fillRect(560, 350, 92, 26);
    c.fillStyle = '#2c3e57'; c.fillRect(548, 84, 116, 40);
    c.fillStyle = state.flags.lampLit ? '#ffe9a8' : '#3a4a5e';
    c.fillRect(566, 92, 80, 24);
    if (state.flags.lampLit) {
      c.fillStyle = 'rgba(255,233,168,0.25)';
      c.beginPath(); c.moveTo(606, 104); c.lineTo(960, 60); c.lineTo(960, 150); c.closePath(); c.fill();
    }
    c.fillStyle = '#6b4a2a'; c.fillRect(592, 380, 34, 82); // door
    c.fillStyle = '#e8c15a'; c.beginPath(); c.arc(620, 422, 4, 0, Math.PI * 2); c.fill();
    // gull on a post
    c.fillStyle = '#6b4a2a'; c.fillRect(240, 300, 10, 162);
    this.drawGull(c, 245, 268, time, state.flags.gullFed);
    // tide pool
    c.fillStyle = '#2e5a6e'; c.beginPath(); c.ellipse(135, 432, 75, 28, 0, 0, Math.PI * 2); c.fill();
    if (!state.flags.fishTaken) {
      c.fillStyle = '#c8d6e5';
      c.beginPath(); c.ellipse(120 + Math.sin(time * 2) * 10, 430, 12, 5, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(155, 436, 9, 4, 0, 0, Math.PI * 2); c.fill();
    }
    // oil barrel
    c.fillStyle = '#7a5a2e'; c.fillRect(760, 372, 84, 90);
    c.fillStyle = '#5d4423'; c.fillRect(760, 392, 84, 8); c.fillRect(760, 432, 84, 8);
    this.text(c, SCENES.cliff.name, 936, 478, 15, '#d8cdb8', 'right', true);
  }

  drawGull(c, x, y, time, fed) {
    const bob = Math.sin(time * 2) * 2;
    c.fillStyle = '#dfe3e6';
    c.beginPath(); c.ellipse(x, y + bob, 26, 16, 0, 0, Math.PI * 2); c.fill(); // body
    c.beginPath(); c.arc(x + 20, y - 12 + bob, 10, 0, Math.PI * 2); c.fill(); // head
    c.fillStyle = '#e8a13a'; c.beginPath(); c.moveTo(x + 28, y - 14 + bob); c.lineTo(x + 40, y - 10 + bob); c.lineTo(x + 28, y - 8 + bob); c.closePath(); c.fill();
    c.fillStyle = '#20242a'; c.beginPath(); c.arc(x + 23, y - 14 + bob, 2, 0, Math.PI * 2); c.fill();
    c.fillStyle = fed ? '#f2f2f2' : '#c9ccd0';
    c.beginPath(); c.ellipse(x - 8, y - 10 + bob, 22, 7, -0.5, 0, Math.PI * 2); c.fill(); // white wing
  }

  // ---------- scene: keeper's room ----------
  drawKeeper(c, state) {
    this.sky(c, '#3a2f26', '#5d4a33');
    c.fillStyle = '#6b5138'; c.fillRect(0, 0, VIEW.width, FLOOR_Y); // wall
    c.fillStyle = '#8a6f4d'; c.fillRect(0, FLOOR_Y, VIEW.width, 8);
    this.ground(c, '#4a3826');
    // window with rain
    c.fillStyle = '#1d2f45'; c.fillRect(430, 90, 150, 170);
    c.strokeStyle = 'rgba(200,220,240,0.5)'; c.lineWidth = 1;
    for (let i = 0; i < 8; i++) {
      const x = 440 + i * 18;
      c.beginPath(); c.moveTo(x, 100); c.lineTo(x - 10, 250); c.stroke();
    }
    c.strokeStyle = '#3a2f26'; c.lineWidth = 6;
    c.strokeRect(430, 90, 150, 170);
    c.beginPath(); c.moveTo(505, 90); c.lineTo(505, 260); c.moveTo(430, 175); c.lineTo(580, 175); c.stroke();
    // drawer chest
    c.fillStyle = '#5d4423'; c.fillRect(120, 250, 130, 212);
    c.fillStyle = '#7a5a2e'; c.fillRect(130, 262, 110, 60); c.fillRect(130, 336, 110, 60); c.fillRect(130, 410, 110, 40);
    c.fillStyle = '#e8c15a';
    c.beginPath(); c.arc(185, 292, 5, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(185, 366, 5, 0, Math.PI * 2); c.fill();
    // coat on hook
    c.fillStyle = '#2e4a3a'; c.beginPath(); c.moveTo(375, 210); c.lineTo(420, 210); c.lineTo(432, 360); c.lineTo(363, 360); c.closePath(); c.fill();
    c.fillStyle = '#22382c'; c.fillRect(368, 210, 12, 150);
    // portrait
    c.fillStyle = '#c8a24a'; c.fillRect(620, 130, 110, 140);
    c.fillStyle = '#2c3e57'; c.fillRect(630, 140, 90, 120);
    c.fillStyle = '#e8c9a0'; c.beginPath(); c.arc(675, 185, 22, 0, Math.PI * 2); c.fill(); // face
    c.fillStyle = '#e8e2d4'; c.beginPath(); c.arc(675, 180, 24, Math.PI, 0); c.fill(); // beard
    c.fillStyle = '#3a2f26'; c.fillRect(660, 228, 30, 32);
    // spiral stairs
    c.fillStyle = '#3a3f45';
    for (let i = 0; i < 7; i++) c.fillRect(800, 200 + i * 38, 100, 12);
    c.fillStyle = '#6b6f75'; c.fillRect(800, 180, 8, 282);
    // door back outside
    c.fillStyle = '#4a3826'; c.fillRect(30, 380, 80, 82);
    c.strokeStyle = '#e8c15a'; c.lineWidth = 3; c.strokeRect(30, 380, 80, 82);
    this.text(c, SCENES.keeper.name, 936, 478, 15, '#d8cdb8', 'right', true);
  }

  // ---------- scene: lantern room ----------
  drawLantern(c, state, time) {
    this.sky(c, '#1d2f45', '#33566e');
    c.fillStyle = '#2c3e57'; c.fillRect(0, 0, VIEW.width, FLOOR_Y);
    c.fillStyle = '#3a4a5e'; c.fillRect(0, FLOOR_Y, VIEW.width, 8);
    this.ground(c, '#232c38');
    // storm windows
    for (const x of [80, 730]) {
      c.fillStyle = '#16222f'; c.fillRect(x, 120, 150, 180);
      c.strokeStyle = 'rgba(200,220,240,0.4)'; c.lineWidth = 1;
      for (let i = 0; i < 6; i++) { const wx = x + 10 + i * 22; c.beginPath(); c.moveTo(wx, 130); c.lineTo(wx - 12, 290); c.stroke(); }
      c.strokeStyle = '#6b6f75'; c.lineWidth = 6; c.strokeRect(x, 120, 150, 180);
    }
    // the great lamp
    const lx = 480, ly = 150;
    c.fillStyle = '#8a6f4d'; c.fillRect(lx - 80, 370, 160, 16);
    c.fillStyle = '#5d4423'; c.fillRect(lx - 60, 386, 120, 76);
    c.strokeStyle = '#c8a24a'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(lx - 70, 370); c.lineTo(lx - 70, 180); c.moveTo(lx + 70, 370); c.lineTo(lx + 70, 180); c.stroke();
    c.fillStyle = 'rgba(200,220,240,0.18)'; c.fillRect(lx - 70, 180, 140, 190);
    // lamp glass glow
    if (state.flags.lampLit) {
      const flick = 0.85 + Math.sin(time * 6) * 0.08;
      c.fillStyle = `rgba(255,220,120,${0.75 * flick})`;
      c.beginPath(); c.arc(lx, 280, 46, 0, Math.PI * 2); c.fill();
      c.fillStyle = `rgba(255,233,168,${0.3 * flick})`;
      c.beginPath(); c.moveTo(lx, 280); c.lineTo(960, 180); c.lineTo(960, 380); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(lx, 280); c.lineTo(0, 180); c.lineTo(0, 380); c.closePath(); c.fill();
    } else {
      c.fillStyle = '#3a4a5e'; c.beginPath(); c.arc(lx, 280, 40, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = '#2c2f33'; c.fillRect(lx - 14, 300, 28, 40); // burner
    c.fillStyle = state.flags.lampWicked ? '#f2e6c9' : '#6b5a3a';
    c.fillRect(lx - 3, 288, 6, 16); // wick
    // logbook on a stand
    c.fillStyle = '#5d4423'; c.fillRect(700, 330, 120, 80);
    c.fillStyle = '#f2e6c9'; c.fillRect(712, 340, 96, 58);
    c.strokeStyle = '#8a6f4d'; c.lineWidth = 1;
    for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(718, 352 + i * 12); c.lineTo(802, 352 + i * 12); c.stroke(); }
    // stairs down
    c.fillStyle = '#3a3f45'; c.fillRect(30, 380, 80, 82);
    c.strokeStyle = '#e8c15a'; c.lineWidth = 3; c.strokeRect(30, 380, 80, 82);
    this.text(c, SCENES.lantern.name, 936, 478, 15, '#d8cdb8', 'right', true);
  }

  // ---------- heroine Mara ----------
  drawHero(c, state, time) {
    const x = state.hero.x, y = FLOOR_Y;
    const bob = state.hero.walking ? Math.abs(Math.sin(time * 10)) * 3 : 0;
    const f = state.hero.facing;
    c.save(); c.translate(x, y - bob); c.scale(f, 1);
    // legs
    c.strokeStyle = '#2c3e57'; c.lineWidth = 7; c.lineCap = 'round';
    const swing = state.hero.walking ? Math.sin(time * 10) * 10 : 0;
    c.beginPath(); c.moveTo(0, -52); c.lineTo(-6 + swing, 0); c.moveTo(0, -52); c.lineTo(6 - swing, 0); c.stroke();
    // coat
    c.fillStyle = '#b3402e';
    c.beginPath(); c.moveTo(-14, -96); c.lineTo(14, -96); c.lineTo(18, -48); c.lineTo(-18, -48); c.closePath(); c.fill();
    // head + hair
    c.fillStyle = '#e8c9a0'; c.beginPath(); c.arc(0, -112, 13, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#3a2f26'; c.beginPath(); c.arc(0, -116, 13, Math.PI, 0); c.fill();
    c.fillRect(-13, -116, 6, 26); c.fillRect(7, -116, 6, 26);
    // arm reaching toward facing
    c.strokeStyle = '#b3402e'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(6, -88); c.lineTo(20, -70); c.stroke();
    c.restore();
  }

  // ---------- hotspot hints, inventory, dialogue, win ----------
  drawHotspotHints(c, state) {
    if (!state.hover) return;
    const scene = SCENES[state.scene];
    const hs = scene.hotspots.find((h) => h.id === state.hover);
    if (!hs) return;
    c.strokeStyle = '#ffe9a8'; c.lineWidth = 2; c.setLineDash([6, 4]);
    c.strokeRect(hs.x, hs.y, hs.w, hs.h); c.setLineDash([]);
    const label = state.selected ? `Use ${ITEMS[state.selected].label} on ${hs.label}` : hs.label;
    this.text(c, label, 480, 520, 16, '#ffe9a8', 'center', true);
  }

  drawInventory(c, state) {
    const { x, y, slot, gap, height } = INVENTORY;
    c.fillStyle = 'rgba(16,24,38,0.85)'; c.fillRect(0, 486, VIEW.width, 54);
    this.text(c, 'Inventory', 24, 478, 13, '#d8cdb8', 'left', true);
    state.inventory.forEach((id, i) => {
      const sx = 620 + i * (slot + gap);
      const sel = state.selected === id;
      c.fillStyle = sel ? '#ffe9a8' : '#2c3e57';
      this.roundRect(c, sx, y, slot, height, 6); c.fill();
      c.strokeStyle = sel ? '#e8c15a' : '#6b6f75'; c.lineWidth = 2; c.stroke();
      this.drawItemIcon(c, id, sx + slot / 2, y + height / 2);
      this.text(c, ITEMS[id].label, sx + slot / 2, y + height + 14, 10, '#d8cdb8', 'center');
    });
    if (state.inventory.length === 0) this.text(c, '(empty — click things to pick them up)', 620, 512, 12, '#8a94a3', 'left');
  }

  drawItemIcon(c, id, x, y) {
    c.save(); c.translate(x, y);
    if (id === 'fish') { c.fillStyle = '#c8d6e5'; c.beginPath(); c.ellipse(0, 0, 14, 6, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.moveTo(-12, 0); c.lineTo(-20, -6); c.lineTo(-20, 6); c.closePath(); c.fill(); }
    else if (id === 'oil') { c.fillStyle = '#d98e32'; c.fillRect(-10, -8, 20, 16); c.fillStyle = '#8a5a1e'; c.fillRect(-4, -14, 8, 6); }
    else if (id === 'key') { c.strokeStyle = '#e8c15a'; c.lineWidth = 4; c.beginPath(); c.arc(-6, 0, 7, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.moveTo(1, 0); c.lineTo(16, 0); c.moveTo(12, 0); c.lineTo(12, 6); c.moveTo(16, 0); c.lineTo(16, 6); c.stroke(); }
    else if (id === 'wick') { c.strokeStyle = '#f2e6c9'; c.lineWidth = 4; c.beginPath(); c.moveTo(-12, 10); c.quadraticCurveTo(0, -14, 12, -8); c.stroke(); }
    else if (id === 'matches') { c.fillStyle = '#c0392b'; c.fillRect(-12, -8, 24, 16); c.fillStyle = '#f2e6c9'; c.fillRect(-12, -8, 24, 4); }
    c.restore();
  }

  drawDialogue(c, state) {
    if (state.time > state.dialogue.until) return;
    const { x, y, width, height } = DIALOGUE;
    c.fillStyle = 'rgba(16,24,38,0.92)'; this.roundRect(c, x, y, width, height, 8); c.fill();
    c.strokeStyle = '#e8c15a'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#f2e6c9'; c.font = '16px Georgia, serif'; c.textAlign = 'left'; c.textBaseline = 'top';
    this.wrapText(c, state.dialogue.text, x + 14, y + 10, width - 28, 20);
  }

  wrapText(c, text, x, y, maxW, lh) {
    const words = text.split(' ');
    let line = '', yy = y;
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (c.measureText(test).width > maxW && line) { c.fillText(line, x, yy); line = w; yy += lh; }
      else line = test;
    }
    if (line) c.fillText(line, x, yy);
  }

  drawWin(c, state) {
    c.fillStyle = 'rgba(16,24,38,0.55)'; c.fillRect(0, 0, VIEW.width, VIEW.height);
    c.fillStyle = '#ffe9a8'; c.font = 'bold 44px Georgia, serif'; c.textAlign = 'center';
    c.fillText('THE LIGHT IS LIT', 480, 240);
    c.fillStyle = '#f2e6c9'; c.font = '18px Georgia, serif';
    c.fillText('The ship turns away from the rocks. Mara did what the keeper asked.', 480, 280);
    c.fillText('Click anywhere to play again.', 480, 312);
  }

  drawTitle(c) {
    c.fillStyle = 'rgba(16,24,38,0.75)'; c.fillRect(180, 100, 600, 84);
    c.strokeStyle = '#e8c15a'; c.lineWidth = 2; c.strokeRect(180, 100, 600, 84);
    c.fillStyle = '#ffe9a8'; c.font = 'bold 30px Georgia, serif'; c.textAlign = 'center';
    c.fillText("The Lighthouse Keeper's Last Light", 480, 138);
    c.fillStyle = '#f2e6c9'; c.font = '15px Georgia, serif';
    c.fillText('A point-and-click adventure — click the world, talk, collect, and light the lamp.', 480, 168);
  }
}
