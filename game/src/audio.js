// Synthesized sound effects only — no audio files. A tiny WebAudio
// helper: short blips, chimes and a low foghorn for the win.
export class Sfx {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }
  ensure() {
    if (!this.ctx) {
      try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { this.ctx = null; }
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }
  tone(freq, dur, type = 'sine', vol = 0.08, when = 0) {
    if (this.muted || !this.ctx) return;
    const t0 = this.ctx.currentTime + when;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(this.ctx.destination);
    o.start(t0); o.stop(t0 + dur + 0.02);
  }
  click() { this.ensure(); this.tone(660, 0.06, 'triangle', 0.05); }
  pickup() { this.ensure(); this.tone(520, 0.08, 'sine', 0.07); this.tone(780, 0.12, 'sine', 0.07, 0.07); }
  unlock() { this.ensure(); this.tone(220, 0.1, 'square', 0.05); this.tone(330, 0.14, 'square', 0.05, 0.1); }
  deny() { this.ensure(); this.tone(160, 0.16, 'sawtooth', 0.05); }
  talk() { this.ensure(); this.tone(440, 0.07, 'sine', 0.05); this.tone(554, 0.07, 'sine', 0.05, 0.08); }
  win() {
    this.ensure();
    [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.35, 'sine', 0.08, i * 0.14));
    this.tone(98, 1.1, 'sine', 0.09, 0.1); // foghorn low note
  }
}
