// Deterministic dossier: runs the pure world logic for seeds 1..3 over all
// scenes and prints a JSON summary. Same code -> same bytes -> same sha256.
// Usage: node tools/dossier.mjs | sha256sum
import { SCENES, DIFF_TYPES, LENSES, RANKS, DRAFT_CARDS, DIFFS_PER_SCENE } from '../game/src/data.js';
import { buildScene, attemptClick } from '../game/src/world.js';

const byType = {};
for (const t of DIFF_TYPES) byType[t.id] = 0;
let totalObjects = 0, autopilotFound = 0, autopilotClicks = 0, simScore = 0;
const perScene = [];

for (let seed = 1; seed <= 3; seed++) {
  for (let i = 0; i < SCENES.length; i++) {
    const scene = buildScene(i, seed);
    totalObjects += scene.objectsA.length;
    const found = new Set();
    let streak = 0;
    for (const d of scene.diffs) {
      if (seed === 1) byType[d.type]++;
      autopilotClicks++;
      const hit = attemptClick(scene, found, d.x, d.y);
      if (hit) {
        found.add(hit.id); autopilotFound++; streak++;
        simScore += 100 + (streak - 1) * 15;
      }
    }
    if (seed === 1) perScene.push({
      scene: i + 1, name: scene.def.name, place: scene.def.place,
      objects: scene.objectsA.length, differences: scene.diffs.length,
      types: scene.diffs.map(d => d.type).sort(),
      labels: scene.diffs.map(d => d.label),
    });
  }
}

const dossier = {
  game: 'TWIN TIDE — spot what the tide changed',
  mechanic: 'BLINK COMPARE',
  scenes: SCENES.length,
  differencesPerScene: DIFFS_PER_SCENE,
  totalDifferences: SCENES.length * DIFFS_PER_SCENE,
  diffTypes: DIFF_TYPES.map(t => t.id),
  differencesByTypeSeed1: byType,
  lenses: LENSES.map(l => ({ id: l.id, name: l.name, key: l.key, charges: l.charges })),
  ranks: RANKS.map(r => ({ at: r.at, name: r.name })),
  draftCards: DRAFT_CARDS.map(c => ({ id: c.id, name: c.name, gain: c.gain, but: c.but })),
  avgObjectsPerPanel: Math.round((totalObjects / (3 * SCENES.length)) * 10) / 10,
  autopilot: { seeds: '1..3', clicks: autopilotClicks, found: autopilotFound, simScore },
  perScene,
};
process.stdout.write(JSON.stringify(dossier, null, 2) + '\n');
