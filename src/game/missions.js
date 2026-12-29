// Chapter 1 story missions for REAL CITY CRIME – THE UNDERWORLD.
// Each step either auto-completes through a `check` or exposes a contextual
// prompt (E / touch interact) with a `use(game, mgr)` handler.
import { HOME_ORIGIN, CAFE_ORIGIN } from '../world/layout.js';

const HOME_DOOR = { x: -51.55, z: 46.85 };
const CAFE_DOOR = { x: -6.15, z: -1.82 };
const DANIEL = { x: -39.2, z: 10.5 };
const MORENO_LOBBY = { x: 0, z: -72.2 };
const MORENO_DRIVE = { x: 0, z: -68.4 };
const CAFE_PARK = { x: -24.6, z: -1.8 };
const SARA_LOCAL = { x: 3.2, z: 0.9 };

function localToWorld(area, x, z) {
  if (area === 'home') return { x: HOME_ORIGIN.x + x, z: HOME_ORIGIN.z + z };
  if (area === 'cafe') return { x: CAFE_ORIGIN.x + x, z: CAFE_ORIGIN.z + z };
  return { x, z };
}

export function targetToWorld(t) {
  if (!t) return null;
  const w = localToWorld(t.area, t.x, t.z);
  return { ...t, ...w };
}

const MISSION_DEFS = [
  // =========================================================================
  {
    id: 'homecoming',
    chapter: 'CHAPTER 1 · HOMECOMING',
    title: 'Homecoming',
    reward: 120,
    summary: 'Return to the Khan family home, look through your father’s things, then check in with Daniel at Khan Motors.',
    steps: [
      {
        text: 'Enter the Khan family home',
        mode: 'world',
        target: () => ({ x: HOME_DOOR.x, z: HOME_DOOR.z, label: 'Family home' }),
        prompt: () => ({
          x: HOME_DOOR.x, z: HOME_DOOR.z, radius: 2.5, label: 'Enter family home',
          use: (g) => g.enterInterior('home'),
        }),
        check: (ctx) => ctx.mode === 'home',
      },
      {
        text: 'Look at the old family photograph',
        mode: 'home',
        target: () => ({ area: 'home', x: -7.0, z: 2.9, label: 'Family photograph' }),
        prompt: (ctx) => ctx.mode === 'home' ? {
          area: 'home', x: -7.0, z: 2.9, radius: 1.45, label: 'Old family photograph',
          use: (g, mgr) => g.say([
            { name: 'Aryan', text: 'Dad, Mom, me and Daniel outside Khan Motors. Look how proud he was of that place.' },
            { name: 'Aryan', text: 'Three years gone, and Moreno Holdings still acts like they own him. They don’t own us.' },
          ], () => mgr.advance()),
        } : null,
      },
      {
        text: 'Search your father’s documents',
        mode: 'home',
        target: () => ({ area: 'home', x: -6.95, z: -2.3, label: 'Father’s documents' }),
        prompt: (ctx) => ctx.mode === 'home' ? {
          area: 'home', x: -6.95, z: -2.25, radius: 1.4, label: 'Father’s documents',
          use: (g, mgr) => g.say([
            { name: 'Aryan', text: 'A loan default notice from Meridian Financial… co-signed by Moreno Holdings.' },
            { name: 'Aryan', text: 'The garage was never failing. Someone squeezed it on purpose. Daniel needs to see this.' },
          ], () => { g.state.flags.foundDocs = true; mgr.advance(); }),
        } : null,
      },
      {
        text: 'Step outside',
        mode: 'home',
        target: () => ({ area: 'home', x: 0.5, z: 5.0, label: 'Front door' }),
        prompt: () => null,
        check: (ctx) => ctx.mode === 'world',
      },
      {
        text: 'Talk to Daniel at Khan Motors',
        mode: 'world',
        target: () => ({ x: DANIEL.x, z: DANIEL.z, label: 'Daniel · Khan Motors' }),
        prompt: () => ({
          x: DANIEL.x, z: DANIEL.z, radius: 2.4, label: 'Talk to Daniel',
          use: (g, mgr) => g.say([
            { name: 'Daniel', text: 'Aryan! Man, look at you. You look like you haven’t slept since the funeral.' },
            { name: 'Aryan', text: 'I found Dad’s paperwork. Moreno Holdings forced the default on Meridian’s loan. The garage was set up.' },
            { name: 'Daniel', text: 'I knew it. The bay’s still open — help me finish three jobs today and we’ll keep the lights on while we dig.' },
          ], () => mgr.advance()),
        }),
      },
    ],
  },
  // =========================================================================
  {
    id: 'blood_and_oil',
    chapter: 'CHAPTER 1 · BLOOD & OIL',
    title: 'Blood & Oil',
    reward: 250,
    summary: 'Find the three workshop tools inside Khan Motors, then report back to Daniel on the forecourt.',
    steps: [
      {
        text: 'Pick up the torque wrench in Bay 1',
        mode: 'world',
        target: () => null,
        toolId: 'tool_torque',
        targetOf: (ctx) => toolTarget(ctx, 'tool_torque'),
        prompt: (ctx) => toolPrompt(ctx, 'tool_torque'),
      },
      {
        text: 'Pick up the diagnostic scanner in Bay 2',
        mode: 'world',
        targetOf: (ctx) => toolTarget(ctx, 'tool_scanner'),
        prompt: (ctx) => toolPrompt(ctx, 'tool_scanner'),
      },
      {
        text: 'Pick up the impact driver from the side bench',
        mode: 'world',
        targetOf: (ctx) => toolTarget(ctx, 'tool_driver'),
        prompt: (ctx) => toolPrompt(ctx, 'tool_driver'),
      },
      {
        text: 'Return to Daniel',
        mode: 'world',
        target: () => ({ x: DANIEL.x, z: DANIEL.z, label: 'Daniel' }),
        prompt: () => ({
          x: DANIEL.x, z: DANIEL.z, radius: 2.4, label: 'Talk to Daniel',
          use: (g, mgr) => g.say([
            { name: 'Daniel', text: 'All three tools and three paying customers. You still have your old man’s hands.' },
            { name: 'Aryan', text: 'That’s a start. But paper debt won’t fix itself — I need to see who’s really behind Moreno’s squeeze.' },
            { name: 'Daniel', text: 'Then take the sedan. Sara’s at Café Nova digging into Meridian’s filings — she’s been asking about you.' },
          ], () => mgr.advance()),
        }),
      },
    ],
  },
  // =========================================================================
  {
    id: 'the_repo',
    chapter: 'CHAPTER 1 · THE REPO',
    title: 'The Repo',
    reward: 400,
    summary: 'Take the Khan Sedan from the driveway, drive to Nova Park, then meet Sara inside Café Nova.',
    steps: [
      {
        text: 'Get into the Khan Sedan on the driveway',
        mode: 'world',
        targetOf: (ctx) => {
          const car = ctx.g.vehicles.byId.khan_sedan;
          return car ? { x: car.pos.x, z: car.pos.z, label: 'Khan Sedan' } : null;
        },
        prompt: () => null,
        check: (ctx) => ctx.inVehicle && ctx.carId === 'khan_sedan',
      },
      {
        text: 'Drive to Nova Park and park near Café Nova',
        mode: 'world',
        target: () => ({ x: CAFE_PARK.x, z: CAFE_PARK.z, label: 'Café Nova · Nova Park' }),
        prompt: () => null,
        check: (ctx) => ctx.inVehicle && ctx.dist < 9.5,
      },
      {
        text: 'Walk to Café Nova and head inside',
        mode: 'world',
        target: () => ({ x: CAFE_DOOR.x, z: CAFE_DOOR.z, label: 'Café Nova' }),
        prompt: () => ({
          x: CAFE_DOOR.x, z: CAFE_DOOR.z, radius: 2.4, label: 'Enter Café Nova',
          use: (g) => g.enterInterior('cafe'),
        }),
        check: (ctx) => ctx.mode === 'cafe',
      },
      {
        text: 'Talk to Sara inside Café Nova',
        mode: 'cafe',
        target: () => ({ area: 'cafe', x: SARA_LOCAL.x, z: SARA_LOCAL.z, label: 'Sara' }),
        prompt: (ctx) => ctx.mode === 'cafe' ? {
          area: 'cafe', x: SARA_LOCAL.x, z: SARA_LOCAL.z, radius: 2.1, label: 'Talk to Sara',
          use: (g, mgr) => g.say([
            { name: 'Sara', text: 'Aryan Khan. Daniel said you’d come. Sit — no, actually, don’t get comfortable.' },
            { name: 'Sara', text: 'Meridian Financial called in your father’s loan three weeks before he died. The buyer of the debt was a shell owned by Moreno Holdings.' },
            { name: 'Aryan', text: 'So Victor Moreno took the garage without ever signing his name.' },
            { name: 'Sara', text: 'Almost. The original guarantee is filed at Moreno Tower. Get me proof and I can put it on every front page in Nova City.' },
          ], () => mgr.advance()),
        } : null,
      },
    ],
  },
  // =========================================================================
  {
    id: 'paper_trail',
    chapter: 'CHAPTER 1 · PAPER TRAIL',
    title: 'Paper Trail',
    reward: 600,
    summary: 'Drive downtown to Moreno Tower, photograph the loan guarantee in the lobby, and bring the proof back to Daniel at Khan Motors.',
    steps: [
      {
        text: 'Drive downtown to Moreno Tower',
        mode: 'any',
        target: () => ({ x: MORENO_DRIVE.x, z: MORENO_DRIVE.z, label: 'Moreno Tower · Downtown' }),
        prompt: () => null,
        check: (ctx) => ctx.dist < 9.5,
      },
      {
        text: 'Photograph the loan guarantee in the lobby',
        mode: 'world',
        target: () => ({ x: MORENO_LOBBY.x, z: MORENO_LOBBY.z, label: 'Moreno Tower lobby' }),
        prompt: (ctx) => ctx.mode === 'world' ? {
          x: MORENO_LOBBY.x, z: MORENO_LOBBY.z, radius: 3.1, label: 'Photograph Moreno Holdings lobby',
          use: (g, mgr) => g.say([
            { name: 'Aryan', text: 'Page forty-one. Meridian Financial, loan guarantee, signed by Victor Moreno himself.' },
            { name: 'Aryan', text: 'Wait — that’s the guard. Time to go. Daniel’s going to want to see this.' },
          ], () => mgr.advance()),
        } : null,
      },
      {
        text: 'Bring the proof back to Daniel at Khan Motors',
        mode: 'world',
        target: () => ({ x: DANIEL.x, z: DANIEL.z, label: 'Daniel · Khan Motors' }),
        prompt: () => ({
          x: DANIEL.x, z: DANIEL.z, radius: 2.4, label: 'Talk to Daniel',
          use: (g, mgr) => g.say([
            { name: 'Daniel', text: 'That’s his signature. Right there in black and white. We can take the garage back.' },
            { name: 'Aryan', text: 'We take back more than the garage. This is only the first page of Moreno’s ledger.' },
            { name: 'Daniel', text: 'Then welcome home, brother. Nova City hasn’t seen the last of the Khans.' },
          ], () => mgr.advance()),
        }),
      },
    ],
  },
];

const TOOL_TEXT = {
  tool_torque: { label: 'Torque wrench', line: 'Dad’s torque wrench. The handle’s worn to his grip.' },
  tool_scanner: { label: 'Diagnostic scanner', line: 'Diagnostic scanner — still holds a charge.' },
  tool_driver: { label: 'Impact driver', line: 'Impact driver. Daniel’s going to want this back in the bay.' },
};

function findTool(ctx, id) {
  return ctx.g.world.pickups.find((p) => p.id === id);
}

function toolTarget(ctx, id) {
  const p = findTool(ctx, id);
  return p ? { x: p.x, z: p.z, label: p.label } : null;
}

function toolPrompt(ctx, id) {
  const g = ctx.g;
  const p = findTool(ctx, id);
  if (!p || g.collectedPickups.has(id)) return null;
  return {
    x: p.x, z: p.z, radius: 1.85, label: `Take ${p.label}`,
    use: (game, mgr) => {
      if (game.collectPickup(id)) {
        if (TOOL_TEXT[id]) game.toast(TOOL_TEXT[id].line, 'info');
        mgr.advance();
      }
    },
  };
}

export class MissionManager {
  constructor(game) {
    this.game = game;
    this.defs = MISSION_DEFS;
    this.index = 0;
    this.stepIndex = 0;
    this.freeRoam = false;
    this.onChange = () => {};
  }

  reset() {
    this.index = 0;
    this.stepIndex = 0;
    this.freeRoam = false;
    this.onChange();
  }

  serialize() {
    return { index: this.index, stepIndex: this.stepIndex, freeRoam: this.freeRoam };
  }

  restore(data) {
    if (!data) return;
    this.freeRoam = !!data.freeRoam;
    this.index = Math.min(this.defs.length - 1, Math.max(0, data.index | 0));
    this.stepIndex = Math.max(0, Math.min(this.defs[this.index]?.steps.length - 1 ?? 0, data.stepIndex | 0));
    if (this.freeRoam) { this.index = this.defs.length; this.stepIndex = 0; }
    this.onChange();
  }

  get mission() { return this.freeRoam ? null : this.defs[this.index]; }
  get step() { return this.freeRoam ? null : this.mission?.steps[this.stepIndex]; }
  get totalMissions() { return this.defs.length; }

  _ctx() {
    const g = this.game;
    const p = g.player;
    const inVehicle = !!p.inVehicle;
    const px = inVehicle ? p.inVehicle.pos.x : p.pos.x;
    const pz = inVehicle ? p.inVehicle.pos.z : p.pos.z;
    const t = this.target();
    const dist = t ? Math.hypot(t.x - px, t.z - pz) : Infinity;
    return { g, mode: p.mode, inVehicle, carId: inVehicle ? p.inVehicle.id : null, px, pz, target: t, dist, step: this.step };
  }

  target() {
    const step = this.step;
    if (!step) return null;
    const ctx = { g: this.game, mode: this.game.player.mode, inVehicle: !!this.game.player.inVehicle, carId: this.game.player.inVehicle?.id ?? null };
    const t = step.targetOf ? step.targetOf(ctx) : (step.target ? step.target(ctx) : null);
    return targetToWorld(t);
  }

  // Returns the active mission prompt in world coordinates, or null.
  getPrompt() {
    const step = this.step;
    if (!step?.prompt) return null;
    const ctx = { g: this.game, mode: this.game.player.mode, inVehicle: !!this.game.player.inVehicle, carId: this.game.player.inVehicle?.id ?? null };
    const pr = step.prompt(ctx);
    if (!pr) return null;
    if (pr.area && pr.area !== ctx.mode) return null;
    const w = localToWorld(pr.area, pr.x, pr.z);
    return { ...pr, x: w.x, z: w.z, area: pr.area, mission: true, use: (g = this.game) => pr.use(g ?? this.game, this) };
  }

  update(dt) {
    if (this.freeRoam) return;
    // Allow a few zero-input auto steps to chain in one frame.
    for (let guard = 0; guard < 4; guard++) {
      const step = this.step;
      if (!step) return;
      const ctx = this._ctx();
      // Interaction steps (no check) wait for the player's input.
      // Steps with a check own their own conditions (some, like "enter the
      // house", complete after the mode changes), so don't gate them by mode.
      if (!step.check) return;
      if (step.check(ctx, this)) {
        if (this.advance(true)) continue;
      }
      return;
    }
  }

  advance(silent = false) {
    if (this.freeRoam) return false;
    const mission = this.mission;
    this.stepIndex++;
    if (this.stepIndex >= mission.steps.length) {
      this._complete(mission);
      return true;
    }
    if (!silent) this.game.audio.ui();
    this.onChange();
    if (!silent) this.game.save();
    return true;
  }

  _complete(mission) {
    const g = this.game;
    const reward = mission.reward;
    g.state.money += reward;
    g.stats.missionsDone += 1;
    g.audio.cash();
    g.audio.mission();
    g.flashMoney();
    const prevChapter = mission.chapter;
    this.index++;
    this.stepIndex = 0;
    if (this.index >= this.defs.length) {
      this.freeRoam = true;
      g.showBanner('CHAPTER ONE COMPLETE', 'The Underworld', `${mission.title} passed  ·  +$${reward}  ·  Free roam unlocked`, 'chapter', 4600);
      g.toast('Free roam unlocked — explore Nova City at your own pace', 'good', 4200);
      g.onStoryComplete();
    } else {
      const next = this.defs[this.index];
      g.showBanner('MISSION PASSED', mission.title, `+$${reward}  ·  Next: ${next.title}`, 'passed', 3400);
      g.toast(`New mission: ${next.title}`, 'info', 3600);
      if (next.chapter !== prevChapter) {
        // small chapter milestone toast
        setTimeout(() => { if (!g.paused) g.toast(next.chapter, 'info', 3200); }, 1200);
      }
    }
    this.onChange();
    g.save();
  }
}

// Ambient (non-mission) dialogue used when replaying NPC chats in free roam.
export const AMBIENT_TALK = {
  Daniel: [
    { name: 'Daniel', text: 'Garage is humming again. Keep your eyes open down by Moreno Tower, yeah?' },
    { name: 'Daniel', text: 'If you get into trouble, just run. I’m a mechanic, not a lawyer.' },
  ],
  Sara: [
    { name: 'Sara', text: 'I’m still cross-checking the Meridian filings. Coffee’s fresh if you need a minute.' },
    { name: 'Sara', text: 'Victor Moreno doesn’t leave fingerprints. That’s exactly why we keep copies.' },
  ],
};

export { MISSION_DEFS };
