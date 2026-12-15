// TWIN TIDE game flow: menu -> play -> draft -> play ... -> debrief.
// Shot modes (?shot=menu|play|draft|debrief&seed=1) freeze a representative state.
import { SCENES, LENSES, DRAFT_CARDS, DIFF_TYPES, DIFFS_PER_SCENE } from './data.js';
import { buildScene, attemptClick, starsFor, adviceFor } from './world.js';
import { rngFrom } from './random.js';
import { draw, PANEL_L, PANEL_R, START_BTN, NEXT_BTN, DRAFT_CARDS_RECT, LENS_BTNS } from './render.js';
import { sfx } from './audio.js';

const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 1) || 1;
const shot = params.get('shot');
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const freshMods = () => ({
  findBase: 100, clockRate: 1, hintCost: 0, streakMul: 1, magZoom: 2,
  misclickTime: 3, misclickScore: 25, shield: 0, noTimeBonus: false,
  keepStreak: false, timeBonus: 0, timeBonusRate: 2, hintSmall: false, oracle: false,
});

function newState() {
  const charges = {};
  for (const l of LENSES) charges[l.id] = l.charges;
  return {
    screen: 'menu', seed, sceneIndex: 0, scene: buildScene(0, seed),
    found: new Set(), score: 0, streak: 0, bestStreak: 0,
    timeLeft: 90, sceneTime: 90, charges, mods: freshMods(),
    blinkUntil: 0, magUntil: 0, frozenUntil: 0, hint: null, oracleRing: null,
    marks: [], mouse: null, toast: null, draftPair: [], build: [],
    history: [], byType: Object.fromEntries(DIFF_TYPES.map(t => [t.id, { seen: 0, found: 0 }])),
    clicks: 0, misclicks: 0, totalFound: 0, sceneMisclicks: 0, shieldLeft: 0,
    debrief: null, lastTick: performance.now(), oraclePaid: false,
  };
}
let st = newState();

function toast(msg, ms = 2200) { st.toast = { msg, until: performance.now() + ms }; }

function startScene(index) {
  st.sceneIndex = index;
  st.scene = buildScene(index, seed);
  st.found = new Set();
  st.streak = 0; st.sceneMisclicks = 0;
  st.sceneTime = Math.max(45, 90 + st.mods.timeBonus);
  st.timeLeft = st.sceneTime;
  st.blinkUntil = st.magUntil = st.frozenUntil = 0;
  st.hint = null; st.marks = [];
  st.shieldLeft = st.mods.shield;
  st.oracleRing = st.mods.oracle ? st.scene.diffs[0] : null;
  st.oraclePaid = false;
  for (const d of st.scene.diffs) st.byType[d.type].seen++;
  st.screen = 'play';
  toast(`Scene ${index + 1}: ${st.scene.def.name} — find ${DIFFS_PER_SCENE} differences`, 2600);
}

function endScene(cleared) {
  const timeLeft = Math.max(0, Math.ceil(st.timeLeft));
  if (cleared && !st.mods.noTimeBonus) st.score += timeLeft * st.mods.timeBonusRate;
  const stars = starsFor(st.found.size, DIFFS_PER_SCENE, st.sceneMisclicks, timeLeft);
  st.history.push({ scene: st.sceneIndex, found: st.found.size, cleared, stars, timeLeft });
  const finishedAll = st.sceneIndex >= SCENES.length - 1;
  st.debrief = { stars, finishedAll, advice: adviceFor(st.byType) };
  if (!cleared || finishedAll) {
    st.screen = 'debrief';
    if (cleared) sfx.win(); else sfx.lose();
  } else {
    // draft 1 of 2, deterministic per scene+seed
    const rng = rngFrom(seed * 31337 + st.sceneIndex * 101);
    st.draftPair = rng.shuffle(DRAFT_CARDS).slice(0, 2);
    st.screen = 'draft';
    sfx.draft();
  }
}

function applyCard(card) {
  const fx = card.fx, m = st.mods;
  for (const lens of LENSES) if (fx[lens.id]) st.charges[lens.id] += fx[lens.id];
  if (fx.clockRate) m.clockRate *= fx.clockRate;
  if (fx.hintCost) m.hintCost += fx.hintCost;
  if (fx.findBase) m.findBase = fx.findBase;
  if (fx.streakMul) m.streakMul *= fx.streakMul;
  if (fx.magZoom) m.magZoom = fx.magZoom;
  if (fx.misclickTime) m.misclickTime += fx.misclickTime;
  if (fx.misclickScore) m.misclickScore = fx.misclickScore;
  if (fx.shield) m.shield += fx.shield;
  if (fx.noTimeBonus) m.noTimeBonus = true;
  if (fx.keepStreak) m.keepStreak = true;
  if (fx.timeBonus) m.timeBonus += fx.timeBonus;
  if (fx.timeBonusRate) m.timeBonusRate = fx.timeBonusRate;
  if (fx.hintSmall) m.hintSmall = true;
  if (fx.oracle) m.oracle = true;
  st.build.push(card.name);
  sfx.draft();
  startScene(st.sceneIndex + 1);
}

function useLens(id) {
  if (st.screen !== 'play') return;
  const now = performance.now();
  if (st.charges[id] <= 0) { toast(`No ${id.toUpperCase()} charges left — draft more cards`); sfx.miss(); return; }
  if (id === 'blink') { st.charges.blink--; st.blinkUntil = now + 6000; toast('BLINK COMPARE — watch the right panel jump'); }
  else if (id === 'magnifier') { st.charges.magnifier--; st.magUntil = now + 8000; toast('MAGNIFIER on — move over a panel'); }
  else if (id === 'freeze') { st.charges.freeze--; st.frozenUntil = now + 8000; toast('FREEZE FRAME — clock stopped 8s'); }
  else if (id === 'hint') {
    const left = st.scene.diffs.filter(d => !st.found.has(d.id));
    if (!left.length) return;
    st.charges.hint--;
    if (st.mods.hintCost) st.score = Math.max(0, st.score - st.mods.hintCost);
    const d = left[Math.floor(Math.random() * left.length)];
    st.hint = { x: d.x, y: d.y, until: now + 2500 };
    toast(`HINT RING — a ${d.type} difference glows`);
  }
  sfx.lens();
}

function panelClick(panel, mx, my) {
  const x = mx - panel.x, y = my - panel.y;
  st.clicks++;
  const hit = attemptClick(st.scene, st.found, x, y);
  if (hit) {
    st.found.add(hit.id);
    st.totalFound++;
    st.byType[hit.type].found++;
    st.streak++; st.bestStreak = Math.max(st.bestStreak, st.streak);
    let gain = st.mods.findBase + Math.round((st.streak - 1) * 15 * st.mods.streakMul);
    if (st.oracleRing && hit.id === st.oracleRing.id && !st.oraclePaid) { gain = 0; st.oraclePaid = true; }
    st.score += gain;
    toast(`Found: ${hit.label}  +${gain}  (${st.found.size}/${DIFFS_PER_SCENE})`);
    sfx.find(st.streak);
    if (st.found.size >= DIFFS_PER_SCENE) endScene(true);
  } else {
    st.marks.push({ panel, x, y, at: performance.now() });
    if (st.shieldLeft > 0) {
      st.shieldLeft--;
      toast(`Calm Hands shield absorbed that misclick (${st.shieldLeft} left)`);
      sfx.click();
      return;
    }
    st.misclicks++; st.sceneMisclicks++;
    st.score = Math.max(0, st.score - st.mods.misclickScore);
    st.timeLeft = Math.max(0, st.timeLeft - st.mods.misclickTime);
    if (!st.mods.keepStreak) st.streak = 0;
    toast(`Misclick — nothing changed there. -${st.mods.misclickScore} score, -${st.mods.misclickTime}s`);
    sfx.miss();
    if (st.timeLeft <= 0) endScene(false);
  }
}

const inRect = (x, y, r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;

canvas.addEventListener('mousemove', (e) => {
  const r = canvas.getBoundingClientRect();
  st.mouse = { x: (e.clientX - r.left) * 1280 / r.width, y: (e.clientY - r.top) * 720 / r.height };
});
canvas.addEventListener('click', (e) => {
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) * 1280 / r.width;
  const y = (e.clientY - r.top) * 720 / r.height;
  sfx.click();
  if (st.screen === 'menu') { if (inRect(x, y, START_BTN)) startScene(0); }
  else if (st.screen === 'play') {
    const lens = LENS_BTNS.find(b => inRect(x, y, b));
    if (lens) useLens(lens.id);
    else if (inRect(x, y, PANEL_L)) panelClick(PANEL_L, x, y);
    else if (inRect(x, y, PANEL_R)) panelClick(PANEL_R, x, y);
  } else if (st.screen === 'draft') {
    const i = DRAFT_CARDS_RECT.findIndex(rc => inRect(x, y, rc));
    if (i >= 0) applyCard(st.draftPair[i]);
  } else if (st.screen === 'debrief') {
    if (inRect(x, y, NEXT_BTN)) {
      if (st.debrief.finishedAll) { st = newState(); startScene(0); }
      else startScene(st.sceneIndex + 1);
    }
  }
});
window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'm') { toast(sfx.toggleMute() ? 'Sound off' : 'Sound on'); return; }
  if (st.screen === 'menu' && k === 'enter') startScene(0);
  else if (st.screen === 'play') {
    const lens = LENSES.find(l => l.key.toLowerCase() === k);
    if (lens) useLens(lens.id);
  } else if (st.screen === 'draft' && (k === '1' || k === '2')) applyCard(st.draftPair[Number(k) - 1]);
  else if (st.screen === 'debrief' && k === 'enter') {
    if (st.debrief.finishedAll) { st = newState(); startScene(0); }
    else startScene(st.sceneIndex + 1);
  }
});

// ---- shot modes: representative frozen states for screenshots ----
function setupShot() {
  const now = performance.now();
  if (shot === 'menu') { st.screen = 'menu'; }
  else if (shot === 'play') {
    startScene(0);
    // three differences already found, streak alive, BLINK COMPARE mid-blink
    for (const d of st.scene.diffs.slice(0, 3)) {
      st.found.add(d.id); st.byType[d.type].found++; st.totalFound++;
    }
    st.clicks = 4; st.score = 345; st.streak = 3; st.bestStreak = 3;
    st.timeLeft = 64; st.charges.blink = 4;
    st.blinkUntil = now + 4200;
    st.forceAfter = true; // screenshot catches the AFTER phase, differences visible
    st.mouse = { x: PANEL_R.x + 300, y: PANEL_R.y + 220 };
    toast('BLINK COMPARE — watch the right panel jump', 60000);
  } else if (shot === 'draft') {
    startScene(0);
    st.score = 920; st.build = [];
    const rng = rngFrom(seed * 31337);
    st.draftPair = rng.shuffle(DRAFT_CARDS).slice(0, 2);
    st.screen = 'draft';
  } else if (shot === 'debrief') {
    // simulate four cleared scenes of history
    for (let i = 0; i < 4; i++) {
      const sc = buildScene(i, seed);
      for (const d of sc.diffs) {
        st.byType[d.type].seen++;
        if (!(i === 2 && d.type === 'pattern')) { st.byType[d.type].found++; st.totalFound++; }
      }
      st.history.push({ scene: i, found: i === 2 ? 6 : 7, cleared: i !== 2, stars: i === 2 ? 1 : 3, timeLeft: 18 + i * 7 });
    }
    st.score = 2140; st.clicks = 31; st.misclicks = 4; st.bestStreak = 9;
    st.build = ['Double Blink', 'Calm Hands'];
    st.sceneIndex = 3;
    st.debrief = { stars: 3, finishedAll: false, advice: adviceFor(st.byType) };
    st.screen = 'debrief';
  }
}
if (shot) setupShot();

function frame(now) {
  const dt = Math.min(0.1, (now - st.lastTick) / 1000);
  st.lastTick = now;
  if (st.screen === 'play' && !shot) {
    if (st.frozenUntil <= now) {
      st.timeLeft -= dt * st.mods.clockRate;
      if (st.timeLeft <= 0) { st.timeLeft = 0; endScene(false); }
    }
  }
  draw(ctx, st, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
