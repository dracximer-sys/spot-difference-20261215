// Tiny WebAudio synth: click, find, miss, draft, win. M toggles mute.
let ctx = null, muted = false;
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur = 0.12, type = 'sine', gain = 0.12, when = 0) {
  if (muted) return;
  const a = ac(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq;
  const t = a.currentTime + when;
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t); o.stop(t + dur + 0.02);
}
export const sfx = {
  click: () => tone(620, 0.06, 'triangle', 0.06),
  find: (streak = 1) => { tone(660 + streak * 40, 0.12, 'sine', 0.14); tone(990 + streak * 40, 0.16, 'sine', 0.12, 0.07); },
  miss: () => tone(160, 0.18, 'sawtooth', 0.07),
  lens: () => { tone(440, 0.1, 'triangle', 0.1); tone(880, 0.14, 'triangle', 0.1, 0.08); },
  draft: () => { tone(523, 0.12); tone(659, 0.12, 'sine', 0.12, 0.1); tone(784, 0.2, 'sine', 0.12, 0.2); },
  win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, 'triangle', 0.13, i * 0.12)),
  lose: () => [392, 330, 262].forEach((f, i) => tone(f, 0.25, 'triangle', 0.11, i * 0.16)),
  toggleMute: () => { muted = !muted; return muted; },
  isMuted: () => muted,
};
