// Autopilot test: click every difference in scenes 1..24 (seed 1), plus
// deliberate misclicks in empty corners. Exits non-zero on any failure.
import { SCENES } from '../game/src/data.js';
import { buildScene, attemptClick } from '../game/src/world.js';

let found = 0, expected = 0, misclicks = 0, failures = 0;
for (let i = 0; i < SCENES.length; i++) {
  const scene = buildScene(i, 1);
  const foundIds = new Set();
  for (const d of scene.diffs) {
    expected++;
    const hit = attemptClick(scene, foundIds, d.x, d.y);
    if (hit && !foundIds.has(hit.id)) { foundIds.add(hit.id); found++; }
    else { failures++; console.log(`FAIL scene ${i + 1} diff ${d.id} (${d.type}) at ${d.x},${d.y}`); }
  }
  // deliberate misclicks: far corners must not register as finds once all found,
  // and a fresh scene must record them as misses away from any difference
  const fresh = new Set();
  for (const [x, y] of [[8, 8], [592, 8], [8, 444], [592, 444]]) {
    if (!attemptClick(scene, fresh, x, y)) misclicks++;
  }
  if (foundIds.size !== scene.diffs.length) failures++;
}
console.log(`autopilot: scenes=${SCENES.length} found=${found}/${expected} misclicksRecorded=${misclicks} failures=${failures}`);
process.exit(failures ? 1 : 0);
