// Deterministic dossier: runs the pure world logic for seeds 1..3 over all
// scenes and prints a JSON summary. Same code -> same bytes -> same sha256.
// Usage: node tools/dossier.mjs | sha256sum
import { SCENES, DIFF_TYPES, LENSES, RANKS, DRAFT_CARDS, DIFFS_PER_SCENE, TIDE_STATES, SHOP_ITEMS, COINS_PER_SCENE, CLEAR_COIN_BONUS, START_COINS, CALL_BONUS_SCORE } from '../game/src/data.js';
import { buildScene, attemptClick, resolveCall } from '../game/src/world.js';

const byType = {};
for (const t of DIFF_TYPES) byType[t.id] = 0;
let totalObjects = 0, autopilotFound = 0, autopilotClicks = 0, simScore = 0, simCoins = 0;
let simCallsRight = 0, simCallScore = 0, simCallCoins = 0, simCallChain = 0;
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
        simCoins += (DIFF_TYPES.find(t => t.id === hit.type) || {}).coins || 0;
        const call = resolveCall(d.type, hit.type, simCallChain); // perfect caller
        simCallChain = call.chain;
        if (call.right) { simCallsRight++; simCallScore += call.scoreBonus; simCallCoins += call.coinBonus; }
      }
    }
    if (seed === 1) perScene.push({
      scene: i + 1, name: scene.def.name, place: scene.def.place, tideState: scene.tide.id,
      objects: scene.objectsA.length, differences: scene.diffs.length,
      types: scene.diffs.map(d => d.type).sort(),
      labels: scene.diffs.map(d => d.label),
    });
  }
}

const dossier = {
  game: 'TWIN TIDE — spot what the tide changed',
  mechanic: 'BLINK COMPARE',
  secondMechanic: {
    name: 'TIDE CALL', key: 'C',
    rule: 'call the type of your next find before clicking it; right call +50 score and double coins, chain builds; wrong type resets chain, call stays armed',
    bonusScore: CALL_BONUS_SCORE,
    coinBonusByType: Object.fromEntries(DIFF_TYPES.map(t => [t.id, t.coins])),
    opensArmedWith: 'pattern (richest call, hardest read)',
    perfectCallerSim: { callsRight: simCallsRight, scoreBonus: simCallScore, coinBonus: simCallCoins },
  },
  scenes: SCENES.length,
  differencesPerScene: DIFFS_PER_SCENE,
  totalDifferences: SCENES.length * DIFFS_PER_SCENE,
  diffTypes: DIFF_TYPES.map(t => t.id),
  differencesByTypeSeed1: byType,
  lenses: LENSES.map(l => ({ id: l.id, name: l.name, key: l.key, charges: l.charges })),
  ranks: RANKS.map(r => ({ at: r.at, name: r.name })),
  draftCards: DRAFT_CARDS.map(c => ({ id: c.id, name: c.name, icon: c.icon, gain: c.gain, but: c.but })),
  tideStates: TIDE_STATES.map(t => ({ id: t.id, name: t.name, lensEffectivenessPct: t.fx, read: t.read })),
  scenesPerTideState: Object.fromEntries(TIDE_STATES.map(t => [t.id, SCENES.filter(x => x.tide === t.id).length])),
  shop: {
    startCoins: START_COINS, coinsPerSceneAllFound: COINS_PER_SCENE, clearCoinBonus: CLEAR_COIN_BONUS,
    coinValuesByType: Object.fromEntries(DIFF_TYPES.map(t => [t.id, t.coins])),
    items: SHOP_ITEMS.map(i => ({ id: i.id, name: i.name, price: i.price, kind: i.kind, desc: i.desc })),
  },
  collectionLog: { stampSlots: SCENES.length, rule: 'clear a scene to stamp it with 1-3 stars' },
  progression: 'coins -> lens shop charges + permanent upgrades; draft supply cards stack across scenes; collection log stamps',
  avgObjectsPerPanel: Math.round((totalObjects / (3 * SCENES.length)) * 10) / 10,
  autopilot: { seeds: '1..3', clicks: autopilotClicks, found: autopilotFound, simScore, simCoinsFromFinds: simCoins },
  perScene,
};
process.stdout.write(JSON.stringify(dossier, null, 2) + '\n');
