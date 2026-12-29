// REAL CITY CRIME – THE UNDERWORLD
// Browser prototype entry point: boots Nova City, wires menus / HUD / touch
// controls, and runs the story missions, vehicles, interiors and day-night loop.
import '@fontsource/barlow-condensed/500.css';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import './styles.css';
import * as THREE from 'three';
import { Stage } from './core/stage.js';
import { SkySystem } from './core/sky.js';
import { Input } from './core/input.js';
import { AudioKit } from './core/audio.js';
import { createMaterials, applyTimeToMaterials } from './core/materials.js';
import { clamp, angleDelta, damp } from './core/utils.js';
import { buildCity, groundYAt } from './world/city.js';
import { buildInteriors } from './world/interiors.js';
import {
  POINTS, SPEAKERS, HOME_ORIGIN, CAFE_ORIGIN, HOME_INTERACTIVES, CAFE_INTERACTIVES,
} from './world/layout.js';
import { Player } from './game/player.js';
import { GameCamera } from './game/camera.js';
import { createCharacter, CHARACTER_PRESETS } from './game/character.js';
import { VehicleManager } from './game/vehicle.js';
import { MissionManager, AMBIENT_TALK } from './game/missions.js';
import { drawMinimap, drawBigMap, locationName } from './game/minimap.js';

const $ = (id) => document.getElementById(id);
const SAVE_KEY = 'rcc-underworld-save-v1';
const PREFS_KEY = 'rcc-underworld-prefs-v1';

const HOME_DOOR = { x: -51.55, z: 46.85 };
const CAFE_DOOR = { x: -6.15, z: -1.82 };
const DANIEL = { x: -39.2, z: 10.5 };
const SARA_LOCAL = { x: 3.2, z: 0.9 };

const TIPS = [
  'Tip: Sprint with Shift. On touch, tap the sprint button to toggle it.',
  'Tip: Knock on the blue door of the Khan family home to head inside.',
  'Tip: You can drive almost any car in Nova City — look for the white markers on your map.',
  'Tip: Café Nova restores your energy. The counter is at the back of the room.',
  'Tip: Open the phone with Tab or Esc to check the city map, story log and settings.',
  'Tip: Dusk is the best time to see the city lights come on along the promenade.',
];

// ---------------------------------------------------------------------------
// Small persistence helpers
// ---------------------------------------------------------------------------
function readJSON(key) {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : null; } catch { return null; }
}
function writeJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}

const savedPrefs = readJSON(PREFS_KEY) || {};
let prefs = {
  quality: savedPrefs.quality || null,
  volume: typeof savedPrefs.volume === 'number' ? savedPrefs.volume : 0.7,
  radioVolume: typeof savedPrefs.radioVolume === 'number' ? savedPrefs.radioVolume : 0.7,
  sens: typeof savedPrefs.sens === 'number' ? savedPrefs.sens : 1,
  invertY: !!savedPrefs.invertY,
  muted: !!savedPrefs.muted,
};
function savePrefs() { writeJSON(PREFS_KEY, prefs); }

function defaultState() {
  return {
    money: 40, health: 100, stamina: 100, hour: 16.95, quality: 'high',
    sens: 1, invertY: false, volume: 0.7, radioVolume: 0.7, flags: {},
  };
}
function defaultStats() {
  return { walkMeters: 0, runMeters: 0, driveMeters: 0, missionsDone: 0, carsStolen: 0, playTime: 0 };
}
function freshStats() { return defaultStats(); }

function formatMoney(v) { return Math.max(0, Math.floor(v)).toLocaleString('en-US'); }
function formatHour(h) {
  const hh = Math.floor(h) % 24, mm = Math.floor((h - Math.floor(h)) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}
function formatDistance(m) {
  if (m >= 1000) return (m / 1000).toFixed(2) + ' km';
  return Math.round(m) + ' m';
}
function formatPlayTime(sec) {
  const s = Math.floor(sec), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
  return h > 0 ? `${h}h ${m}m` : `${m}m ${s % 60}s`;
}
const dist2 = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);

// ---------------------------------------------------------------------------
// Global game shell
// ---------------------------------------------------------------------------
const canvas = $('game');
const stage = new Stage(canvas);
const sky = new SkySystem(stage.scene);
const input = new Input();
input.attach();
const audio = new AudioKit();
const M = createMaterials();

const state = defaultState();
let stats = freshStats();
const collectedPickups = new Set();
let collectedTools = new Set();

let player, camera, vehicles, interiors, missions;
let mode = 'boot'; // 'boot' | 'title' | 'playing'
let started = false;      // whether a story is active behind pause / title
let paused = false;
let pauseTab = 'map';
let dialogueActive = false;
let transitioning = false;
let elapsed = 0;
let titleTime = 0;
let currentPrompt = null;
let npcs = [];
let lastTime = performance.now() / 1000;
let hudAccum = 0, minimapAccum = 0, saveAccum = 0;
let bannerTimer = null, bannerOutTimer = null;
let dialogueQueue = [], dialogueIndex = 0, dialogueOnDone = null;

const fx = { landPuff() { /* footsteps and landing audio carry the feedback */ } };

const game = {
  state, stats, audio, input, fx, world: null, interiors: null, player: null, camera: null,
  vehicles: null, missions: null, vehicleColliders: [],
  collectedPickups, paused: false, inputFrozen: false,
  say, save: () => saveGame(false), collectPickup, enterInterior, exitInterior,
  onCrash: (car, impact) => { if (impact > 11) toast('Careful — that’s Khan family paint!', 'bad'); },
  flashMoney: () => {
    const chip = document.querySelector('.money-chip');
    if (!chip) return;
    chip.classList.remove('flash'); void chip.offsetWidth; chip.classList.add('flash');
  },
  showBanner, toast,
  onStoryComplete() {},
};

// ---------------------------------------------------------------------------
// World boot
// ---------------------------------------------------------------------------
function updateLoading(text, frac) {
  const pct = Math.round(clamp(frac, 0, 1) * 100);
  $('loading-text').textContent = text;
  $('loading-pct').textContent = pct + '%';
  $('loading-fill').style.width = pct + '%';
}

function initialQuality() {
  if (prefs.quality) return prefs.quality;
  return input.touchMode ? 'low' : 'high';
}

function applyQuality(q, persist = true) {
  prefs.quality = q;
  state.quality = q;
  stage.setQuality(q);
  if (sky) {
    sky.setQuality(q);
    if (stage.renderer) {
      stage.renderer.shadowMap.enabled = q !== 'low';
      stage.renderer.shadowMap.needsUpdate = true;
    }
  }
  const sel = $('title-quality');
  if (sel) sel.value = q;
  document.querySelectorAll('#set-quality button').forEach((b) => b.classList.toggle('active', b.dataset.v === q));
  if (persist) savePrefs();
}

async function boot() {
  const tipEl = $('loading-tip');
  if (tipEl) tipEl.textContent = TIPS[Math.floor(Math.random() * TIPS.length)];
  mode = 'boot';
  const q = initialQuality();
  prefs.quality = q;
  state.quality = q;
  const sel = $('title-quality');
  if (sel) sel.value = q;
  updateLoading('Waking up Nova City…', 0.02);

  // build the city (async, yields between neighborhoods)
  try {
    const world = await buildCity({ scene: stage.scene, M, quality: q, onProgress: updateLoading });
    game.world = world;
    updateLoading('Furnishing homes & Café Nova', 0.93);
    await new Promise((r) => setTimeout(r, 20));
    interiors = buildInteriors(stage.scene, M);
    game.interiors = interiors;
    updateLoading('Casting Nova City’s residents', 0.97);
    await new Promise((r) => setTimeout(r, 20));
    setupActors();
    applyQuality(q, false);
    updateLoading('Ready', 1);
    await new Promise((r) => setTimeout(r, 260));
  } catch (err) {
    console.error('[boot] Nova City failed to load', err);
    $('loading-text').textContent = 'Could not load Nova City: ' + (err?.message || err);
    return;
  }

  // prefs → audio
  audio.setVolume(prefs.volume);
  audio.setRadioVolume(prefs.radioVolume);
  audio.setMuted(prefs.muted);
  $('btn-audio').classList.toggle('off', prefs.muted);

  // hide loading, show title
  $('loading').classList.add('out');
  setTimeout(() => $('loading').classList.add('hidden'), 600);
  $('title').classList.remove('hidden');
  $('title').classList.remove('out');
  refreshTitleSaveInfo();
  mode = 'title';
  started = false;
  window.addEventListener('resize', () => stage.resize());
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && mode === 'playing' && !paused && started) openPause(pauseTab);
  });
}

function setupActors() {
  player = new Player(stage.scene);
  game.player = player;
  camera = new GameCamera(stage.camera, input);
  game.camera = camera;
  vehicles = new VehicleManager(stage.scene, audio);
  game.vehicles = vehicles;
  missions = new MissionManager(game);
  game.missions = missions;
  missions.onChange = onMissionChange;

  // NPCs
  npcs = [];
  const addNpc = (name, preset, x, y, z, yaw) => {
    const rig = createCharacter(preset, { name });
    rig.group.position.set(x, y, z);
    rig.group.rotation.y = yaw;
    stage.scene.add(rig.group);
    const npc = { name, rig, group: rig.group, baseYaw: yaw };
    npcs.push(npc);
    return npc;
  };
  addNpc('Daniel', CHARACTER_PRESETS.daniel, DANIEL.x, groundYAt(DANIEL.x, DANIEL.z), DANIEL.z, 0.1);
  addNpc('Sara', CHARACTER_PRESETS.sara, CAFE_ORIGIN.x + SARA_LOCAL.x, CAFE_ORIGIN.y, CAFE_ORIGIN.z + SARA_LOCAL.z, -0.9);
  // a couple of pedestrians for street life
  addNpc('Guard', CHARACTER_PRESETS.guard, 4.5, 0.03, -72.0, 0.4);
  addNpc('Marcus', CHARACTER_PRESETS.marcus, 8.5, groundYAt(8.5, 90.5), 90.5, -1.2);

  // mobile-specific UI state
  document.body.classList.toggle('touch', !!input.touchMode);
  $('tb-interact-label').textContent = 'USE';
}

// ---------------------------------------------------------------------------
// HUD helpers: toasts, banners, dialogue
// ---------------------------------------------------------------------------
function toast(text, type = '', dur = 2800) {
  const box = $('toasts');
  if (!box) return;
  while (box.children.length >= 4) box.removeChild(box.firstChild);
  const el = document.createElement('div');
  el.className = 'toast' + (type ? ' ' + type : '');
  const dot = document.createElement('i');
  const span = document.createElement('span');
  span.textContent = text;
  el.append(dot, span);
  box.appendChild(el);
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 320);
  }, dur);
}

function showBanner(kicker, title, sub = '', kind = 'passed', dur = 3200) {
  const b = $('banner');
  clearTimeout(bannerTimer); clearTimeout(bannerOutTimer);
  $('banner-kicker').textContent = kicker;
  $('banner-title').textContent = title;
  $('banner-sub').textContent = sub;
  b.className = 'banner ' + kind;
  void b.offsetWidth;
  bannerOutTimer = setTimeout(() => {
    b.classList.add('out');
    bannerTimer = setTimeout(() => b.classList.add('hidden'), 420);
  }, dur);
}

function say(lines, onDone) {
  if (!lines || !lines.length) { onDone?.(); return; }
  dialogueQueue = lines.slice();
  dialogueIndex = 0;
  dialogueOnDone = onDone || null;
  dialogueActive = true;
  const dlg = $('dialogue');
  dlg.style.pointerEvents = 'auto';
  dlg.classList.remove('hidden');
  input.clearTransient();
  if (document.pointerLockElement) document.exitPointerLock?.();
  renderDialogueLine();
}

function renderDialogueLine() {
  const line = dialogueQueue[dialogueIndex];
  if (!line) return;
  const sp = SPEAKERS[line.name] || { color: '#ffb347', role: '' };
  $('dialogue-dot').style.background = sp.color;
  $('dialogue-dot').style.boxShadow = `0 0 10px ${sp.color}`;
  $('dialogue-name').textContent = line.name;
  $('dialogue-role').textContent = line.role || sp.role || '';
  $('dialogue-text').textContent = line.text;
  $('dialogue-options').innerHTML = '';
  $('dialogue-next').innerHTML = dialogueIndex >= dialogueQueue.length - 1
    ? '<b>E</b> / Tap to finish' : '<b>E</b> / Tap to continue';
  $('dialogue').style.setProperty('--dlg-color', sp.color);
  $('dialogue').style.borderColor = '';
}

function advanceDialogue() {
  if (!dialogueActive) return;
  dialogueIndex++;
  if (dialogueIndex >= dialogueQueue.length) {
    const cb = dialogueOnDone;
    dialogueOnDone = null;
    dialogueActive = false;
    $('dialogue').classList.add('hidden');
    $('dialogue').style.pointerEvents = 'none';
    input.clearTransient();
    cb?.();
  } else {
    audio.ui();
    renderDialogueLine();
  }
}

$('dialogue').addEventListener('pointerdown', (e) => {
  if (!dialogueActive) return;
  e.preventDefault();
  e.stopPropagation();
  advanceDialogue();
});

// ---------------------------------------------------------------------------
// Interior transitions
// ---------------------------------------------------------------------------
function transition(fn) {
  if (transitioning) return;
  transitioning = true;
  const fade = $('fade');
  fade.classList.add('on');
  input.clearTransient();
  if (document.pointerLockElement) document.exitPointerLock?.();
  setTimeout(() => {
    fn();
    setTimeout(() => {
      fade.classList.remove('on');
      transitioning = false;
      input.clearTransient();
    }, 90);
  }, 190);
}

function enterInterior(area) {
  if (transitioning || player.inVehicle || player.mode !== 'world') return;
  audio.door();
  transition(() => {
    const room = interiors[area];
    player.placeAt(room.origin.x + room.spawn.x, room.origin.z + room.spawn.z, area);
    player.yaw = Math.PI;
    player.syncMesh(0);
    camera.snapTo(new THREE.Vector3(player.pos.x, player.pos.y + 1.5, player.pos.z), Math.PI);
    if (area === 'home') toast('Khan Family Home · 24 Ashford Row', 'info');
    else toast('Café Nova · Nova Park', 'info');
  });
}

function exitInterior() {
  if (transitioning || player.inVehicle || player.mode === 'world') return;
  audio.door();
  const from = player.mode;
  transition(() => {
    if (from === 'home') {
      player.placeAt(HOME_DOOR.x, 47.5, 'world');
      player.yaw = 0;
      camera.snapTo(new THREE.Vector3(player.pos.x, player.pos.y + 1.5, player.pos.z), 0);
    } else {
      player.placeAt(-5.45, CAFE_DOOR.z, 'world');
      player.yaw = Math.PI / 2;
      camera.snapTo(new THREE.Vector3(player.pos.x, player.pos.y + 1.5, player.pos.z), Math.PI / 2);
    }
    player.syncMesh(0);
  });
}

// ---------------------------------------------------------------------------
// Vehicles
// ---------------------------------------------------------------------------
function enterVehicle(car) {
  if (!car || player.inVehicle || player.mode !== 'world' || transitioning) return;
  const stolen = !car.owned;
  player.inVehicle = car;
  player.velX = player.velZ = 0;
  player.mesh.visible = false;
  vehicles.setActive(car);
  camera.yaw = car.heading;
  camera.lookIdle = 10;
  camera.snapTo(new THREE.Vector3(car.pos.x, car.pos.y + 1.55, car.pos.z), car.heading);
  audio.door();
  input.clearTransient();
  if (stolen) {
    stats.carsStolen += 1;
    toast(`${car.name} acquired — take her for a spin`, 'good');
  } else {
    toast(`${car.name} · engine running`, 'good');
  }
  saveGame(false);
}

function exitVehicle() {
  const car = player.inVehicle;
  if (!car || transitioning) return;
  const spot = vehicles.exitSpot(car, worldSafeColliders());
  const final = player.findFreeSpot(spot.x, spot.z, worldSafeColliders()) || spot;
  vehicles.setActive(null);
  car.speed = 0;
  player.placeAt(final.x, final.z, 'world');
  player.yaw = camera.yaw;
  player.syncMesh(0);
  camera.snapTo(new THREE.Vector3(player.pos.x, player.pos.y + 1.5, player.pos.z));
  audio.door();
  input.clearTransient();
  saveGame(false);
}

function worldSafeColliders() { return game.world ? game.world.colliders : []; }

// ---------------------------------------------------------------------------
// Pickups
// ---------------------------------------------------------------------------
function collectPickup(id) {
  const p = game.world?.pickups.find((x) => x.id === id);
  if (!p || collectedPickups.has(id)) return false;
  collectedPickups.add(id);
  state.money += p.reward;
  audio.pickup();
  game.flashMoney();
  toast(`${p.label} collected  ·  +$${p.reward}`, 'good');
  updateMoneyHud(true);
  saveGame(false);
  return true;
}

// ---------------------------------------------------------------------------
// Prompt / interaction system
// ---------------------------------------------------------------------------
function worldPoint(area, x, z) {
  if (area === 'home') return { x: HOME_ORIGIN.x + x, z: HOME_ORIGIN.z + z };
  if (area === 'cafe') return { x: CAFE_ORIGIN.x + x, z: CAFE_ORIGIN.z + z };
  return { x, z };
}

function genericPickupPrompt(p) {
  return {
    x: p.x, z: p.z, radius: 1.85, label: `Take ${p.label}`,
    use: () => {
      if (collectedPickups.has(p.id)) return;
      collectedPickups.add(p.id);
      state.money += p.reward;
      audio.pickup(); game.flashMoney();
      toast(`${p.label} collected  ·  +$${p.reward}`, 'good');
      updateMoneyHud(true);
      saveGame(false);
    },
  };
}

function homeInteractiveDialogue(id) {
  if (id === 'photo') return [
    { name: 'Aryan', text: 'The four of us outside Khan Motors, the summer it opened. Dad’s smile says it all.' },
  ];
  if (id === 'docs') return [
    { name: 'Aryan', text: 'Loan guarantee, Meridian Financial… co-signed by Moreno Holdings. I need to show Daniel.' },
  ];
  if (id === 'recording') return [
    { name: 'Aryan', text: 'Dad’s old tape recorder. The tape is labelled “Khan Motors — opening day”.' },
    { name: 'Aryan', text: 'I’ll listen to it later. Right now, the garage needs me.' },
  ];
  return [];
}

function computePrompt() {
  if (dialogueActive || transitioning || paused || !started || player.inVehicle) return null;
  const px = player.pos.x, pz = player.pos.z;
  const inArea = (area) => player.mode === (area || 'world');
  const cands = [];

  // 1. Story prompt has priority when in range and in the right mode.
  const mp = missions.getPrompt();
  if (mp) {
    const area = mp.area || 'world';
    const d = dist2(px, pz, mp.x, mp.z);
    if (inArea(area) && d <= mp.radius) return { ...mp, key: 'E' };
  }

  const add = (pt, radius, label, use) => {
    const d = dist2(px, pz, pt.x, pt.z);
    if (d <= radius) cands.push({ x: pt.x, z: pt.z, d, radius, label, use, key: 'E' });
  };

  if (player.mode === 'world') {
    // vehicles
    const car = vehicles.nearest(px, pz, 2.7);
    if (car) {
      const time = performance.now() * 0.004;
      cands.push({
        x: car.pos.x, z: car.pos.z, d: -1, radius: 3.2, key: 'E',
        label: car.owned ? `Drive ${car.name}` : `Take ${car.name}` + (Math.sin(time) > 0.6 ? '!' : ''),
        use: () => enterVehicle(car),
      });
    }
    // doors
    add(HOME_DOOR, 2.5, 'Enter family home', () => enterInterior('home'));
    add(CAFE_DOOR, 2.35, 'Enter Café Nova', () => enterInterior('cafe'));
    // NPCs
    add(DANIEL, 2.4, 'Talk to Daniel', () => say(AMBIENT_TALK.Daniel));
    // uncollected tools (free roam)
    for (const p of game.world.pickups) {
      if (collectedPickups.has(p.id)) continue;
      add(p, 1.85, `Take ${p.label}`, genericPickupPrompt(p).use);
    }
  } else if (player.mode === 'home') {
    const room = interiors.home;
    add(worldPoint('home', room.exit.x, room.exit.z), 1.45, 'Leave home', () => exitInterior());
    add(worldPoint('home', HOME_INTERACTIVES.photo.x + 0.25, HOME_INTERACTIVES.photo.z), 1.5, 'Old family photograph', () => say(homeInteractiveDialogue('photo')));
    add(worldPoint('home', HOME_INTERACTIVES.docs.x + 0.25, HOME_INTERACTIVES.docs.z), 1.45, 'Father’s documents', () => say(homeInteractiveDialogue('docs')));
    add(worldPoint('home', HOME_INTERACTIVES.recording.x, HOME_INTERACTIVES.recording.z), 1.55, 'Old tape recorder', () => say(homeInteractiveDialogue('recording')));
  } else if (player.mode === 'cafe') {
    const room = interiors.cafe;
    add(worldPoint('cafe', room.exit.x, room.exit.z), 1.4, 'Leave Café Nova', () => exitInterior());
    add(worldPoint('cafe', SARA_LOCAL.x, SARA_LOCAL.z), 2.1, 'Talk to Sara', () => say(AMBIENT_TALK.Sara));
    add(worldPoint('cafe', CAFE_INTERACTIVES.counter.x, CAFE_INTERACTIVES.counter.z + 0.7), 1.75, 'Order a coffee', () => {
      state.health = 100; state.stamina = 100;
      audio.pickup();
      toast('Flat white ordered — you feel recharged', 'good');
    });
  }

  if (!cands.length) return null;
  cands.sort((a, b) => a.d - b.d);
  const best = cands[0];
  if (best.d < 0) return best; // vehicle prompt gets priority near a car
  return best;
}

function updatePromptUI() {
  currentPrompt = computePrompt();
  const el = $('prompt');
  if (currentPrompt && !dialogueActive) {
    el.classList.remove('hidden');
    $('prompt-text').textContent = currentPrompt.label;
    $('prompt-key').textContent = currentPrompt.key || 'E';
    if (input.touchMode) $('tb-interact-label').textContent = currentPrompt.label.split(' ')[0].toUpperCase().slice(0, 7);
  } else {
    el.classList.add('hidden');
    if (input.touchMode) $('tb-interact-label').textContent = player.inVehicle ? 'EXIT' : 'USE';
  }
}

// ---------------------------------------------------------------------------
// Save / load / new game
// ---------------------------------------------------------------------------
function saveGame(announce = true) {
  if (!started || !player) return false;
  const data = {
    v: 1,
    savedAt: Date.now(),
    state: { ...state, flags: { ...state.flags } },
    stats: { ...stats },
    collected: [...collectedPickups],
    missions: missions.serialize(),
    player: {
      x: +player.pos.x.toFixed(2), z: +player.pos.z.toFixed(2), yaw: +player.yaw.toFixed(3),
      mode: player.mode, inVehicle: player.inVehicle ? player.inVehicle.id : null,
    },
    vehicles: vehicles.serialize(),
    prefs: { ...prefs },
  };
  const ok = writeJSON(SAVE_KEY, data);
  if (ok) refreshTitleSaveInfo();
  if (announce) toast(ok ? 'Game saved' : 'Could not save on this device', ok ? 'good' : 'bad');
  return ok;
}

function refreshTitleSaveInfo() {
  const save = readJSON(SAVE_KEY);
  const info = $('title-saveinfo');
  const cont = $('btn-continue');
  if (save && save.state) {
    const when = save.savedAt ? new Date(save.savedAt).toLocaleDateString() : '';
    if (info) info.textContent = `SAVED ${when} · $${formatMoney(save.state.money || 0)}`;
    if (cont) cont.classList.remove('hidden');
  } else {
    if (info) info.textContent = 'NO SAVED GAME YET';
    if (cont) cont.classList.add('hidden');
  }
}

function resetWorldForNewGame() {
  Object.assign(state, defaultState());
  state.quality = prefs.quality || initialQuality();
  state.volume = prefs.volume;
  state.radioVolume = prefs.radioVolume;
  state.sens = prefs.sens;
  state.invertY = prefs.invertY;
  stats = freshStats();
  game.stats = stats;
  collectedPickups.clear();
  audio.setVolume(state.volume);
  audio.setRadioVolume(state.radioVolume);
  input.invertY = state.invertY;
  vehicles.resetAll();
  missions.reset();
  if (player.inVehicle) { player.inVehicle = null; }
  player.mesh.visible = true;
  player.placeAt(-51.0, 51.6, 'world');
  player.yaw = Math.PI;
  player.syncMesh(0);
  camera.yaw = Math.PI; camera.pitch = 0.2; camera.zoomBias = 0; camera.everMoved = false;
  camera.snapTo(new THREE.Vector3(player.pos.x, player.pos.y + 1.5, player.pos.z), Math.PI);
}

function showPlayingUI() {
  $('hud').classList.remove('hidden');
  $('touch-layer').classList.toggle('hidden', !input.touchMode);
  $('title').classList.add('out');
  setTimeout(() => { if (started) $('title').classList.add('hidden'); }, 650);
  paused = false;
  $('pause').classList.add('hidden');
}

function startNewGame() {
  audio.unlock();
  resetWorldForNewGame();
  started = true;
  mode = 'playing';
  elapsed = 0;
  showPlayingUI();
  renderMissionPanel();
  updateMoneyHud(true);
  showBanner('CHAPTER 1', 'Homecoming', 'Return to the Khan family home on Ashford Row', 'chapter', 3800);
  toast('Nova City · 17:00 · A new chapter begins', 'info', 3200);
  saveGame(false);
}

function continueGame() {
  const save = readJSON(SAVE_KEY);
  if (!save || !save.state) { startNewGame(); return; }
  audio.unlock();
  // reset to known state, then apply save
  resetWorldForNewGame();
  const st = { ...defaultState(), ...save.state };
  Object.assign(state, st);
  stats = { ...defaultStats(), ...(save.stats || {}) };
  game.stats = stats;
  collectedPickups.clear();
  for (const id of save.collected || []) collectedPickups.add(id);
  if (save.prefs) {
    prefs = { ...prefs, ...save.prefs };
    savePrefs();
  }
  state.volume = prefs.volume; state.radioVolume = prefs.radioVolume; state.sens = prefs.sens; state.invertY = prefs.invertY;
  audio.setVolume(state.volume); audio.setRadioVolume(state.radioVolume); audio.setMuted(prefs.muted);
  input.invertY = state.invertY;
  if (prefs.quality) applyQuality(prefs.quality, false);
  vehicles.restore(save.vehicles || []);
  missions.restore(save.missions);
  const sp = save.player || {};
  const savedMode = sp.mode === 'home' || sp.mode === 'cafe' ? sp.mode : 'world';
  if (savedMode === 'world') {
    player.placeAt(Number.isFinite(sp.x) ? sp.x : -51, Number.isFinite(sp.z) ? sp.z : 51.6, 'world');
    player.yaw = Number.isFinite(sp.yaw) ? sp.yaw : Math.PI;
    player.mesh.visible = true;
    const car = sp.inVehicle ? vehicles.byId[sp.inVehicle] : null;
    if (car) {
      // keep things simple and safe: step out next to the car on reload
      const spot = player.findFreeSpot(car.pos.x, car.pos.z, worldSafeColliders()) || { x: car.pos.x, z: car.pos.z };
      player.placeAt(spot.x, spot.z, 'world');
      player.yaw = car.heading;
    }
  } else {
    player.placeAt(Number.isFinite(sp.x) ? sp.x : HOME_ORIGIN.x + 0.5, Number.isFinite(sp.z) ? sp.z : HOME_ORIGIN.z + 4.2, savedMode);
    player.yaw = Number.isFinite(sp.yaw) ? sp.yaw : Math.PI;
  }
  started = true;
  mode = 'playing';
  elapsed = 0;
  camera.yaw = player.yaw; camera.pitch = 0.2; camera.zoomBias = 0; camera.everMoved = false;
  camera.snapTo(new THREE.Vector3(player.pos.x, player.pos.y + 1.5, player.pos.z), player.yaw);
  showPlayingUI();
  renderMissionPanel();
  updateMoneyHud(true);
  toast('Welcome back to Nova City, Aryan', 'good', 3000);
}

function quitToTitle() {
  if (started) saveGame(false);
  paused = false;
  mode = 'title';
  started = false;
  vehicles.setActive(null);
  if (document.pointerLockElement) document.exitPointerLock?.();
  $('pause').classList.add('hidden');
  $('hud').classList.add('hidden');
  $('touch-layer').classList.add('hidden');
  $('dialogue').classList.add('hidden');
  dialogueActive = false;
  $('title').classList.remove('hidden');
  requestAnimationFrame(() => $('title').classList.remove('out'));
  refreshTitleSaveInfo();
  titleTime = 0;
  input.clearTransient();
  audio.uiBack();
}

// ---------------------------------------------------------------------------
// Pause / phone menu
// ---------------------------------------------------------------------------
const TAB_META = {
  map: { kicker: 'PHONE · MAP', title: 'Nova City' },
  missions: { kicker: 'PHONE · STORY LOG', title: 'Missions' },
  stats: { kicker: 'PHONE · PROFILE', title: 'Aryan Khan' },
  settings: { kicker: 'PHONE · SETTINGS', title: 'Settings' },
};

function openPause(tab = 'map') {
  if (!started || dialogueActive || transitioning) return;
  paused = true;
  game.paused = true;
  if (document.pointerLockElement) document.exitPointerLock?.();
  input.clearTransient();
  $('pause').classList.remove('hidden');
  setPauseTab(tab);
  audio.ui();
}

function closePause() {
  paused = false;
  game.paused = false;
  $('pause').classList.add('hidden');
  input.clearTransient();
  audio.uiBack();
}

function setPauseTab(tab) {
  pauseTab = tab;
  document.querySelectorAll('#pause-nav button').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
  for (const name of Object.keys(TAB_META)) $('tab-' + name).classList.toggle('hidden', name !== tab);
  $('pause-kicker').textContent = TAB_META[tab].kicker;
  $('pause-title').textContent = TAB_META[tab].title;
  if (tab === 'map') drawBigMap($('bigmap'), game);
  else if (tab === 'missions') renderMissionList();
  else if (tab === 'stats') renderStats();
  else if (tab === 'settings') syncSettingsUI();
}

function renderMissionList() {
  const wrap = $('missions-list');
  let html = '';
  let lastChapter = '';
  missions.defs.forEach((m, i) => {
    if (m.chapter !== lastChapter) {
      html += `<div class="chapter-head">${m.chapter}</div>`;
      lastChapter = m.chapter;
    }
    const done = missions.freeRoam || i < missions.index;
    const active = !missions.freeRoam && i === missions.index;
    const cls = done ? 'done' : active ? 'active' : 'locked';
    const tag = done ? 'COMPLETED' : active ? `ACTIVE · STEP ${Math.min(missions.stepIndex + 1, m.steps.length)}/${m.steps.length}` : 'LOCKED';
    html += `<div class="mission-card ${cls}">
      <div class="mission-num">${done ? '✓' : String(i + 1).padStart(2, '0')}</div>
      <div class="mission-info"><h4>${m.title}</h4><p>${m.summary}</p></div>
      <div class="mission-tag">${tag} · $${m.reward}</div>
    </div>`;
  });
  if (missions.freeRoam) {
    html += `<div class="chapter-head">FREE ROAM</div>
      <div class="mission-card active"><div class="mission-num">∞</div><div class="mission-info"><h4>The Underworld</h4><p>Chapter 1 is complete. Cruise Nova City, collect every tool and meet your contacts while Chapter 2 is being written.</p></div><div class="mission-tag">FREE ROAM</div></div>`;
  }
  wrap.innerHTML = html;
}

function renderStats() {
  const wrap = $('stats-wrap');
  const cards = [
    ['Missions passed', `${stats.missionsDone} / ${missions.defs.length}`],
    ['Bank balance', '$' + formatMoney(state.money)],
    ['On foot', formatDistance(stats.walkMeters + stats.runMeters)],
    ['Behind the wheel', formatDistance(stats.driveMeters)],
    ['Cars acquired', String(stats.carsStolen)],
    ['Time in Nova City', formatPlayTime(stats.playTime)],
  ];
  wrap.innerHTML = `
    <div class="profile-card">
      <div class="profile-avatar">AK</div>
      <div><h4>Aryan Khan</h4><p>Nova City · Khan family · Mechanic &amp; reluctant outlaw</p></div>
    </div>
    <div class="stats-grid">
      ${cards.map(([label, value]) => `<div class="stat-card"><span>${label}</span><b class="${value.length > 8 ? 'small' : ''}">${value}</b></div>`).join('')}
    </div>
    <div class="set-group"><h3>Current objective</h3><p class="set-hint">${missions.mission ? missions.mission.summary : 'Free roam unlocked. Explore all five districts of Nova City.'}</p></div>`;
}

function syncSettingsUI() {
  document.querySelectorAll('#set-quality button').forEach((b) => b.classList.toggle('active', b.dataset.v === state.quality));
  $('set-volume').value = Math.round(audio.volume * 100);
  $('set-radio').value = Math.round(audio.radioVolume * 100);
  $('set-sens').value = Math.round((state.sens || 1) * 100);
  const inv = $('set-invert');
  inv.dataset.on = state.invertY ? '1' : '0';
}

// ---------------------------------------------------------------------------
// Missions HUD
// ---------------------------------------------------------------------------
function renderMissionPanel() {
  if (!missions) return;
  const m = missions.mission;
  const ol = $('mission-objectives');
  if (!m) {
    $('mission-chapter').textContent = 'FREE ROAM · NOVA CITY';
    $('mission-title').textContent = 'The Underworld';
    ol.innerHTML = `
      <li class="active">Explore all five districts of Nova City</li>
      <li class="done">Chapter 1 · Homecoming</li>
      <li class="done">Chapter 1 · Paper Trail</li>`;
    $('mission-distance').textContent = 'Free roam unlocked';
  } else {
    $('mission-chapter').textContent = m.chapter;
    $('mission-title').textContent = m.title;
    ol.innerHTML = m.steps.map((s, i) => {
      const cls = i < missions.stepIndex ? 'done' : i === missions.stepIndex ? 'active' : '';
      return `<li class="${cls}">${s.text}</li>`;
    }).join('');
    updateMissionDistance();
  }
}

function updateMissionDistance() {
  const m = missions?.mission;
  if (!m) return;
  const el = $('mission-distance');
  if (!el) return;
  const t = missions.target();
  if (!t) { el.textContent = 'Search Khan Motors'; return; }
  const pose = player.inVehicle ? { x: player.inVehicle.pos.x, z: player.inVehicle.pos.z } : player.pos;
  const area = t.area || 'world';
  if (area === 'world') {
    if (player.mode !== 'world') { el.textContent = `${t.label} · inside`; return; }
    el.textContent = `${t.label} · ${formatDistance(dist2(pose.x, pose.z, t.x, t.z))}`;
  } else if (player.mode === area) {
    el.textContent = `${t.label} · ${formatDistance(dist2(player.pos.x, player.pos.z, t.x, t.z))}`;
  } else {
    el.textContent = t.label;
  }
}

function onMissionChange() {
  renderMissionPanel();
  updateMoneyHud(true);
  if (paused && pauseTab === 'map') drawBigMap($('bigmap'), game);
}

// ---------------------------------------------------------------------------
// HUD updates
// ---------------------------------------------------------------------------
function updateMoneyHud(force = false) {
  const el = $('hud-money');
  if (!el) return;
  el.textContent = formatMoney(state.money);
  void force;
}

function updateHud(dt) {
  hudAccum += dt;
  minimapAccum += dt;
  if (minimapAccum > 0.065) {
    minimapAccum = 0;
    drawMinimap($('minimap'), game);
  }
  if (hudAccum > 0.12) {
    hudAccum = 0;
    // time + location
    $('hud-time').textContent = formatHour(state.hour);
    const dot = $('hud-tod-dot');
    const h = state.hour;
    let col = '#ffd54a';
    if (h >= 5 && h < 7.5) col = '#ffb36b';
    else if (h >= 17.5 && h < 20) col = '#ff8a4c';
    else if (h >= 20 || h < 5) col = '#7d9bff';
    dot.style.background = col; dot.style.boxShadow = `0 0 10px ${col}`;
    const loc = locationName(game);
    if ($('hud-location').textContent !== loc) $('hud-location').textContent = loc;
    // vitals
    state.health = Math.min(100, state.health + 0.5 * dt * 8);
    state.stamina = clamp(state.stamina, 0, 100);
    $('hud-health-fill').style.width = state.health.toFixed(1) + '%';
    $('hud-stamina-fill').style.width = state.stamina.toFixed(1) + '%';
    // speedometer
    const sp = $('speedo');
    if (player.inVehicle) {
      const car = player.inVehicle;
      sp.removeAttribute('hidden');
      sp.classList.remove('hidden');
      const kmh = Math.round(Math.abs(car.speed) * 3.6);
      $('speedo-num').textContent = String(kmh);
      $('speedo-name').textContent = car.name.toUpperCase();
      $('speedo-fill').style.width = clamp((kmh / 130) * 100, 0, 100) + '%';
      $('speedo-gear').textContent = car.speed < -0.4 ? 'R' : car.speed > 0.4 ? 'D' : 'N';
    } else {
      sp.classList.add('hidden');
      sp.setAttribute('hidden', '');
    }
    updateMissionDistance();
  }
  // touch exit button visibility
  if (input.touchMode) {
    const exitBtn = $('tb-exit');
    if (player.inVehicle) exitBtn.removeAttribute('hidden'); else exitBtn.setAttribute('hidden', '');
  }
}

// ---------------------------------------------------------------------------
// Main gameplay update
// ---------------------------------------------------------------------------
function updateGame(dt) {
  const frozen = dialogueActive || transitioning || paused;
  game.inputFrozen = frozen;

  // World time (a full day lasts 20 minutes)
  if (!paused) {
    elapsed += dt;
    state.hour = (state.hour + dt * 0.02) % 24;
    if (!dialogueActive) stats.playTime += dt;
  }

  // -------------------- action keys (dialogue / interactions) --------------------
  let actionConsumed = false;
  if (dialogueActive) {
    if (input.wasPressed('interact') || input.wasPressed('confirm')) {
      advanceDialogue();
      actionConsumed = true;
    }
  }

  // -------------------- movement --------------------
  if (!transitioning && !dialogueActive) {
    game.vehicleColliders = vehicles.vehicleColliders;
    if (player.inVehicle) {
      // exit vehicle with F (prompt says F · EXIT)
      if (input.wasPressed('vehicle')) { exitVehicle(); actionConsumed = true; }
      vehicles.update(dt, input, game, sky.env.nightFactor);
      if (player.inVehicle) {
        if (input.wasPressed('horn')) audio.horn();
        if (input.wasPressed('radio')) { audio.radio(); toast('Radio Nova · 98.4 The Underdrive', 'info', 1800); }
        if (!actionConsumed && input.wasPressed('interact')) { exitVehicle(); actionConsumed = true; }
      }
    } else {
      player.update(dt, input, camera.yaw, game);
      vehicles.update(dt, input, game, sky.env.nightFactor);
      // F on foot enters the nearest vehicle
      if (!actionConsumed && input.wasPressed('vehicle')) {
        const car = vehicles.nearest(player.pos.x, player.pos.z, 3.0);
        if (car) { enterVehicle(car); actionConsumed = true; }
      }
    }
  } else if (!dialogueActive && transitioning) {
    // still keep parked cars grounded during a door transition
    vehicles.update(dt, input, { ...game, inputFrozen: true }, sky.env.nightFactor);
  }

  // -------------------- camera --------------------
  const camState = { sens: state.sens, invertY: input.invertY, inInterior: player.mode !== 'world', sprinting: player.sprinting, roomBounds: null };
  if (player.mode !== 'world') {
    const room = interiors[player.mode];
    camState.roomBounds = {
      minX: room.origin.x + room.bounds.minX, maxX: room.origin.x + room.bounds.maxX,
      minZ: room.origin.z + room.bounds.minZ, maxZ: room.origin.z + room.bounds.maxZ,
    };
  }
  if (player.inVehicle) {
    const car = player.inVehicle;
    camera.update(dt, {
      targetPos: car.pos, targetYaw: car.heading, mode: 'drive',
      colliders: player.mode === 'world' ? game.world.colliders : null,
      floorY: car.pos.y, speed: Math.abs(car.speed), speedFrac: Math.abs(car.speed) / car.T.maxSpeed, state: camState,
    });
  } else {
    camera.update(dt, {
      targetPos: player.pos, targetYaw: player.yaw, mode: 'foot',
      colliders: player.mode === 'world' ? game.world.colliders : null,
      floorY: player.mode === 'world' ? player.pos.y - 0.05 : interiors[player.mode].floorY,
      speed: player.speed, speedFrac: Math.abs(player.speed) / 5.4, state: camState,
    });
  }

  // -------------------- interaction prompt + use --------------------
  if (!transitioning && !dialogueActive && !paused) {
    updatePromptUI();
    if (!actionConsumed && input.wasPressed('interact') && currentPrompt) {
      const pr = currentPrompt;
      currentPrompt = null;
      $('prompt').classList.add('hidden');
      pr.use(game);
      actionConsumed = true;
      input.clearTransient();
    }
  } else {
    $('prompt').classList.add('hidden');
    currentPrompt = null;
  }

  // -------------------- story progression --------------------
  if (!transitioning && !dialogueActive) missions.update(dt);

  // -------------------- NPCs --------------------
  updateNpcs(dt);
  updateInteriorLights();

  // -------------------- sky / world shading --------------------
  const focus = player.inVehicle ? player.inVehicle.pos : player.pos;
  const env = sky.update(state.hour, focus, stage.camera, elapsed);
  applyTimeToMaterials(M, env.nightFactor);
  stage.renderer.toneMappingExposure = env.exposure;
  if (game.world) game.world.update(dt, elapsed, env.nightFactor);

  // -------------------- HUD --------------------
  updateHud(dt);

  // periodic autosave every 30s
  if (!paused && !dialogueActive) {
    saveAccum += dt;
    if (saveAccum > 30) { saveAccum = 0; saveGame(false); }
  }
}

function updateNpcs(dt) {
  for (const npc of npcs) {
    let targetYaw = npc.baseYaw;
    if (player.mode === 'world') {
      const dx = player.pos.x - npc.group.position.x, dz = player.pos.z - npc.group.position.z;
      const d = Math.hypot(dx, dz);
      if (d < 7 && d > 0.05) targetYaw = Math.atan2(dx, dz);
    } else if (player.mode === 'cafe' && npc.name === 'Sara') {
      const dx = player.pos.x - npc.group.position.x, dz = player.pos.z - npc.group.position.z;
      const d = Math.hypot(dx, dz);
      if (d < 7 && d > 0.05) targetYaw = Math.atan2(dx, dz);
    }
    npc.group.rotation.y += angleDelta(npc.group.rotation.y, targetYaw) * (1 - Math.exp(-5 * dt));
    npc.rig.update(dt, { speed: 0 });
  }
}

function updateInteriorLights() {
  const homeOn = player.mode === 'home';
  const cafeOn = player.mode === 'cafe';
  for (const l of interiors.home.lights) l.visible = homeOn;
  for (const l of interiors.cafe.lights) l.visible = cafeOn;
}

// ---------------------------------------------------------------------------
// Title-screen cinematic
// ---------------------------------------------------------------------------
function renderTitle(dt) {
  titleTime += dt;
  const t = titleTime;
  const hour = 18.15;
  // slow drift around the Khan family home and garage forecourt
  const orbit = Math.sin(t * 0.055) * 3.4;
  const camX = -40.5 + orbit;
  const camY = 7.4 + Math.sin(t * 0.09) * 0.5;
  const camZ = 64.5 + Math.cos(t * 0.045) * 1.6;
  stage.camera.position.set(camX, camY, camZ);
  stage.camera.lookAt(-49.2, 3.4, 44.6);
  if (Math.abs(stage.camera.fov - 50) > 0.1) { stage.camera.fov = 50; stage.camera.updateProjectionMatrix(); }
  const env = sky.update(hour, { x: camX, y: 0, z: camZ }, stage.camera, t);
  applyTimeToMaterials(M, env.nightFactor);
  stage.renderer.toneMappingExposure = env.exposure;
  if (game.world) game.world.update(dt, t, env.nightFactor);
  if (interiors) {
    for (const l of interiors.home.lights) l.visible = false;
    for (const l of interiors.cafe.lights) l.visible = false;
  }
  if (npcs.length) for (const npc of npcs) npc.rig.update(dt, { speed: 0 });
}

function frame(nowMs) {
  requestAnimationFrame(frame);
  const now = nowMs / 1000;
  let dt = now - lastTime;
  lastTime = now;
  if (!(dt > 0)) dt = 0.016;
  if (dt > 0.06) dt = 0.06;

  if (mode === 'boot') { input.endFrame(); return; }

  if (mode === 'title') {
    renderTitle(dt);
    stage.render(dt);
    input.consumeLook(); input.consumeZoom();
    input.endFrame();
    return;
  }

  // playing
  const toggleKey = input.wasPressed('menu') || input.wasPressed('phone');
  if (toggleKey) {
    if (paused) closePause();
    else if (!dialogueActive && !transitioning) openPause(pauseTab);
    input.clearTransient();
  }
  if (input.wasPressed('interact') === false && paused) { /* noop, keeps state explicit */ }

  if (paused) {
    if (pauseTab === 'map') drawBigMap($('bigmap'), game);
    stage.render(0);
    input.endFrame();
    return;
  }

  updateGame(dt);
  stage.render(dt);
  input.endFrame();
}

// ---------------------------------------------------------------------------
// UI wiring
// ---------------------------------------------------------------------------
function wireUI() {
  // title screen
  $('btn-start').addEventListener('click', () => { startNewGame(); });
  $('btn-continue').addEventListener('click', () => { continueGame(); });
  $('btn-howto').addEventListener('click', () => { audio.unlock(); audio.ui(); $('howto').classList.remove('hidden'); });
  document.querySelectorAll('[data-close="howto"]').forEach((b) => b.addEventListener('click', () => { audio.uiBack(); $('howto').classList.add('hidden'); }));
  $('howto').addEventListener('pointerdown', (e) => { if (e.target === $('howto')) $('howto').classList.add('hidden'); });
  $('title-quality').addEventListener('change', (e) => {
    applyQuality(e.target.value);
    audio.ui();
  });

  // HUD
  $('btn-audio').addEventListener('click', () => {
    audio.unlock();
    prefs.muted = !prefs.muted;
    audio.setMuted(prefs.muted);
    $('btn-audio').classList.toggle('off', prefs.muted);
    savePrefs();
    if (!prefs.muted) audio.ui();
    toast(prefs.muted ? 'Audio muted' : 'Audio on', '', 1500);
  });
  $('btn-phone').addEventListener('click', () => openPause(pauseTab));
  $('tb-menu').addEventListener('click', () => openPause(pauseTab));

  // keyboard shortcuts for pause while open
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' && mode === 'playing' && paused) { closePause(); }
    if (e.code === 'Escape' && mode === 'playing' && !paused && !dialogueActive) { openPause(pauseTab); }
    if (e.code === 'KeyH' && mode === 'playing' && !paused && player && !player.inVehicle) { /* reserved */ }
  });

  // pause menu
  document.querySelectorAll('#pause-nav button').forEach((b) => b.addEventListener('click', () => { audio.ui(); setPauseTab(b.dataset.tab); }));
  $('pause-close').addEventListener('click', closePause);
  $('btn-resume').addEventListener('click', closePause);
  $('btn-save').addEventListener('click', () => {
    const ok = saveGame(false);
    audio.cash();
    const b = $('btn-save');
    b.textContent = ok ? 'SAVED ✓' : 'SAVE FAILED';
    setTimeout(() => { b.textContent = 'SAVE GAME'; }, 1500);
  });
  $('btn-quit').addEventListener('click', quitToTitle);

  // settings
  document.querySelectorAll('#set-quality button').forEach((b) => b.addEventListener('click', () => {
    applyQuality(b.dataset.v);
    audio.ui();
    syncSettingsUI();
  }));
  document.querySelectorAll('#set-time button').forEach((b) => b.addEventListener('click', () => {
    state.hour = parseFloat(b.dataset.h);
    audio.ui();
    const names = { 7: 'Dawn', 13: 'Noon', 17.6: 'Dusk', 22.5: 'Night' };
    toast(`Time set to ${names[b.dataset.h] || formatHour(state.hour)}`, 'info', 1600);
  }));
  $('set-volume').addEventListener('input', (e) => {
    prefs.volume = Number(e.target.value) / 100;
    state.volume = prefs.volume;
    audio.setVolume(prefs.volume);
    if (prefs.muted) { prefs.muted = false; audio.setMuted(false); $('btn-audio').classList.remove('off'); }
    savePrefs();
  });
  $('set-radio').addEventListener('input', (e) => {
    prefs.radioVolume = Number(e.target.value) / 100;
    state.radioVolume = prefs.radioVolume;
    audio.setRadioVolume(prefs.radioVolume);
    savePrefs();
  });
  $('set-sens').addEventListener('input', (e) => {
    prefs.sens = Number(e.target.value) / 100;
    state.sens = prefs.sens;
    savePrefs();
  });
  $('set-invert').addEventListener('click', (e) => {
    state.invertY = !state.invertY;
    prefs.invertY = state.invertY;
    input.invertY = state.invertY;
    e.currentTarget.dataset.on = state.invertY ? '1' : '0';
    savePrefs();
    audio.ui();
  });

  // keep keyboard focus from triggering buttons twice / locking during play
  window.addEventListener('keyup', (e) => {
    if (e.code === 'Tab') e.preventDefault();
  });
  window.addEventListener('beforeunload', () => { if (started) saveGame(false); });
}

// ---------------------------------------------------------------------------
// Go
// ---------------------------------------------------------------------------
wireUI();
boot().then(() => {
  lastTime = performance.now() / 1000;
  requestAnimationFrame(frame);
});

// Read-only-ish dev handle for automated QA / debugging in the browser console.
window.__rcc = {
  game, state, stage, sky, audio, input,
  get player() { return player; },
  get camera() { return camera; },
  get vehicles() { return vehicles; },
  get missions() { return missions; },
  get interiors() { return interiors; },
  get mode() { return mode; },
  get paused() { return paused; },
  get dialogueActive() { return dialogueActive; },
  get transitioning() { return transitioning; },
  get currentPrompt() { return currentPrompt; },
  startNewGame, continueGame, enterInterior, exitInterior, enterVehicle, exitVehicle,
  openPause, closePause, setPauseTab, saveGame,
};
