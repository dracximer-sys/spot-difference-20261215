// Pure world logic: deterministic scene building, differences, clicking, scoring.
// No canvas, no DOM — the node dossier and autopilot run this exact code.
import { SCENES, DIFF_TYPES, DIFFS_PER_SCENE, OBJECT_COLORS, RANKS, TIDE_STATES, CALL_BONUS_SCORE } from './data.js';
import { rngFrom } from './random.js';

export const PANEL_W = 600;
export const PANEL_H = 452;
const HORIZON = 300;

// Where each kind lives: [yMin, yMax, scaleMin, scaleMax]
const ZONES = {
  cloud: [34, 96, 0.8, 1.3], bird: [40, 130, 0.7, 1.1], sun: [44, 70, 1, 1],
  tower: [150, 210, 1.1, 1.5], house: [196, 268, 0.9, 1.35], stall: [232, 292, 0.95, 1.3],
  palm: [196, 276, 1, 1.45], tree: [206, 282, 0.95, 1.4], boat: [318, 392, 0.95, 1.45],
  lamp: [224, 300, 0.9, 1.2], lantern: [120, 210, 0.8, 1.15], flag: [180, 258, 0.9, 1.25],
  umbrella: [262, 330, 0.95, 1.3], cart: [300, 366, 0.9, 1.25], person: [292, 382, 0.85, 1.2],
  crate: [322, 404, 0.85, 1.25], fence: [330, 392, 0.9, 1.2], rock: [340, 416, 0.8, 1.3],
  flower: [348, 424, 0.75, 1.15],
};
const PATTERN_KINDS = new Set(['house', 'stall', 'umbrella', 'flag', 'boat', 'tower']);
const COUNT_KINDS = ['flower', 'bird', 'crate', 'lantern', 'rock'];

function makeObject(rng, id, kind, x) {
  const [yMin, yMax, sMin, sMax] = ZONES[kind] || ZONES.rock;
  return {
    id, kind,
    x: x !== undefined ? x : rng.range(36, PANEL_W - 36),
    y: rng.range(yMin, yMax),
    s: rng.range(sMin, sMax),
    color: rng.pick(OBJECT_COLORS),
    color2: rng.pick(OBJECT_COLORS),
    pattern: rng.int(0, 2), // 0 plain, 1 stripes, 2 dots
    flip: rng.next() < 0.5 ? -1 : 1,
    seed: rng.int(1, 99999),
  };
}

// Build one scene: objectsA (before), objectsB (after), diffs[7] with click targets.
// Deterministic in (sceneIndex, seed).
export function buildScene(sceneIndex, seed = 1) {
  const def = SCENES[sceneIndex % SCENES.length];
  const rng = rngFrom((seed * 1000003 + sceneIndex * 9176 + 77) >>> 0);

  const objects = [];
  let id = 0;
  // Sky layer
  for (let i = 0; i < 4; i++) objects.push(makeObject(rng, id++, 'cloud', 60 + i * 150 + rng.range(-30, 30)));
  objects.push({ ...makeObject(rng, id++, 'sun', rng.range(70, 530)), color: '#ffd60a' });
  for (let i = 0; i < 3; i++) objects.push(makeObject(rng, id++, 'bird'));
  // Themed layer: 30 objects from the scene's own mix
  for (let i = 0; i < 30; i++) objects.push(makeObject(rng, id++, def.kinds[i % def.kinds.length]));
  // Ground scatter
  for (let i = 0; i < 6; i++) objects.push(makeObject(rng, id++, rng.pick(['flower', 'rock', 'crate'])));
  // The sign board — always present, its text is one of the seven differences.
  const sign = { id: id++, kind: 'sign', x: rng.range(120, 480), y: 168, s: 1.15,
    color: def.accent, color2: '#fff8e7', pattern: 0, flip: 1, seed: rng.int(1, 99999),
    text: def.signA };
  objects.push(sign);
  objects.sort((a, b) => a.y - b.y);

  const A = objects.map(o => ({ ...o }));
  const B = objects.map(o => ({ ...o }));
  const byIdB = new Map(B.map(o => [o.id, o]));
  const diffs = [];
  const usedPos = [{ x: sign.x, y: sign.y }];
  const farEnough = (x, y, d = 78) => usedPos.every(p => Math.hypot(p.x - x, p.y - y) >= d);

  const candidates = rng.shuffle(objects.filter(o =>
    !['cloud', 'sun', 'sign'].includes(o.kind)));
  const take = (pred, dist = 78) => {
    let i = candidates.findIndex(o => pred(o) && farEnough(o.x, o.y, dist));
    if (i < 0) i = candidates.findIndex(o => pred(o) && farEnough(o.x, o.y, 52));
    if (i < 0) return null;
    const [o] = candidates.splice(i, 1);
    usedPos.push({ x: o.x, y: o.y });
    return o;
  };
  const types = rng.shuffle(DIFF_TYPES.map(t => t.id));

  for (const type of types) {
    if (diffs.length >= DIFFS_PER_SCENE) break;
    if (type === 'sign') {
      byIdB.get(sign.id).text = def.signB;
      diffs.push({ id: diffs.length, type, x: sign.x, y: sign.y, r: 52,
        label: `Sign: "${def.signA}" -> "${def.signB}"` });
    } else if (type === 'color') {
      const o = take(() => true); if (!o) continue;
      const b = byIdB.get(o.id);
      let c = rng.pick(OBJECT_COLORS);
      if (c === b.color) c = OBJECT_COLORS[(OBJECT_COLORS.indexOf(c) + 5) % OBJECT_COLORS.length];
      b.color = c;
      diffs.push({ id: diffs.length, type, x: o.x, y: o.y, r: 44, label: `${o.kind} changed color` });
    } else if (type === 'missing') {
      const o = take(() => true); if (!o) continue;
      const i = B.findIndex(x => x.id === o.id); B.splice(i, 1);
      diffs.push({ id: diffs.length, type, x: o.x, y: o.y, r: 44, label: `${o.kind} vanished` });
    } else if (type === 'moved') {
      const o = take(o => o.x > 90 && o.x < PANEL_W - 130); if (!o) continue;
      const b = byIdB.get(o.id);
      b.x = o.x + (o.x < PANEL_W / 2 ? 64 : -64);
      diffs.push({ id: diffs.length, type, x: (o.x + b.x) / 2, y: o.y, r: 58,
        label: `${o.kind} moved sideways` });
    } else if (type === 'pattern') {
      const o = take(o => PATTERN_KINDS.has(o.kind)); if (!o) continue;
      const b = byIdB.get(o.id);
      b.pattern = (o.pattern + rng.int(1, 2)) % 3;
      if (b.pattern === o.pattern) b.pattern = (o.pattern + 1) % 3;
      diffs.push({ id: diffs.length, type, x: o.x, y: o.y, r: 46,
        label: `${o.kind} pattern flipped` });
    } else if (type === 'added') {
      let x = 0, y = 0, ok = false;
      for (let t = 0; t < 40 && !ok; t++) {
        x = rng.range(50, PANEL_W - 50); y = rng.range(240, 400);
        ok = farEnough(x, y);
      }
      if (!ok) continue;
      usedPos.push({ x, y });
      const kind = rng.pick(def.kinds.filter(k => ZONES[k] && ZONES[k][0] > 150));
      const o = makeObject(rng, 10000 + diffs.length, kind, x);
      o.y = y;
      B.push(o); B.sort((a, b) => a.y - b.y);
      diffs.push({ id: diffs.length, type, x, y, r: 46, label: `A ${kind} washed in` });
    } else if (type === 'count') {
      const o = take(o => COUNT_KINDS.includes(o.kind)) || take(() => true);
      if (!o) continue;
      // Two extra copies beside the original in panel B.
      for (let k = 0; k < 2; k++) {
        const copy = { ...byIdB.get(o.id), id: 20000 + diffs.length * 10 + k,
          x: o.x + (k === 0 ? 34 : 64) * (o.x > PANEL_W - 140 ? -1 : 1), y: o.y + (k ? 6 : -4) };
        B.push(copy);
      }
      B.sort((a, b) => a.y - b.y);
      diffs.push({ id: diffs.length, type, x: o.x + 30 * (o.x > PANEL_W - 140 ? -1 : 1),
        y: o.y, r: 56, label: `More ${o.kind}s than before` });
    }
  }
  // Safety net: if spacing starved a type, top up with color swaps so every
  // scene always carries exactly DIFFS_PER_SCENE real differences.
  let guard = 0;
  while (diffs.length < DIFFS_PER_SCENE && guard++ < 60) {
    const o = candidates.pop(); if (!o) break;
    const b = byIdB.get(o.id); if (!b) continue;
    b.color = OBJECT_COLORS[(OBJECT_COLORS.indexOf(b.color) + 7) % OBJECT_COLORS.length];
    diffs.push({ id: diffs.length, type: 'color', x: o.x, y: o.y, r: 44,
      label: `${o.kind} changed color` });
  }
  diffs.forEach((d, i) => { d.id = i; });
  // Tide state bites for real: the condition shrinks the click target of the
  // difference type it hides (dusk eats color, fog eats sign text, lantern
  // glow flattens pattern). Reading the condition = knowing what to lens.
  const tide = TIDE_STATES.find(t => t.id === def.tide) || TIDE_STATES[0];
  const hiddenByTide = { dusk: 'color', fog: 'sign', glow: 'pattern' }[tide.id];
  for (const d of diffs) if (d.type === hiddenByTide) { d.r = Math.round(d.r * 0.72); d.tideHard = true; }
  return { def, tide, sceneIndex, objectsA: A, objectsB: B, diffs, horizon: HORIZON };
}

// One click in panel-local coordinates. Returns the diff hit or null (misclick).
export function attemptClick(scene, foundIds, x, y) {
  let best = null, bestD = Infinity;
  for (const d of scene.diffs) {
    if (foundIds.has(d.id)) continue;
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist <= d.r && dist < bestD) { best = d; bestD = dist; }
  }
  return best;
}

// ---- TIDE CALL: pure logic, shared by game, autopilot and dossier ----
// Types still unfound in this scene (each type appears exactly once).
export function unfoundTypes(diffs, foundIds) {
  const foundTypes = new Set(diffs.filter(d => foundIds.has(d.id)).map(d => d.type));
  return DIFF_TYPES.filter(t => !foundTypes.has(t.id));
}
// A scene opens with the highest-paying call armed (Pattern, 16 coins):
// the richest call is also the hardest read, so re-calling is a decision.
export function defaultCallType(diffs, foundIds = new Set()) {
  const left = unfoundTypes(diffs, foundIds);
  if (!left.length) return null;
  return left.reduce((a, t) => (t.coins > a.coins ? t : a)).id;
}
// [C] cycles the call through unfound types only, in DIFF_TYPES order.
export function nextCallType(diffs, foundIds, currentId) {
  const left = unfoundTypes(diffs, foundIds);
  if (!left.length) return null;
  const i = left.findIndex(t => t.id === currentId);
  return left[(i + 1) % left.length].id;
}
// Resolve one find against the armed call. Right: +50 score, the find's
// coins are doubled (coinBonus = the type's coin value), chain grows.
// Wrong type: no bonus, chain resets, call stays armed for the next find.
export function resolveCall(callType, hitType, chain) {
  if (callType && callType === hitType) {
    const t = DIFF_TYPES.find(x => x.id === hitType);
    return { right: true, chain: chain + 1, scoreBonus: CALL_BONUS_SCORE, coinBonus: t ? t.coins : 0 };
  }
  return { right: false, chain: 0, scoreBonus: 0, coinBonus: 0 };
}

export function rankFor(score) {
  let rank = RANKS[0], next = null;
  for (let i = 0; i < RANKS.length; i++) {
    if (score >= RANKS[i].at) { rank = RANKS[i]; next = RANKS[i + 1] || null; }
  }
  return { rank, next };
}

export function starsFor(found, total, misclicks, timeLeft) {
  if (found < total) return found >= total - 2 ? 1 : 0;
  if (misclicks <= 1 && timeLeft >= 20) return 3;
  if (misclicks <= 4) return 2;
  return 1;
}

export function adviceFor(byType) {
  let worst = null, worstRate = 2;
  for (const t of DIFF_TYPES) {
    const s = byType[t.id]; if (!s || s.seen === 0) continue;
    const rate = s.found / s.seen;
    if (rate < worstRate) { worstRate = rate; worst = t; }
  }
  if (!worst) return 'Finish a scene and the tide will read your eyes.';
  if (worstRate >= 0.99) return 'Flawless reading. Raise the stakes: chase speed, keep the streak alive.';
  return `Weakest read: ${worst.name} (${Math.round(worstRate * 100)}% found). ${worst.hint} Use BLINK COMPARE on that kind first.`;
}
