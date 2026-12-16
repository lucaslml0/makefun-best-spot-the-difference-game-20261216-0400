// Synthesised WebAudio: no audio files, everything is oscillators and filtered noise.
// The context is created on the first user gesture (browser policy); shots stay silent.
let ctx = null, master = null, ambientTimer = null, muted = false;
export function ensureAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain(); master.gain.value = muted ? 0 : 0.5; master.connect(ctx.destination);
}
export function toggleMute() { muted = !muted; if (master) master.gain.value = muted ? 0 : 0.5; return muted; }
function tone(freq, t0, dur, type = 'sine', vol = 0.25, slideTo) {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.05);
}
const now = () => ctx ? ctx.currentTime : 0;
export function sfxFind(combo = 1) { // chime arpeggio climbs with the combo
  if (!ctx) return; const t = now(), base = 523 * Math.pow(2, Math.min(combo - 1, 7) / 12);
  [1, 1.25, 1.5, 2].forEach((m, i) => tone(base * m, t + i * 0.07, 0.42, 'triangle', 0.22));
  tone(base * 3, t + 0.28, 0.5, 'sine', 0.1);
}
export function sfxWrong() { if (!ctx) return; const t = now(); tone(160, t, 0.28, 'sawtooth', 0.14, 90); tone(107, t, 0.3, 'square', 0.07, 70); }
export function sfxHint() { if (!ctx) return; const t = now(); [1568, 2093, 2637].forEach((f, i) => tone(f, t + i * 0.09, 0.5, 'sine', 0.1)); }
export function sfxTick() { if (!ctx) return; tone(1180, now(), 0.07, 'square', 0.06); }
export function sfxClick() { if (!ctx) return; tone(740, now(), 0.08, 'triangle', 0.12); }
export function sfxComplete() {
  if (!ctx) return; const t = now();
  [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, t + i * 0.14, 0.55, 'triangle', 0.22));
  tone(262, t, 1.1, 'sine', 0.14); tone(392, t + 0.28, 0.9, 'sine', 0.12);
}
export function sfxTimeUp() { if (!ctx) return; const t = now(); [392, 330, 262].forEach((f, i) => tone(f, t + i * 0.22, 0.5, 'triangle', 0.2)); }
// Soft train rhythm: paired low thumps, very quiet, under the hunt.
export function startAmbient() {
  // Never create the context here: staging a screenshot must not trip autoplay policy.
  // The first click/keypress calls ensureAudio(), after which the rhythm can start.
  if (!ctx || ambientTimer) return;
  const thump = () => {
    if (!ctx) return; const t = now();
    tone(64, t, 0.16, 'sine', 0.16, 44); tone(58, t + 0.19, 0.14, 'sine', 0.12, 42);
  };
  thump(); ambientTimer = setInterval(thump, 1150);
}
export function stopAmbient() { if (ambientTimer) { clearInterval(ambientTimer); ambientTimer = null; } }
