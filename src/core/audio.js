// Lightweight procedural WebAudio wake-up kit. No external assets are needed:
// every footstep, engine note and UI chime is synthesised in the browser.

export class AudioKit {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.volume = 0.7;
    this.radioVolume = 0.7;
    this.muted = false;
    this.noiseBuf = null;
    this._lastStep = 0;
    this.engine = null;
  }

  unlock() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : this.volume;
      this.master.connect(this.ctx.destination);
      // white-noise buffer shared by footsteps, landings and crashes
      const len = Math.floor(this.ctx.sampleRate * 0.6);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
    } catch { this.ctx = null; }
  }

  setVolume(v) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.master) this.master.gain.value = this.muted ? 0 : this.volume;
  }

  setMuted(m) {
    this.muted = !!m;
    if (this.master) this.master.gain.value = this.muted ? 0 : this.volume;
  }

  setRadioVolume(v) { this.radioVolume = Math.max(0, Math.min(1, v)); }

  _tone(freq, dur, type = 'sine', gain = 0.12, slideTo = null, delay = 0) {
    if (!this.ctx || this.muted) return;
    try {
      const t = this.ctx.currentTime + delay;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + Math.min(0.02, dur * 0.25));
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(this.master);
      o.start(t); o.stop(t + dur + 0.03);
    } catch { /* audio is optional */ }
  }

  _noise(dur, gain = 0.15, freq = 900, q = 0.8, type = 'bandpass', delay = 0) {
    if (!this.ctx || this.muted || !this.noiseBuf) return;
    try {
      const t = this.ctx.currentTime + delay;
      const s = this.ctx.createBufferSource();
      s.buffer = this.noiseBuf;
      const f = this.ctx.createBiquadFilter();
      f.type = type; f.frequency.value = freq; f.Q.value = q;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(gain, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f); f.connect(g); g.connect(this.master);
      s.start(t); s.stop(t + dur + 0.03);
    } catch { /* ignore */ }
  }

  ui() { this._tone(620, 0.08, 'triangle', 0.07, 880); }
  uiBack() { this._tone(520, 0.09, 'triangle', 0.06, 380); }

  footstep(sprinting, mode = 'world', _pos) {
    const now = performance.now();
    if (now - this._lastStep < 130) return;
    this._lastStep = now;
    const indoor = mode !== 'world';
    this._noise(sprinting ? 0.09 : 0.075, indoor ? 0.09 : 0.075, indoor ? 320 : 480 + Math.random() * 240, 1.1);
    if (indoor) this._tone(72 + Math.random() * 12, 0.08, 'sine', 0.05);
  }

  jump() { this._tone(230, 0.16, 'sine', 0.08, 380); this._noise(0.08, 0.04, 900); }
  land() { this._noise(0.14, 0.14, 180, 0.6, 'lowpass'); this._tone(64, 0.12, 'sine', 0.09); }
  door() { this._noise(0.24, 0.09, 260, 0.7, 'lowpass'); this._tone(110, 0.2, 'triangle', 0.06, 70); }
  pickup() { this._tone(660, 0.1, 'triangle', 0.09, 990); this._tone(990, 0.14, 'triangle', 0.07, 1320, 0.07); }
  cash() {
    this._tone(880, 0.1, 'triangle', 0.08, 1320);
    this._tone(1320, 0.12, 'triangle', 0.07, 1760, 0.07);
    this._tone(1760, 0.22, 'triangle', 0.06, 1760, 0.14);
  }
  mission() {
    this._tone(392, 0.22, 'triangle', 0.09, 392);
    this._tone(523, 0.22, 'triangle', 0.09, 523, 0.14);
    this._tone(659, 0.26, 'triangle', 0.09, 659, 0.28);
    this._tone(784, 0.5, 'triangle', 0.1, 784, 0.42);
  }
  fail() { this._tone(330, 0.3, 'sawtooth', 0.06, 160); }
  crash() { this._noise(0.25, 0.2, 220, 0.7, 'lowpass'); this._tone(90, 0.2, 'square', 0.06, 50); }
  horn() { this._tone(390, 0.32, 'square', 0.05); this._tone(494, 0.32, 'square', 0.035); }
  splash() { this._noise(0.5, 0.15, 700, 0.4, 'lowpass'); }
  radio() { this._tone(1240, 0.06, 'square', 0.035); this._noise(0.12, 0.03, 1800, 1); }

  // Continuous engine note for the active vehicle.
  startEngine() {
    if (!this.ctx || this.engine) return;
    try {
      const o1 = this.ctx.createOscillator();
      const o2 = this.ctx.createOscillator();
      const f = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      o1.type = 'sawtooth'; o2.type = 'triangle';
      o1.frequency.value = 52; o2.frequency.value = 26;
      f.type = 'lowpass'; f.frequency.value = 320; f.Q.value = 2.2;
      g.gain.value = 0.0001;
      o1.connect(f); o2.connect(f); f.connect(g); g.connect(this.master);
      o1.start(); o2.start();
      this.engine = { o1, o2, f, g };
    } catch { this.engine = null; }
  }

  setEngine(speedNorm, throttle) {
    if (!this.engine || !this.ctx) return;
    try {
      const t = this.ctx.currentTime;
      const base = 46 + speedNorm * 115 + (throttle ? 12 : 0);
      this.engine.o1.frequency.setTargetAtTime(base, t, 0.08);
      this.engine.o2.frequency.setTargetAtTime(base * 0.5, t, 0.08);
      this.engine.f.frequency.setTargetAtTime(260 + speedNorm * 900 + (throttle ? 220 : 0), t, 0.1);
      const vol = (0.035 + 0.05 * speedNorm + (throttle ? 0.025 : 0)) * this.radioVolume;
      this.engine.g.gain.setTargetAtTime(Math.max(0.0001, vol), t, 0.1);
    } catch { /* ignore */ }
  }

  stopEngine() {
    if (!this.engine) return;
    try {
      const { o1, o2, g } = this.engine;
      const t = this.ctx.currentTime;
      g.gain.setTargetAtTime(0.0001, t, 0.08);
      o1.stop(t + 0.5); o2.stop(t + 0.5);
    } catch { /* ignore */ }
    this.engine = null;
  }
}
