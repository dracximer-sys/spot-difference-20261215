// Canvas rendering: two living panels, dense HUD, menu / draft / debrief screens.
import { SCENES, DIFF_TYPES, LENSES, RANKS, DRAFT_CARDS, DIFFS_PER_SCENE } from './data.js';
import { PANEL_W, PANEL_H, rankFor } from './world.js';

export const W = 1280, H = 720;
export const PANEL_L = { x: 24, y: 104, w: PANEL_W, h: PANEL_H };
export const PANEL_R = { x: 656, y: 104, w: PANEL_W, h: PANEL_H };
export const START_BTN = { x: 48, y: 560, w: 300, h: 62 };
export const NEXT_BTN = { x: 490, y: 612, w: 300, h: 54 };
export const DRAFT_CARDS_RECT = [
  { x: 190, y: 196, w: 410, h: 330 }, { x: 680, y: 196, w: 410, h: 330 }];
export const LENS_BTNS = LENSES.map((l, i) => ({ id: l.id, x: 24 + i * 312, y: 568, w: 296, h: 74 }));

const INK = '#f4f1de', DIM = '#a8b8c8', BG = '#0d1b2a', PANEL = '#16283d',
  ACCENT = '#e4572e', GOLD = '#ffd60a', GREEN = '#06d6a0', RED = '#ef476f';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function text(ctx, s, x, y, size, color = INK, align = 'left', weight = 700) {
  ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.font = `${weight} ${size}px system-ui, "Segoe UI", sans-serif`;
  ctx.fillText(s, x, y);
}
function wrap(ctx, s, x, y, maxW, size, color = INK, lh = size * 1.35, weight = 600) {
  ctx.font = `${weight} ${size}px system-ui, sans-serif`;
  const words = s.split(' '); let line = '', yy = y;
  for (const w of words) {
    if (ctx.measureText(line + ' ' + w).width > maxW && line) {
      text(ctx, line, x, yy, size, color, 'left', weight); yy += lh; line = w;
    } else line = line ? line + ' ' + w : w;
  }
  if (line) text(ctx, line, x, yy, size, color, 'left', weight);
  return yy + lh;
}
export function footer(ctx, st) {
  ctx.fillStyle = '#081220'; ctx.fillRect(0, 684, W, 36);
  text(ctx, `${SCENES.length} SCENES  ·  ${SCENES.length * DIFFS_PER_SCENE} DIFFERENCES  ·  ${DIFF_TYPES.length} DIFF TYPES  ·  ${LENSES.length} LENSES  ·  ${DRAFT_CARDS.length} DRAFT CARDS  ·  ${RANKS.length} RANKS  ·  BLINK COMPARE [B]  ·  MUTE [M]`,
    W / 2, 702, 15, GOLD, 'center', 800);
}

// ---------- scene painting ----------
function patternOverlay(ctx, o, x, y, w, h) {
  if (!o.pattern) return;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 3;
  if (o.pattern === 1) for (let i = -h; i < w; i += 11) {
    ctx.beginPath(); ctx.moveTo(x + i, y + h); ctx.lineTo(x + i + h, y); ctx.stroke();
  } else for (let i = 6; i < w; i += 14) for (let j = 6; j < h; j += 14) {
    ctx.beginPath(); ctx.arc(x + i, y + j, 3, 0, 7); ctx.fill();
  }
  ctx.restore();
}
function drawObject(ctx, o) {
  const s = o.s; ctx.save(); ctx.translate(o.x, o.y); ctx.scale(o.flip * s, s);
  ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(13,27,42,.55)';
  const C = o.color, C2 = o.color2;
  const box = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); ctx.strokeRect(x, y, w, h); };
  const circ = (x, y, r, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke(); };
  const tri = (x1, y1, x2, y2, x3, y3, c) => {
    ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y3); ctx.closePath(); ctx.fill(); ctx.stroke();
  };
  switch (o.kind) {
    case 'sun': circ(0, 0, 24, '#ffd60a'); ctx.strokeStyle = '#ffb703'; ctx.lineWidth = 4;
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4;
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * 30, Math.sin(a) * 30);
        ctx.lineTo(Math.cos(a) * 40, Math.sin(a) * 40); ctx.stroke(); } break;
    case 'cloud': ctx.fillStyle = 'rgba(255,255,255,.92)';
      [[-26, 4, 18], [0, -6, 24], [27, 4, 19], [0, 8, 22]].forEach(([x, y, r]) => {
        ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }); break;
    case 'bird': ctx.strokeStyle = '#17324f'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(-10, 0, 11, Math.PI * 1.15, Math.PI * 1.95); ctx.stroke();
      ctx.beginPath(); ctx.arc(10, 0, 11, Math.PI * 1.05, Math.PI * 1.85); ctx.stroke(); break;
    case 'house': box(-30, -6, 60, 44, '#fdf0d5'); tri(-38, -6, 38, -6, 0, -40, C);
      patternOverlay(ctx, o, -34, -38, 68, 32);
      box(-8, 12, 16, 26, C2); box(-24, 4, 13, 13, '#90e0ef'); box(12, 4, 13, 13, '#90e0ef'); break;
    case 'stall': box(-34, 2, 68, 36, '#c9a227'); box(-38, -26, 76, 12, C);
      patternOverlay(ctx, o, -38, -26, 76, 12);
      ctx.strokeStyle = '#6f4e37'; ctx.lineWidth = 4;
      [-32, 32].forEach(x => { ctx.beginPath(); ctx.moveTo(x, -14); ctx.lineTo(x, 38); ctx.stroke(); });
      [-22, -7, 8, 23].forEach((x, i) => circ(x, -4, 7, [C, C2, '#06d6a0', '#ffd60a'][i % 4])); break;
    case 'tower': box(-17, -58, 34, 96, '#e9e4d8'); tri(-24, -58, 24, -58, 0, -92, C);
      patternOverlay(ctx, o, -20, -88, 40, 30);
      [-38, -14, 10].forEach(y => box(-7, y, 14, 16, '#17324f')); box(-9, 16, 18, 22, C2); break;
    case 'boat': tri(-42, 8, 42, 8, 28, 30, C); tri(-42, 8, -28, 30, 28, 30, C);
      patternOverlay(ctx, o, -40, 8, 80, 22);
      ctx.strokeStyle = '#6f4e37'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(0, -52); ctx.stroke();
      tri(3, -50, 3, 4, 34, 4, '#fff8e7'); tri(-3, -42, -3, 4, -26, 4, C2);
      ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(-46, 34, 92, 4); break;
    case 'palm': ctx.strokeStyle = '#7f5539'; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(0, 42); ctx.quadraticCurveTo(8, 0, 2, -34); ctx.stroke();
      ctx.strokeStyle = '#2d6a4f'; ctx.lineWidth = 5;
      for (let i = 0; i < 6; i++) { const a = Math.PI * (0.08 + i * 0.17);
        ctx.beginPath(); ctx.moveTo(2, -34);
        ctx.quadraticCurveTo(2 + Math.cos(a) * 30, -34 - Math.sin(a) * 26,
          2 + Math.cos(a) * 46, -34 - Math.sin(a) * 8); ctx.stroke(); }
      circ(-4, -30, 6, '#9c6644'); circ(8, -28, 6, '#9c6644'); break;
    case 'tree': box(-5, 8, 10, 34, '#7f5539');
      circ(0, -18, 27, C); circ(-20, 0, 19, C); circ(20, 0, 19, C);
      [[-12, -24], [10, -34], [16, -6], [-18, -2]].forEach(([x, y]) => circ(x, y, 4.5, C2)); break;
    case 'lamp': ctx.strokeStyle = '#343a40'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(0, 42); ctx.lineTo(0, -34); ctx.stroke();
      circ(0, -42, 11, '#ffe66d'); circ(0, -42, 17, 'rgba(255,230,109,.25)'); break;
    case 'lantern': ctx.strokeStyle = '#343a40'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, -16); ctx.stroke();
      ctx.fillStyle = C; ctx.beginPath(); ctx.ellipse(0, 2, 16, 20, 0, 0, 7); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(0,0,0,.35)';
      [-8, 0, 8].forEach(x => { ctx.beginPath(); ctx.ellipse(x / 2, 2, Math.abs(16 - Math.abs(x)), 20, 0, 0, 7); ctx.stroke(); });
      box(-7, -20, 14, 5, GOLD); box(-7, 20, 14, 5, GOLD); break;
    case 'flag': ctx.strokeStyle = '#6f4e37'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, 42); ctx.lineTo(0, -44); ctx.stroke();
      ctx.fillStyle = C; ctx.beginPath(); ctx.moveTo(0, -44);
      ctx.quadraticCurveTo(20, -38, 38, -44); ctx.lineTo(38, -22);
      ctx.quadraticCurveTo(20, -16, 0, -22); ctx.closePath(); ctx.fill(); ctx.stroke();
      patternOverlay(ctx, o, 0, -44, 38, 24); break;
    case 'umbrella': ctx.strokeStyle = '#6f4e37'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, 38); ctx.lineTo(0, -8); ctx.stroke();
      ctx.fillStyle = C; ctx.beginPath(); ctx.arc(0, -6, 40, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      patternOverlay(ctx, o, -40, -46, 80, 40); circ(0, -48, 4, C2); break;
    case 'cart': box(-34, -16, 68, 30, C); patternOverlay(ctx, o, -34, -16, 68, 30);
      [-18, 0, 18].forEach((x, i) => circ(x, -22, 9, [C2, '#06d6a0', '#ffd60a'][i]));
      circ(-22, 22, 11, '#343a40'); circ(22, 22, 11, '#343a40');
      circ(-22, 22, 4, '#e9ecef'); circ(22, 22, 4, '#e9ecef'); break;
    case 'person': circ(0, -34, 11, '#f1c27d');
      ctx.fillStyle = C; rr(ctx, -12, -22, 24, 34, 8); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = C2; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(-6, 12); ctx.lineTo(-9, 40); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(6, 12); ctx.lineTo(10, 40); ctx.stroke();
      ctx.strokeStyle = '#f1c27d'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(-12, -14); ctx.lineTo(-22, 6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(12, -14); ctx.lineTo(22, 6); ctx.stroke();
      ctx.fillStyle = C2; ctx.beginPath(); ctx.arc(0, -38, 12, Math.PI, 0); ctx.fill(); break;
    case 'crate': box(-20, -20, 40, 40, '#c9a227'); box(-20, -20, 40, 40, 'rgba(0,0,0,0)');
      ctx.strokeStyle = '#7f5539'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-20, -20); ctx.lineTo(20, 20);
      ctx.moveTo(20, -20); ctx.lineTo(-20, 20); ctx.stroke();
      circ(0, -26, 8, C); circ(-13, -24, 7, C2); circ(13, -24, 7, C); break;
    case 'fence': ctx.fillStyle = C;
      [-30, -15, 0, 15, 30].forEach(x => { ctx.fillRect(x - 4, -24, 8, 48);
        tri(x - 4, -24, x + 4, -24, x, -34, C); });
      ctx.fillRect(-36, -12, 72, 6); ctx.fillRect(-36, 8, 72, 6); break;
    case 'rock': ctx.fillStyle = '#8d99ae'; ctx.beginPath();
      ctx.moveTo(-26, 16); ctx.lineTo(-14, -14); ctx.lineTo(8, -22);
      ctx.lineTo(26, 4); ctx.lineTo(20, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath();
      ctx.moveTo(-14, -14); ctx.lineTo(8, -22); ctx.lineTo(12, -4); ctx.lineTo(-6, 0);
      ctx.closePath(); ctx.fill(); break;
    case 'flower': ctx.strokeStyle = '#2d6a4f'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(0, -6); ctx.stroke();
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3;
        circ(Math.cos(a) * 10, -14 + Math.sin(a) * 10, 7, C); }
      circ(0, -14, 6, GOLD); break;
    case 'sign': ctx.strokeStyle = '#6f4e37'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(-34, 44); ctx.lineTo(-34, -6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(34, 44); ctx.lineTo(34, -6); ctx.stroke();
      ctx.fillStyle = C; rr(ctx, -78, -34, 156, 40, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff8e7'; rr(ctx, -72, -28, 144, 28, 6); ctx.fill();
      ctx.scale(o.flip, 1); // un-flip so text always reads correctly
      text(ctx, o.text || '', 0, -13, o.text && o.text.length > 12 ? 15 : 19, '#17324f', 'center', 900);
      break;
    default: circ(0, 0, 18, C);
  }
  ctx.restore();
}

function drawBackdrop(ctx, def, seedKey) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, def.skyTop); g.addColorStop(0.66, def.skyBottom);
  g.addColorStop(0.67, def.ground); g.addColorStop(1, def.ground);
  ctx.fillStyle = g; ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  // distant hills
  ctx.fillStyle = 'rgba(23,50,79,.28)';
  ctx.beginPath(); ctx.moveTo(0, 300);
  for (let x = 0; x <= PANEL_W; x += 60)
    ctx.lineTo(x, 252 - 44 * Math.abs(Math.sin((x + seedKey * 37) / 130)));
  ctx.lineTo(PANEL_W, 300); ctx.closePath(); ctx.fill();
  // ground texture by type (identical in both panels)
  ctx.lineWidth = 3;
  if (def.groundType === 'water') {
    ctx.strokeStyle = 'rgba(255,255,255,.4)';
    for (let r = 0; r < 5; r++) for (let i = 0; i < 7; i++) {
      const x = 26 + i * 84 + (r % 2) * 36, y = 322 + r * 27;
      ctx.beginPath(); ctx.arc(x, y, 16, Math.PI * 1.08, Math.PI * 1.62); ctx.stroke();
      ctx.beginPath(); ctx.arc(x + 28, y, 16, Math.PI * 1.08, Math.PI * 1.62); ctx.stroke();
    }
  } else if (def.groundType === 'terrace') {
    ctx.strokeStyle = 'rgba(255,255,255,.35)';
    for (let r = 0; r < 5; r++) { ctx.beginPath();
      ctx.moveTo(0, 316 + r * 28);
      ctx.bezierCurveTo(180, 296 + r * 28, 420, 336 + r * 28, PANEL_W, 312 + r * 28); ctx.stroke(); }
  } else if (def.groundType === 'street') {
    ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.setLineDash([26, 20]);
    ctx.beginPath(); ctx.moveTo(0, 392); ctx.lineTo(PANEL_W, 392); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(0,0,0,.14)'; ctx.fillRect(0, 366, PANEL_W, 52);
  } else {
    ctx.strokeStyle = 'rgba(255,255,255,.28)';
    for (let i = 0; i < 46; i++) {
      const x = (i * 137 + seedKey * 53) % PANEL_W, y = 318 + ((i * 71) % 122);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 4, y - 11); ctx.stroke();
    }
  }
}

function drawPanelContent(ctx, scene, objects) {
  drawBackdrop(ctx, scene.def, scene.sceneIndex + 1);
  for (const o of objects) if (o.kind !== 'sign') drawObject(ctx, o);
  for (const o of objects) if (o.kind === 'sign') drawObject(ctx, o); // sign always readable
}

function ring(ctx, x, y, r, color, lw = 4) {
  ctx.strokeStyle = color; ctx.lineWidth = lw;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(x, y, r + 3.5, 0, 7); ctx.stroke();
}

function drawPanel(ctx, st, panel, objects, label, t) {
  ctx.save();
  rr(ctx, panel.x, panel.y, panel.w, panel.h, 16); ctx.clip();
  ctx.translate(panel.x, panel.y);
  drawPanelContent(ctx, st.scene, objects);
  // found rings
  for (const d of st.scene.diffs) if (st.found.has(d.id)) {
    ring(ctx, d.x, d.y, Math.min(d.r, 40), GREEN, 4.5);
    text(ctx, '✓', d.x + Math.min(d.r, 40) * 0.72, d.y - Math.min(d.r, 40) * 0.72, 20, GREEN, 'center', 900);
  }
  if (st.hint && t < st.hint.until) {
    const p = 1 + 0.16 * Math.sin(t / 110);
    ring(ctx, st.hint.x, st.hint.y, (st.mods.hintSmall ? 30 : 52) * p, GOLD, 5);
  }
  if (st.oracleRing && !st.found.has(st.oracleRing.id))
    ring(ctx, st.oracleRing.x, st.oracleRing.y, 48, '#c77dff', 4);
  for (const m of st.marks) if (t - m.at < 700 && m.panel === panel) {
    ctx.strokeStyle = RED; ctx.lineWidth = 5;
    const r = 13;
    ctx.beginPath();
    ctx.moveTo(m.x - r, m.y - r); ctx.lineTo(m.x + r, m.y + r);
    ctx.moveTo(m.x + r, m.y - r); ctx.lineTo(m.x - r, m.y + r); ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(244,241,222,.5)'; ctx.lineWidth = 2.5;
  rr(ctx, panel.x, panel.y, panel.w, panel.h, 16); ctx.stroke();
  // label chip
  ctx.fillStyle = 'rgba(8,18,32,.88)'; rr(ctx, panel.x + 14, panel.y + 12, 196, 34, 17); ctx.fill();
  text(ctx, label, panel.x + 112, panel.y + 30, 16, GOLD, 'center', 900);
}

// ---------- screens ----------
function drawPlay(ctx, st, t) {
  const def = st.scene.def;
  // HUD top bar
  ctx.fillStyle = PANEL; rr(ctx, 24, 14, 1232, 78, 16); ctx.fill();
  text(ctx, `SCENE ${st.sceneIndex + 1}/${SCENES.length}`, 44, 38, 15, DIM, 'left', 800);
  text(ctx, `${def.name} · ${def.place}`, 44, 68, 23, INK, 'left', 900);
  const hud = [
    ['FOUND', `${st.found.size}/${DIFFS_PER_SCENE}`, GREEN],
    ['TIME', `${Math.max(0, Math.ceil(st.timeLeft))}s`, st.timeLeft < 15 ? RED : INK],
    ['SCORE', `${st.score}`, GOLD],
    ['STREAK', `x${st.streak}`, ACCENT],
    ['RANK', rankFor(st.score).rank.name, INK],
  ];
  hud.forEach(([k, v, c], i) => {
    const x = 560 + i * 138;
    text(ctx, k, x, 36, 13, DIM, 'center', 800);
    text(ctx, v, x, 66, i === 4 ? 16 : 27, c, 'center', 900);
  });
  // found dots
  for (let i = 0; i < DIFFS_PER_SCENE; i++) {
    ctx.fillStyle = i < st.found.size ? GREEN : 'rgba(255,255,255,.18)';
    ctx.beginPath(); ctx.arc(560 + i * 22 - 66, 84, 7, 0, 7); ctx.fill();
  }
  // timer bar
  ctx.fillStyle = 'rgba(255,255,255,.14)'; rr(ctx, 24, 96, 1232, 6, 3); ctx.fill();
  ctx.fillStyle = st.frozenUntil > t ? '#4cc9f0' : (st.timeLeft < 15 ? RED : GREEN);
  rr(ctx, 24, 96, 1232 * Math.max(0, Math.min(1, st.timeLeft / st.sceneTime)), 6, 3); ctx.fill();

  const blinking = st.blinkUntil > t;
  const blinkShowsBefore = blinking && !st.forceAfter && Math.floor(t / 420) % 2 === 0;
  drawPanel(ctx, st, PANEL_L, st.scene.objectsA, 'BEFORE THE TIDE', t);
  drawPanel(ctx, st, PANEL_R, blinkShowsBefore ? st.scene.objectsA : st.scene.objectsB,
    blinking ? (blinkShowsBefore ? 'BLINK: BEFORE' : 'BLINK: AFTER') : 'AFTER THE TIDE', t);
  if (blinking) {
    ctx.fillStyle = ACCENT; rr(ctx, 446, 118, 388, 44, 22); ctx.fill();
    text(ctx, `⚡ BLINK COMPARE ACTIVE — ${(Math.max(0, st.blinkUntil - t) / 1000).toFixed(1)}s`,
      640, 141, 19, '#fff', 'center', 900);
  }
  if (st.frozenUntil > t) {
    ctx.fillStyle = 'rgba(76,201,240,.16)'; ctx.fillRect(PANEL_L.x, PANEL_L.y, 1232, PANEL_H);
    text(ctx, '❄ FREEZE FRAME — clock stopped', 640, 540, 18, '#4cc9f0', 'center', 900);
  }
  // magnifier
  if (st.magUntil > t && st.mouse) {
    const { x, y } = st.mouse;
    const panel = x < 640 ? PANEL_L : PANEL_R;
    const objects = panel === PANEL_L ? st.scene.objectsA
      : (blinkShowsBefore ? st.scene.objectsA : st.scene.objectsB);
    const zoom = st.mods.magZoom || 2;
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, 92, 0, 7); ctx.clip();
    ctx.translate(x, y); ctx.scale(zoom, zoom); ctx.translate(-x, -y);
    ctx.translate(panel.x, panel.y);
    drawPanelContent(ctx, st.scene, objects);
    ctx.restore();
    ring(ctx, x, y, 92, GOLD, 5);
    text(ctx, `${zoom}x`, x + 66, y - 66, 17, GOLD, 'center', 900);
  }
  // lens buttons
  LENSES.forEach((lens, i) => {
    const b = LENS_BTNS[i];
    const active = (lens.id === 'blink' && blinking) ||
      (lens.id === 'magnifier' && st.magUntil > t) ||
      (lens.id === 'freeze' && st.frozenUntil > t) ||
      (lens.id === 'hint' && st.hint && t < st.hint.until);
    ctx.fillStyle = active ? ACCENT : PANEL; rr(ctx, b.x, b.y, b.w, b.h, 14); ctx.fill();
    ctx.strokeStyle = active ? GOLD : 'rgba(244,241,222,.3)'; ctx.lineWidth = 2;
    rr(ctx, b.x, b.y, b.w, b.h, 14); ctx.stroke();
    text(ctx, `[${lens.key}] ${lens.name}`, b.x + 16, b.y + 24, 18, '#fff', 'left', 900);
    text(ctx, `charges: ${'●'.repeat(Math.min(8, st.charges[lens.id]))}${'○'.repeat(Math.max(0, Math.min(8, 5 - st.charges[lens.id])))} ${st.charges[lens.id]}`,
      b.x + 16, b.y + 52, 15, active ? '#fff' : GOLD, 'left', 800);
  });
  if (st.toast && t < st.toast.until)
    text(ctx, st.toast.msg, 640, 660, 19, GOLD, 'center', 900);
  else
    text(ctx, 'Click a difference in either panel. Misclick: -25 score, -3s, streak breaks.',
      640, 660, 16, DIM, 'center', 700);
  footer(ctx, st);
}

function drawMenu(ctx, st, t) {
  text(ctx, 'TWIN TIDE', 48, 74, 72, INK, 'left', 900);
  text(ctx, 'spot what the tide changed', 50, 122, 27, GOLD, 'left', 800);
  ctx.fillStyle = ACCENT; rr(ctx, 48, 146, 560, 58, 14); ctx.fill();
  text(ctx, '⚡ BLINK COMPARE [B] — right panel blinks BEFORE/AFTER,', 68, 166, 17, '#fff', 'left', 900);
  text(ctx, 'so every changed pixel jumps out at your eyes.', 68, 190, 17, '#fff', 'left', 700);
  const lines = [
    'Two panels. One Nusantara scene, before and after the tide.',
    'Exactly 7 differences hide in every scene — one of each type:',
    'color swap · missing · added · moved · count · sign text · pattern.',
    'Click a difference in either panel before the clock runs out.',
    'Misclicks cost score, time and your streak. Clear a scene,',
    'then draft 1 of 2 tide cards — every gain carries a BUT.',
  ];
  lines.forEach((l, i) => text(ctx, l, 50, 238 + i * 29, 19, INK, 'left', 600));
  // lens strip
  LENSES.forEach((lens, i) => {
    const x = 48 + i * 146;
    ctx.fillStyle = PANEL; rr(ctx, x, 428, 136, 104, 12); ctx.fill();
    text(ctx, `[${lens.key}]`, x + 68, 452, 17, GOLD, 'center', 900);
    wrap(ctx, lens.name, x + 12, 480, 114, 15, INK, 19, 900);
    text(ctx, `x${lens.charges} charges`, x + 68, 516, 13, DIM, 'center', 700);
  });
  ctx.fillStyle = GREEN; rr(ctx, START_BTN.x, START_BTN.y, START_BTN.w, START_BTN.h, 16); ctx.fill();
  text(ctx, '▶  START SPOTTING', START_BTN.x + START_BTN.w / 2, START_BTN.y + 32, 24, '#06281d', 'center', 900);
  text(ctx, 'Enter / click · 90s per scene', 372, 592, 16, DIM, 'left', 700);
  // live preview: scene 1, both panels, two rings shown
  const pv = { x: 660, y: 40, w: 596, h: 452 };
  const scale = pv.w / (PANEL_W * 2 + 24);
  ctx.save(); ctx.translate(pv.x, pv.y); ctx.scale(scale, scale);
  const fake = { ...st, found: new Set([0, 1]), hint: null, marks: [], oracleRing: null };
  drawPanel(ctx, fake, { x: 0, y: 0, w: PANEL_W, h: PANEL_H }, st.scene.objectsA, 'BEFORE', t);
  drawPanel(ctx, fake, { x: PANEL_W + 24, y: 0, w: PANEL_W, h: PANEL_H }, st.scene.objectsB, 'AFTER', t);
  ctx.restore();
  text(ctx, `Scene 1 preview — ${st.scene.def.name}, ${st.scene.def.place}. 2 of 7 already ringed.`,
    958, 522, 16, DIM, 'center', 700);
  // rank ladder
  RANKS.forEach((r, i) => {
    const x = 660 + i * 86;
    ctx.fillStyle = i === 0 ? ACCENT : PANEL; rr(ctx, x, 552, 80, 70, 10); ctx.fill();
    wrap(ctx, r.name, x + 7, 568, 68, 11.5, INK, 13, 800);
    text(ctx, `${r.at}+`, x + 40, 612, 12, GOLD, 'center', 800);
  });
  footer(ctx, st);
}

function drawDraft(ctx, st, t) {
  text(ctx, `SCENE ${st.sceneIndex + 1} CLEARED — DRAFT A TIDE CARD`, 640, 62, 34, INK, 'center', 900);
  text(ctx, 'Pick 1 of 2. Every gain carries a BUT. The tide always collects.',
    640, 102, 19, GOLD, 'center', 700);
  text(ctx, `Score ${st.score} · Rank ${rankFor(st.score).rank.name} · Next: Scene ${st.sceneIndex + 2} — ${SCENES[(st.sceneIndex + 1) % SCENES.length].name}`,
    640, 136, 17, DIM, 'center', 700);
  st.draftPair.forEach((card, i) => {
    const r = DRAFT_CARDS_RECT[i];
    const hover = st.mouse && st.mouse.x > r.x && st.mouse.x < r.x + r.w &&
      st.mouse.y > r.y && st.mouse.y < r.y + r.h;
    ctx.fillStyle = hover ? '#1d3a57' : PANEL; rr(ctx, r.x, r.y, r.w, r.h, 20); ctx.fill();
    ctx.strokeStyle = hover ? GOLD : 'rgba(244,241,222,.35)'; ctx.lineWidth = hover ? 4 : 2;
    rr(ctx, r.x, r.y, r.w, r.h, 20); ctx.stroke();
    text(ctx, `CARD ${i + 1}  [${i + 1}]`, r.x + r.w / 2, r.y + 36, 15, DIM, 'center', 800);
    text(ctx, card.name, r.x + r.w / 2, r.y + 78, 32, INK, 'center', 900);
    ctx.fillStyle = 'rgba(6,214,160,.16)'; rr(ctx, r.x + 28, r.y + 112, r.w - 56, 84, 12); ctx.fill();
    wrap(ctx, '▲ ' + card.gain, r.x + 46, r.y + 142, r.w - 92, 20, GREEN, 26, 800);
    ctx.fillStyle = 'rgba(239,71,111,.16)'; rr(ctx, r.x + 28, r.y + 212, r.w - 56, 84, 12); ctx.fill();
    wrap(ctx, card.but, r.x + 46, r.y + 242, r.w - 92, 20, RED, 26, 800);
  });
  text(ctx, st.build.length ? `Your build: ${st.build.join(' · ')}` : 'Your build: no cards yet — this is your first tide bargain.',
    640, 566, 17, DIM, 'center', 700);
  text(ctx, `Charges — Blink ${st.charges.blink} · Magnifier ${st.charges.magnifier} · Hint ${st.charges.hint} · Freeze ${st.charges.freeze}`,
    640, 598, 17, GOLD, 'center', 800);
  footer(ctx, st);
}

function drawDebrief(ctx, st, t) {
  const d = st.debrief;
  text(ctx, d.finishedAll ? 'ALL 24 SCENES READ — FINAL DEBRIEF' : 'TIDE DEBRIEF', 640, 52, 36, INK, 'center', 900);
  const stars = '★★★'.slice(0, d.stars) + '☆☆☆'.slice(0, 3 - d.stars);
  text(ctx, stars, 640, 102, 52, GOLD, 'center', 900);
  const { rank, next } = rankFor(st.score);
  text(ctx, `Score ${st.score} · Rank: ${rank.name}${next ? ` (next ${next.name} at ${next.at})` : ' — top rank'}`,
    640, 146, 20, INK, 'center', 800);
  // left: breakdown by type
  ctx.fillStyle = PANEL; rr(ctx, 48, 176, 560, 330, 16); ctx.fill();
  text(ctx, 'BREAKDOWN BY DIFFERENCE TYPE', 76, 204, 16, DIM, 'left', 900);
  DIFF_TYPES.forEach((type, i) => {
    const s = st.byType[type.id] || { seen: 0, found: 0 };
    const y = 240 + i * 37;
    text(ctx, type.name, 76, y, 17, INK, 'left', 700);
    ctx.fillStyle = 'rgba(255,255,255,.14)'; rr(ctx, 268, y - 9, 220, 18, 9); ctx.fill();
    if (s.seen) { ctx.fillStyle = s.found === s.seen ? GREEN : GOLD;
      rr(ctx, 268, y - 9, 220 * s.found / s.seen, 18, 9); ctx.fill(); }
    text(ctx, `${s.found}/${s.seen}`, 540, y, 16, GOLD, 'right', 900);
  });
  // right: stats + advice + history
  ctx.fillStyle = PANEL; rr(ctx, 640, 176, 592, 330, 16); ctx.fill();
  const acc = st.clicks ? Math.round(100 * st.totalFound / st.clicks) : 100;
  const rows = [
    ['Scenes cleared', `${st.history.filter(h => h.cleared).length}/${st.history.length}`],
    ['Differences found', `${st.totalFound}/${st.history.length * DIFFS_PER_SCENE}`],
    ['Accuracy', `${acc}%  (${st.misclicks} misclicks)`],
    ['Best streak', `x${st.bestStreak}`],
    ['Cards drafted', st.build.length ? st.build.join(', ') : 'none'],
  ];
  rows.forEach(([k, v], i) => {
    text(ctx, k, 668, 212 + i * 34, 17, DIM, 'left', 700);
    text(ctx, v, 1204, 212 + i * 34, 17, INK, 'right', 900);
  });
  text(ctx, 'ADVICE FROM THE TIDE', 668, 392, 15, GOLD, 'left', 900);
  wrap(ctx, d.advice, 668, 420, 536, 17, INK, 23, 600);
  // history strip
  text(ctx, 'HISTORY', 48, 532, 15, DIM, 'left', 900);
  st.history.slice(-12).forEach((h, i) => {
    const x = 48 + i * 100;
    ctx.fillStyle = h.cleared ? 'rgba(6,214,160,.2)' : 'rgba(239,71,111,.2)';
    rr(ctx, x, 548, 92, 46, 10); ctx.fill();
    text(ctx, `S${h.scene + 1} ${h.found}/7`, x + 46, 565, 15, INK, 'center', 900);
    text(ctx, `${'★'.repeat(h.stars)}${h.timeLeft}s`, x + 46, 585, 13, GOLD, 'center', 800);
  });
  ctx.fillStyle = GREEN; rr(ctx, NEXT_BTN.x, NEXT_BTN.y, NEXT_BTN.w, NEXT_BTN.h, 14); ctx.fill();
  text(ctx, d.finishedAll ? '▶  PLAY AGAIN [Enter]' : '▶  NEXT SCENE [Enter]',
    NEXT_BTN.x + NEXT_BTN.w / 2, NEXT_BTN.y + 28, 20, '#06281d', 'center', 900);
  footer(ctx, st);
}

export function draw(ctx, st, t) {
  ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);
  if (st.screen === 'menu') drawMenu(ctx, st, t);
  else if (st.screen === 'play') drawPlay(ctx, st, t);
  else if (st.screen === 'draft') drawDraft(ctx, st, t);
  else if (st.screen === 'debrief') drawDebrief(ctx, st, t);
}
