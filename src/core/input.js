// Keyboard, mouse, pointer-lock and touch controls.
const KEY_ACTIONS = {
  forward: ['KeyW', 'ArrowUp'],
  back: ['KeyS', 'ArrowDown'],
  left: ['KeyA', 'ArrowLeft'],
  right: ['KeyD', 'ArrowRight'],
  run: ['ShiftLeft', 'ShiftRight'],
  jump: ['Space'],
  handbrake: ['Space'],
  confirm: ['Space', 'Enter'],
  interact: ['KeyE'],
  vehicle: ['KeyF'],
  menu: ['Escape'],
  phone: ['Tab'],
  horn: ['KeyH'],
  radio: ['KeyR'],
};
const BLOCK_DEFAULT = new Set(['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab']);

export class Input {
  constructor() {
    this.keys = new Set();
    this.justPressed = new Set();
    this.virtualDown = {};
    this.virtualPressed = new Set();
    this.runToggle = false;
    this.moveVec = { x: 0, y: 0 };
    this.lookDX = 0;
    this.lookDY = 0;
    this.zoomDelta = 0;
    this.dragging = false;
    this.canLock = () => false;
    this.sensitivity = 1.0;
    this.invertY = false;
    this.touchMode = false;
    this.lookPointer = null;
    this.joyPointer = null;
    this._bound = false;
  }

  detectTouch() {
    const params = new URLSearchParams(location.search);
    if (params.get('touch') === '1') return true;
    if (params.get('touch') === '0') return false;
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    return !!coarse && navigator.maxTouchPoints > 0;
  }

  attach() {
    if (this._bound) return;
    this._bound = true;
    this.touchMode = this.detectTouch();

    window.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (BLOCK_DEFAULT.has(e.code)) e.preventDefault();
      if (!this.keys.has(e.code)) {
        this.justPressed.add(e.code);
        // let main know about specific presses via action lookup in wasPressed
      }
      this.keys.add(e.code);
    });
    window.addEventListener('keyup', (e) => { this.keys.delete(e.code); });
    window.addEventListener('blur', () => { this.keys.clear(); });

    const canvas = document.getElementById('game');
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      this.dragging = true;
      if (this.canLock() && document.pointerLockElement !== canvas) {
        try {
          const p = canvas.requestPointerLock?.();
          if (p && p.catch) p.catch(() => {});
        } catch { /* ignore */ }
      }
    });
    window.addEventListener('mouseup', () => { this.dragging = false; });
    window.addEventListener('mousemove', (e) => {
      if (this.touchMode) return;
      const locked = document.pointerLockElement === canvas;
      if (!locked && !this.dragging) return;
      const mx = e.movementX || 0, my = e.movementY || 0;
      const mul = locked ? 1 : 1.15;
      this.lookDX += mx * mul;
      this.lookDY += my * mul;
    });
    canvas.addEventListener('wheel', (e) => {
      this.zoomDelta += Math.sign(e.deltaY);
      e.preventDefault();
    }, { passive: false });

    // ---- Touch controls ----------------------------------------------------
    this._setupJoystick();
    this._setupLookZone();
    this._setupButton('tb-jump', 'jump');
    this._setupButton('tb-interact', 'interact');
    this._setupButton('tb-exit', 'vehicle');
    const runBtn = document.getElementById('tb-run');
    if (runBtn) {
      runBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.runToggle = !this.runToggle;
        runBtn.classList.toggle('on', this.runToggle);
      });
    }
  }

  _setupJoystick() {
    const joy = document.getElementById('joystick');
    const knob = document.getElementById('joy-knob');
    const base = document.getElementById('joy-base');
    if (!joy || !knob || !base) return;
    const maxR = 44;
    const reset = () => {
      this.joyPointer = null;
      this.moveVec.x = 0; this.moveVec.y = 0;
      knob.style.transform = 'translate(0px, 0px)';
      joy.classList.remove('active');
    };
    joy.addEventListener('pointerdown', (e) => {
      if (this.joyPointer !== null) return;
      e.preventDefault();
      this.joyPointer = e.pointerId;
      try { joy.setPointerCapture?.(e.pointerId); } catch { /* synthetic / already-released pointers */ }
      joy.classList.add('active');
      this._moveJoystick(e, base, knob, maxR);
    });
    joy.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.joyPointer) return;
      e.preventDefault();
      this._moveJoystick(e, base, knob, maxR);
    });
    const end = (e) => { if (e.pointerId === this.joyPointer) reset(); };
    joy.addEventListener('pointerup', end);
    joy.addEventListener('pointercancel', end);
    joy.addEventListener('lostpointercapture', end);
  }

  _moveJoystick(e, base, knob, maxR) {
    const r = base.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let dx = e.clientX - cx, dy = e.clientY - cy;
    const len = Math.hypot(dx, dy);
    const cap = r.width * 0.36;
    if (len > cap) { dx = (dx / len) * cap; dy = (dy / len) * cap; }
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    const nx = dx / cap, ny = dy / cap;
    const dead = 0.14;
    const mag = Math.hypot(nx, ny);
    if (mag < dead) { this.moveVec.x = 0; this.moveVec.y = 0; return; }
    const scale = Math.min(1, (mag - dead + 0.04) / (1 - dead));
    this.moveVec.x = (nx / mag) * scale;
    this.moveVec.y = (-ny / mag) * scale;
  }

  _setupLookZone() {
    const zone = document.getElementById('look-zone');
    if (!zone) return;
    zone.addEventListener('pointerdown', (e) => {
      if (this.lookPointer !== null) return;
      e.preventDefault();
      this.lookPointer = e.pointerId;
      try { zone.setPointerCapture?.(e.pointerId); } catch { /* synthetic / already-released pointers */ }
      this._lookLast = { x: e.clientX, y: e.clientY };
    });
    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.lookPointer || !this._lookLast) return;
      e.preventDefault();
      const dx = e.clientX - this._lookLast.x, dy = e.clientY - this._lookLast.y;
      this._lookLast = { x: e.clientX, y: e.clientY };
      this.lookDX += dx * 1.25;
      this.lookDY += dy * 1.25;
    });
    const end = (e) => {
      if (e.pointerId === this.lookPointer) { this.lookPointer = null; this._lookLast = null; }
    };
    zone.addEventListener('pointerup', end);
    zone.addEventListener('pointercancel', end);
    zone.addEventListener('lostpointercapture', end);
  }

  _setupButton(id, action) {
    const el = document.getElementById(id);
    if (!el) return;
    const down = (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.pressVirtual(action);
      el.classList.add('on');
    };
    const up = (e) => {
      e.preventDefault();
      this.releaseVirtual(action);
      el.classList.remove('on');
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('pointerleave', (e) => { if (e.buttons) up(e); });
  }

  pressVirtual(action) {
    this.virtualDown[action] = true;
    this.virtualPressed.add(action);
  }
  releaseVirtual(action) {
    this.virtualDown[action] = false;
  }

  down(action) {
    if (this.virtualDown[action]) return true;
    if (action === 'run' && this.runToggle) return true;
    const codes = KEY_ACTIONS[action];
    if (!codes) return false;
    for (const c of codes) if (this.keys.has(c)) return true;
    return false;
  }

  wasPressed(action) {
    if (this.virtualPressed.has(action)) return true;
    const codes = KEY_ACTIONS[action];
    if (!codes) return false;
    for (const c of codes) if (this.justPressed.has(c)) return true;
    return false;
  }

  consumeLook() {
    const dx = this.lookDX, dy = this.lookDY;
    this.lookDX = 0; this.lookDY = 0;
    return { dx, dy };
  }

  consumeZoom() {
    const z = this.zoomDelta;
    this.zoomDelta = 0;
    return z;
  }

  endFrame() {
    this.justPressed.clear();
    this.virtualPressed.clear();
  }

  // Movement input combined from keyboard + joystick, in local (right, forward) axes.
  moveAxes() {
    let x = 0, y = 0;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) y += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) y -= 1;
    if (this.touchMode) {
      x += this.moveVec.x;
      y += this.moveVec.y;
    }
    const len = Math.hypot(x, y);
    if (len > 1) { x /= len; y /= len; }
    return { x, y, mag: Math.min(1, len) };
  }

  clearTransient() {
    this.justPressed.clear();
    this.virtualPressed.clear();
    this.lookDX = 0; this.lookDY = 0;
    this.zoomDelta = 0;
    this.dragging = false;
  }

  setRunToggle(v) {
    this.runToggle = !!v;
    document.getElementById('tb-run')?.classList.toggle('on', this.runToggle);
  }
}
