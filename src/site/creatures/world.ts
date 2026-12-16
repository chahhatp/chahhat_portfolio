/**
 * The creatures' world (spec §4b): butterflies and fireflies living across
 * the whole page in page px. Pure simulation: `stepWorld` advances it from
 * the frame's input; the overlay only draws what it holds.
 *
 * Creatures are mutated in place: with 240 of them at 60 fps, allocating new
 * objects every frame would only feed the garbage collector.
 */
import { createRng, randomBetween, type Rng } from "@/lib/rng";
import { allButterflyLooks, FLAP_FRAMES, type ButterflyLook } from "./butterflies";
import {
  FIREFLY_FRAMES,
  FLAP_INTERVAL,
  advanceBlink,
  blinkGlow,
  createBlink,
  type Blink,
} from "./fireflies";
import {
  approach,
  cardForce,
  edgeForce,
  fleeForce,
  homeForce,
  limit,
  nearestWithin,
  perpendicular,
  wanderDirection,
  wrapX,
  type Rect,
  type Vec,
} from "./steering";

export const POPULATION = {
  desktop: { butterflies: 100, fireflies: 90 }, // spec §4b said 150 butterflies; cut to 100
  phone: { butterflies: 60, fireflies: 40 },
} as const satisfies Record<string, Population>;
export interface Population {
  readonly butterflies: number;
  readonly fireflies: number;
}

/** What the browser says about the device; either value may be missing. */
export interface DeviceHints {
  /** `navigator.hardwareConcurrency`: logical CPU cores. */
  readonly cores?: number;
  /** `navigator.deviceMemory` (Chromium only): GB, rounded down to a power of two. */
  readonly memoryGb?: number;
}

/** At or below either limit a device counts as low-end. */
export const LOW_END = { cores: 4, memoryGb: 4 } as const;

/**
 * The spec's population (§4b), halved on low-end devices so the simulation
 * keeps up there. Unknown hints count as capable.
 */
export function populationFor(phone: boolean, device: DeviceHints): Population {
  const base = phone ? POPULATION.phone : POPULATION.desktop;
  const lowEnd =
    (device.cores !== undefined && device.cores <= LOW_END.cores) ||
    (device.memoryGb !== undefined && device.memoryGb <= LOW_END.memoryGb);
  if (!lowEnd) return base;
  return {
    butterflies: Math.round(base.butterflies / 2),
    fireflies: Math.round(base.fireflies / 2),
  };
}

/** Behaviour numbers; flee radii and speeds are from spec §4b. */
export const BUTTERFLY = {
  speed: [20, 60],
  fleeRadius: 140,
  fleeSpeed: 300,
  /** Flaps faster for this long after a scare (s). */
  excitedFor: 0.8,
  flapInterval: [0.12, 0.22],
  /** Seconds between looks for somewhere to land, how far it looks, how long it stays. */
  landingCheck: [2, 6],
  landingReach: 70,
  landedFor: [1, 3],
} as const;

export const FIREFLY = {
  speed: [8, 25],
  fleeRadius: 110,
  fleeSpeed: 220,
  /** Flashes to full glow and flaps twice as fast for this long after a scare (s). */
  excitedFor: 0.8,
  /** Random hovering pauses: how long, and how long between them (s). */
  pause: [0.6, 2],
  pauseEvery: [3, 9],
} as const;

/** A tap scatters creatures within this radius (px) and leaves a ripple. */
const TAP_RADIUS = 160;
const TAP_SPEED = 340;
export const RIPPLE_LIFE = 0.5;

const SIDE_KICK = 90;
/** Sideways speed (px/s) needed to turn a firefly round, so slow drifters don't flicker. */
const FACING_SPEED = 4;
const CARD_MARGIN = 24;
const CARD_PUSH = 45;
const EDGE_ZONE = 120;
const EDGE_PUSH = 60;
const HOME_PULL = 18;
const FLURRY_GAIN = 0.12;
const MAX_FLURRY = 3000;
const MAX_SPEED = 420;
/** Creatures further than this many viewports from the screen update on a cheap timer. */
const ACTIVE_VIEWPORTS = 1;
const IDLE_STEP = 0.25;
/** Share of creatures that live away from their usual zone. */
const STRAYS = 0.12;

interface Body {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Page y it drifts back towards: day zone for butterflies, night for fireflies. */
  homeY: number;
  readonly seed: number;
  readonly speed: number;
  readonly wanderRate: number;
  /** Fleeing: seconds left of the excited state. */
  excited: number;
  /** Time banked while far off screen, spent in one cheap step. */
  idle: number;
}

/** Anything with flapping wings. */
interface Flapper {
  readonly flapInterval: number;
  flapTimer: number;
  /** Current wing frame. */
  frame: number;
}

export interface Butterfly extends Body, Flapper {
  readonly look: ButterflyLook;
  readonly bobPhase: number;
  readonly bobSpeed: number;
  /** Seconds left sitting on a perch (0 = flying). */
  landed: number;
  /** Perch it is flying to, if any. */
  target: Vec | null;
  nextLanding: number;
}

export interface Firefly extends Body, Flapper {
  readonly blink: Blink;
  /** Flying left: draw the mirrored sprite. */
  mirrored: boolean;
  /** Seconds left hovering in place. */
  paused: number;
  nextPause: number;
}

export interface Ripple {
  readonly x: number;
  readonly y: number;
  age: number;
}

export interface World {
  width: number;
  height: number;
  readonly butterflies: Butterfly[];
  readonly fireflies: Firefly[];
  readonly ripples: Ripple[];
  readonly rng: Rng;
}

export interface WorldInput {
  /** Seconds since the last step. */
  readonly dt: number;
  /** Seconds, for the wander noise. */
  readonly time: number;
  /** The visible slice of the page, in page px. */
  readonly viewTop: number;
  readonly viewHeight: number;
  /** Mouse position in page px, or null (touch, or the mouse left the page). */
  readonly pointer: Vec | null;
  /** Taps since the last step, in page px. */
  readonly taps: readonly Vec[];
  /** Page scroll speed in px/s (positive = scrolling down). */
  readonly scrollVelocity: number;
  /** Text cards to avoid, in page px. */
  readonly cards: readonly Rect[];
  /** Places a butterfly may land (flower heads, card edges), in page px. */
  readonly perches: readonly Vec[];
  /** Recruiter mode: everything holds still. */
  readonly paused?: boolean;
}

const between = (rng: Rng, [min, max]: readonly [number, number]) => randomBetween(rng, min, max);

/** Home bands: butterflies densest at the top (day), fireflies at the bottom (night). */
function homeFraction(rng: Rng, kind: "butterfly" | "firefly"): number {
  if (rng() < STRAYS) return rng();
  const spread = rng() ** 2;
  return kind === "butterfly" ? spread * 0.55 : 1 - spread * 0.45;
}

function body(rng: Rng, width: number, height: number, kind: "butterfly" | "firefly"): Body {
  const homeY = homeFraction(rng, kind) * height;
  const speed = between(rng, kind === "butterfly" ? BUTTERFLY.speed : FIREFLY.speed);
  return {
    x: rng() * width,
    y: Math.min(height, Math.max(0, homeY + randomBetween(rng, -80, 80))),
    vx: 0,
    vy: 0,
    homeY,
    seed: Math.floor(rng() * 10_000),
    speed,
    wanderRate: randomBetween(rng, 0.15, 0.45),
    excited: 0,
    idle: 0,
  };
}

export function createWorld(
  width: number,
  height: number,
  population: Population,
  seed = 3,
): World {
  const rng = createRng(seed);
  const looks = allButterflyLooks();
  const butterflies = Array.from({ length: population.butterflies }, (): Butterfly => {
    const flapInterval = between(rng, BUTTERFLY.flapInterval);
    return {
      ...body(rng, width, height, "butterfly"),
      look: looks[Math.floor(rng() * looks.length)],
      flapInterval,
      flapTimer: rng() * flapInterval,
      frame: Math.floor(rng() * FLAP_FRAMES),
      bobPhase: rng() * Math.PI * 2,
      bobSpeed: randomBetween(rng, 2, 4),
      landed: 0,
      target: null,
      nextLanding: between(rng, BUTTERFLY.landingCheck),
    };
  });
  const fireflies = Array.from({ length: population.fireflies }, (): Firefly => ({
    ...body(rng, width, height, "firefly"),
    blink: createBlink(rng),
    flapInterval: between(rng, FLAP_INTERVAL),
    flapTimer: rng() * FLAP_INTERVAL[1],
    frame: Math.floor(rng() * FIREFLY_FRAMES.length),
    mirrored: rng() < 0.5,
    paused: 0,
    nextPause: between(rng, FIREFLY.pauseEvery),
  }));
  return { width, height, butterflies, fireflies, ripples: [], rng };
}

/** Keeps everyone at the same relative spot when the page changes size. */
export function resizeWorld(world: World, width: number, height: number) {
  if (world.width === width && world.height === height) return;
  const sx = world.width > 0 ? width / world.width : 1;
  const sy = world.height > 0 ? height / world.height : 1;
  for (const c of [...world.butterflies, ...world.fireflies]) {
    c.x *= sx;
    c.y *= sy;
    c.homeY *= sy;
    if ("target" in c) c.target = null;
  }
  world.width = width;
  world.height = height;
}

/** Small vertical flutter bob in px, drawn on top of the position. */
export function bobOffset(b: Butterfly, time: number): number {
  return b.landed > 0 ? 0 : Math.sin(time * b.bobSpeed + b.bobPhase) * 2;
}

/** The frame's surroundings, trimmed for creatures far off screen. */
interface Env {
  readonly pointer: Vec | null;
  readonly taps: readonly Vec[];
  readonly cards: readonly Rect[];
  readonly perches: readonly Vec[];
  readonly flurry: number;
}

const QUIET: Env = { pointer: null, taps: [], cards: [], perches: [], flurry: 0 };

/** Sum of the flee pushes from the cursor and this frame's taps. */
function threat(c: Body, env: Env, radius: number, speed: number): Vec {
  let x = 0;
  let y = 0;
  const position = { x: c.x, y: c.y };
  if (env.pointer) {
    const f = fleeForce(position, env.pointer, radius, speed);
    x += f.x;
    y += f.y;
  }
  for (const tap of env.taps) {
    const f = fleeForce(position, tap, TAP_RADIUS, TAP_SPEED);
    x += f.x;
    y += f.y;
  }
  return { x, y };
}

/** Cruise velocity: wander plus the soft pulls (home band, page edges, cards). */
function cruise(c: Body, world: World, time: number, env: Env, speed: number): Vec {
  const wander = wanderDirection(time, c.wanderRate, c.seed);
  const card = cardForce({ x: c.x, y: c.y }, env.cards, CARD_MARGIN, CARD_PUSH);
  const band = world.height * 0.08;
  return {
    x: wander.x * speed + card.x,
    y:
      wander.y * speed +
      homeForce(c.y, c.homeY, band, HOME_PULL) +
      edgeForce(c.y, world.height, EDGE_ZONE, EDGE_PUSH) +
      card.y,
  };
}

/** Flee if threatened (with a sideways kick on the first moment); true when fleeing. */
function flee(c: Body, world: World, push: Vec, dt: number, excitedFor: number): boolean {
  if (push.x === 0 && push.y === 0) return false;
  if (c.excited <= 0) {
    const length = Math.hypot(push.x, push.y);
    const kick = perpendicular({ x: push.x / length, y: push.y / length }, world.rng() - 0.5);
    c.vx += kick.x * SIDE_KICK;
    c.vy += kick.y * SIDE_KICK;
  }
  c.excited = excitedFor;
  const v = approach({ x: c.vx, y: c.vy }, { x: c.vx + push.x, y: c.vy + push.y }, 10, dt);
  c.vx = v.x;
  c.vy = v.y;
  return true;
}

function move(c: Body, world: World, dt: number, flurry: number) {
  c.vy += flurry * dt;
  const v = limit({ x: c.vx, y: c.vy }, MAX_SPEED);
  c.vx = v.x;
  c.vy = v.y;
  c.x = wrapX(c.x + c.vx * dt, world.width, 20);
  c.y = Math.min(world.height, Math.max(0, c.y + c.vy * dt));
}

/** Lets a scare wear off. Runs before fleeing, so a creature scared right now is fully excited. */
function calmDown(c: Body, dt: number) {
  c.excited = Math.max(0, c.excited - dt);
}

function stepButterfly(b: Butterfly, world: World, time: number, dt: number, env: Env) {
  calmDown(b, dt);
  const push = threat(b, env, BUTTERFLY.fleeRadius, BUTTERFLY.fleeSpeed);
  const scared = push.x !== 0 || push.y !== 0;

  if (b.landed > 0 && !scared) {
    b.landed -= dt;
    if (b.landed <= 0) {
      b.landed = 0;
      b.vy = -b.speed; // take off upwards
    }
    advanceFlap(b, dt, 0.35, FLAP_FRAMES);
    return;
  }
  if (b.landed > 0) b.landed = 0;

  if (flee(b, world, push, dt, BUTTERFLY.excitedFor)) {
    b.target = null;
  } else {
    let goal = cruise(b, world, time, env, b.speed);
    if (b.target) {
      const dx = b.target.x - b.x;
      const dy = b.target.y - b.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 3) {
        b.x = b.target.x;
        b.y = b.target.y;
        b.vx = 0;
        b.vy = 0;
        b.target = null;
        b.landed = between(world.rng, BUTTERFLY.landedFor);
        return;
      }
      goal = { x: (dx / distance) * b.speed, y: (dy / distance) * b.speed };
    } else if ((b.nextLanding -= dt) <= 0) {
      b.nextLanding = between(world.rng, BUTTERFLY.landingCheck);
      b.target = nearestWithin(env.perches, b, BUTTERFLY.landingReach);
    }
    const v = approach({ x: b.vx, y: b.vy }, goal, b.excited > 0 ? 1.2 : 2.5, dt);
    b.vx = v.x;
    b.vy = v.y;
  }
  move(b, world, dt, env.flurry);
  advanceFlap(b, dt, b.excited > 0 ? 2.5 : 1, FLAP_FRAMES);
}

/** Steps the wing frames; `pace` > 1 flaps faster. */
function advanceFlap(c: Flapper, dt: number, pace: number, frames: number) {
  c.flapTimer -= dt * pace;
  while (c.flapTimer <= 0) {
    c.frame = (c.frame + 1) % frames;
    c.flapTimer += c.flapInterval;
  }
}

function stepFirefly(f: Firefly, world: World, time: number, dt: number, env: Env) {
  calmDown(f, dt);
  const push = threat(f, env, FIREFLY.fleeRadius, FIREFLY.fleeSpeed);
  if (flee(f, world, push, dt, FIREFLY.excitedFor)) {
    f.paused = 0;
  } else {
    if (f.paused > 0) f.paused -= dt;
    else if ((f.nextPause -= dt) <= 0) {
      f.paused = between(world.rng, FIREFLY.pause);
      f.nextPause = between(world.rng, FIREFLY.pauseEvery);
    }
    const goal = f.paused > 0 ? { x: 0, y: 0 } : cruise(f, world, time, env, f.speed);
    const v = approach({ x: f.vx, y: f.vy }, goal, f.excited > 0 ? 1 : 1.5, dt);
    f.vx = v.x;
    f.vy = v.y;
  }
  move(f, world, dt, env.flurry);
  advanceBlink(f.blink, dt, world.rng);
  advanceFlap(f, dt, f.excited > 0 ? 2 : 1, FIREFLY_FRAMES.length);
  if (f.vx > FACING_SPEED) f.mirrored = false;
  else if (f.vx < -FACING_SPEED) f.mirrored = true;
}

/**
 * Tail glow 0–1: the blink cycle, or a full flash when scared that fades
 * back into the cycle as the scare wears off.
 */
export function fireflyGlow(f: Firefly): number {
  return Math.max(blinkGlow(f.blink), f.excited / FIREFLY.excitedFor);
}

/** Advances every creature and ripple by `input.dt`. */
export function stepWorld(world: World, input: WorldInput) {
  if (input.paused) return;
  const { dt, time } = input;

  for (const tap of input.taps) world.ripples.push({ x: tap.x, y: tap.y, age: 0 });
  for (const ripple of world.ripples) ripple.age += dt;
  const alive = world.ripples.filter((r) => r.age < RIPPLE_LIFE);
  world.ripples.splice(0, world.ripples.length, ...alive);

  const flurry = Math.max(-MAX_FLURRY, Math.min(MAX_FLURRY, input.scrollVelocity)) * FLURRY_GAIN;
  const near: Env = {
    pointer: input.pointer,
    taps: input.taps,
    cards: input.cards,
    perches: input.perches,
    flurry,
  };
  const reach = input.viewHeight * ACTIVE_VIEWPORTS;
  const top = input.viewTop - reach;
  const bottom = input.viewTop + input.viewHeight + reach;

  const run = <T extends Body>(
    creatures: readonly T[],
    step: (c: T, w: World, t: number, dt: number, env: Env) => void,
  ) => {
    for (const c of creatures) {
      if (c.y >= top && c.y <= bottom) {
        step(c, world, time, dt + c.idle, near);
        c.idle = 0;
      } else if ((c.idle += dt) >= IDLE_STEP) {
        step(c, world, time, c.idle, QUIET);
        c.idle = 0;
      }
    }
  };
  run(world.butterflies, stepButterfly);
  run(world.fireflies, stepFirefly);
}

/** Share of creatures still drawn in recruiter mode (spec §4b: "hides 70%"). */
export const RECRUITER_SHOWN = 0.3;

/**
 * Whether creature `index` stays visible when only `shown` of them are drawn.
 * Spread evenly through the list (3 of every 10 for 0.3), so the ones left are
 * spread across the page.
 */
export function keptWhenThinned(index: number, shown: number = RECRUITER_SHOWN): boolean {
  return index % 10 < Math.round(shown * 10);
}
