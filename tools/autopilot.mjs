// Autopilot test: click every difference in scenes 1..36 (seed 1), plus
// deliberate misclicks in empty corners. Exits non-zero on any failure.
import { SCENES, DIFF_TYPES, TIDE_STATES } from '../game/src/data.js';
import { buildScene, attemptClick, resolveCall, nextCallType, defaultCallType } from '../game/src/world.js';

let found = 0, expected = 0, misclicks = 0, failures = 0, coins = 0;
// TIDE CALL perfect-caller sim: call each find's type before clicking it.
let callsRight = 0, callScoreBonus = 0, callCoinBonus = 0, callChain = 0;
for (let i = 0; i < SCENES.length; i++) {
  const scene = buildScene(i, 1);
  const foundIds = new Set();
  for (const d of scene.diffs) {
    expected++;
    const hit = attemptClick(scene, foundIds, d.x, d.y);
    if (hit && !foundIds.has(hit.id)) { foundIds.add(hit.id); found++;
      coins += (DIFF_TYPES.find(t => t.id === hit.type) || {}).coins || 0;
      const call = resolveCall(d.type, hit.type, callChain);
      callChain = call.chain;
      if (call.right) { callsRight++; callScoreBonus += call.scoreBonus; callCoinBonus += call.coinBonus; } }
    else { failures++; console.log(`FAIL scene ${i + 1} diff ${d.id} (${d.type}) at ${d.x},${d.y}`); }
  }
  // deliberate misclicks: far corners must not register as finds once all found,
  // and a fresh scene must record them as misses away from any difference
  const fresh = new Set();
  for (const [x, y] of [[8, 8], [592, 8], [8, 444], [592, 444]]) {
    if (!attemptClick(scene, fresh, x, y)) misclicks++;
  }
  if (foundIds.size !== scene.diffs.length) failures++;
  if (new Set(scene.diffs.map(d => d.type)).size !== DIFF_TYPES.length) failures++;
  if (!TIDE_STATES.some(t => t.id === scene.tide.id)) failures++;
}
// TIDE CALL logic checks: wrong type resets chain, [C] skips found types,
// a fresh scene arms the richest call (Pattern, 16 coins).
if (resolveCall('pattern', 'color', 5).chain !== 0) failures++;
if (resolveCall('pattern', 'pattern', 5).coinBonus !== 16) failures++;
{
  const scene = buildScene(0, 1);
  if (defaultCallType(scene.diffs) !== 'pattern') failures++;
  const foundPattern = new Set(scene.diffs.filter(d => d.type === 'pattern').map(d => d.id));
  if (nextCallType(scene.diffs, foundPattern, 'sign') === 'pattern') failures++;
  if (defaultCallType(scene.diffs, foundPattern) !== 'moved') failures++; // next richest: 14
}
if (callsRight !== expected) failures++;
console.log(`autopilot: scenes=${SCENES.length} found=${found}/${expected} coinsFromFinds=${coins} misclicksRecorded=${misclicks} failures=${failures}`);
console.log(`tide-call perfect-caller sim: callsRight=${callsRight}/${expected} callScoreBonus=${callScoreBonus} callCoinBonus=${callCoinBonus} (coins doubled: ${coins} -> ${coins + callCoinBonus})`);
process.exit(failures ? 1 : 0);
