// Renderer: backdrop, the two framed panels with markers, and the title / pause /
// complete / time-up screens. Scene painters draw in scene space; this file places them.
import { W, H, SW, SH, PANELS, PANEL_Y, PANEL_H, sceneOrigin, PAL, CARRIAGES } from './config.js';
import { box, circ, line, text, grad, glow, star, rivets, rr } from './draw.js';
import { paintSleeper } from './scenes-sleeper.js';
import { paintDining } from './scenes-dining.js';
import { paintObservation } from './scenes-observation.js';
import { drawTopBar, drawMiddle, drawFoundLog, drawButton, buttonsFor, drawStars } from './hud.js';
import { fmtTime } from './hunt.js';
import { rng } from './rng.js';

export const PAINTERS = { sleeper: paintSleeper, dining: paintDining, observation: paintObservation };

export function drawAll(c, state) {
  backdrop(c);
  if (state.screen === 'title') { drawTitle(c, state); return; }
  drawTopBar(c, state);
  const shake = state.nowT < state.shakeUntil ? Math.sin(state.nowT * 90) * 4 : 0;
  c.save(); c.translate(shake, 0);
  drawPanel(c, state, 0); drawPanel(c, state, 1);
  c.restore();
  drawMiddle(c, state);
  drawFoundLog(c, state);
  if (state.screen === 'pause') overlay(c, state, 'PAUSED', 'The train waits. So does the twin.');
  if (state.screen === 'complete') drawComplete(c, state);
  if (state.screen === 'timeup') drawTimeUp(c, state);
}
function backdrop(c) {
  c.fillStyle = grad(c, 0, 0, W, H, [[0, '#131e36'], [0.6, '#0d1526'], [1, '#090f1c']]); c.fillRect(0, 0, W, H);
  const r = rng(1234);
  for (let i = 0; i < 90; i++) circ(c, r() * W, r() * H, r() * 1.4 + 0.4, `rgba(255,246,214,${0.12 + r() * 0.3})`);
}
function drawPanel(c, state, i) {
  const p = PANELS[i], o = sceneOrigin(i);
  box(c, p.x - 4, PANEL_Y - 2, SW + 24, PANEL_H + 4, 'rgba(0,0,0,0.45)', null, 0, 16); // drop shadow
  box(c, p.x, PANEL_Y, SW + 16, PANEL_H, '#1a2438', PAL.brass, 3, 14);
  // brass nameplate
  box(c, p.x + 150, PANEL_Y + 4, 260, 26, grad(c, p.x, PANEL_Y, 260, 26, [[0, '#e8c97a'], [0.5, '#c9a24b'], [1, '#9a7a33']]), PAL.ink, 2, 8);
  text(c, p.label, p.x + 280, PANEL_Y + 18, 18, '#2a1f08');
  text(c, p.sub, p.x + 14, PANEL_Y + 18, 13, 'rgba(244,232,200,0.75)', 'left', '600');
  text(c, i === 0 ? 'original' : 'tampered', p.x + SW + 2, PANEL_Y + 18, 13, i ? '#ff9a8a' : '#9ad8a8', 'right', '600');
  c.save(); rr(c, o.x, o.y, SW, SH, 8); c.clip();
  c.translate(o.x, o.y);
  PAINTERS[CARRIAGES[state.carriageIdx].id](c, i === 1);
  drawMarkers(c, state);
  drawHintPulse(c, state);
  drawWrong(c, state, i);
  drawCursor(c, state, i);
  c.restore();
  box(c, o.x, o.y, SW, SH, null, 'rgba(0,0,0,0.55)', 2, 8);
  rivets(c, p.x + 22, PANEL_Y + PANEL_H - 7, SW - 28, 12, 'rgba(240,212,136,0.55)');
}
function drawMarkers(c, state) {
  for (const d of state.diffs) {
    if (!state.found.has(d.id)) continue;
    const age = state.nowT - (state.pop.get(d.id) ?? -10);
    const pop = age < 0.45 ? 1 + Math.sin(age / 0.45 * Math.PI) * 0.45 : 1;
    const r = Math.min(d.r, 34) * pop;
    glow(c, d.x, d.y, r + 16, 'rgba(87,217,119,0.35)');
    circ(c, d.x, d.y, r, 'rgba(20,60,32,0.25)', PAL.good, 4);
    circ(c, d.x, d.y, r - 6, null, '#c8f5d2', 2);
    line(c, d.x - r * 0.42, d.y, d.x - r * 0.12, d.y + r * 0.34, '#eaffef', 5);
    line(c, d.x - r * 0.12, d.y + r * 0.34, d.x + r * 0.48, d.y - r * 0.4, '#eaffef', 5);
  }
}
function drawHintPulse(c, state) {
  if (!state.hintPulse || state.nowT > state.hintPulse.until) return;
  const { x, y } = state.hintPulse;
  const phase = (state.nowT * 1.6) % 1;
  const qx = x < SW / 2 ? 0 : SW / 2, qy = y < SH / 2 ? 0 : SH / 2;
  box(c, qx, qy, SW / 2, SH / 2, `rgba(255,217,138,${0.10 + 0.08 * Math.sin(state.nowT * 6)})`, null, 0, 0);
  circ(c, x, y, 26 + phase * 60, null, `rgba(255,217,138,${0.75 * (1 - phase)})`, 4);
  circ(c, x, y, 10, null, 'rgba(255,243,200,0.9)', 3);
}
function drawWrong(c, state, panel) {
  if (!state.wrong || state.wrong.panel !== panel || state.nowT > state.wrong.until) return;
  const { x, y } = state.wrong, s = 17;
  glow(c, x, y, 42, 'rgba(255,90,78,0.45)');
  circ(c, x, y, 24, 'rgba(90,20,16,0.35)', PAL.bad, 4);
  line(c, x - s, y - s, x + s, y + s, '#ffe2de', 6); line(c, x + s, y - s, x - s, y + s, '#ffe2de', 6);
  text(c, '−5s', x, y - 38, 20, PAL.bad);
}
function drawCursor(c, state, panel) {
  if (!state.cursor.visible || state.screen !== 'play') return;
  const { x, y } = state.cursor, active = state.cursor.panel === panel;
  c.strokeStyle = active ? '#fff3c8' : 'rgba(255,243,200,0.45)'; c.lineWidth = active ? 3 : 2;
  const r = 20, g = 7;
  for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    c.beginPath();
    c.moveTo(x + dx * r, y + dy * g); c.lineTo(x + dx * r, y + dy * r); c.lineTo(x + dx * g, y + dy * r);
    c.stroke();
  }
  circ(c, x, y, 2.6, active ? '#fff3c8' : 'rgba(255,243,200,0.5)');
}
function drawTitle(c, state) {
  text(c, 'THE TWIN NIGHT TRAINS', 640, 52, 52, PAL.brassHi);
  text(c, 'Two identical trains. One tampered twin. Spot every difference before departure!', 640, 92, 19, PAL.cream, 'center', '600');
  // live preview pair: the sleeper carriage, both panels, two finds already ringed
  const preview = { ...state, carriageIdx: 0, diffs: state.previewDiffs, found: new Set(['moon', 'cat']),
    pop: new Map(), hintPulse: null, wrong: null, cursor: { visible: false } };
  for (let i = 0; i < 2; i++) {
    const x = 208 + i * 538, y = 108, s = 0.6;
    box(c, x - 6, y - 6, SW * s + 12, SH * s + 38, '#1a2438', PAL.brass, 3, 12);
    text(c, i ? 'ITS TWIN' : 'TRAIN No.9', x + SW * s / 2, y + SH * s + 16, 17, PAL.brassHi);
    c.save(); rr(c, x, y, SW * s, SH * s, 8); c.clip(); c.translate(x, y); c.scale(s, s);
    paintSleeper(c, i === 1); drawMarkers(c, preview); c.restore();
  }
  box(c, 548, 222, 184, 38, '#1d2a47', PAL.brass, 2.5, 10);
  text(c, 'REMAINING 6', 640, 242, 23, '#fff3c8');
  text(c, 'spot them on\neither picture', 640, 292, 14, 'rgba(244,232,200,0.75)', 'center', '600');
  for (const b of buttonsFor(state)) {
    const car = CARRIAGES[Number(b.id.slice(4))];
    box(c, b.x, b.y, b.w, b.h, '#16223c', PAL.brass, 2.5, 14);
    text(c, `${Number(b.id.slice(4)) + 1}`, b.x + 34, b.y + 36, 30, PAL.brassHi);
    text(c, car.name, b.x + 64, b.y + 30, 22, PAL.cream, 'left');
    text(c, `${car.diff} · ${state.counts[car.id]} differences · ${fmtTime(car.seconds)}`, b.x + 64, b.y + 58, 16, PAL.brassHi, 'left', '700');
    // wrap blurb by hand into two lines
    const words = car.blurb.split(' '); let l1 = '', l2 = '';
    for (const w of words) { if ((l1 + ' ' + w).length < 34) l1 = (l1 + ' ' + w).trim(); else l2 = (l2 + ' ' + w).trim(); }
    text(c, l1, b.x + 24, b.y + 92, 15.5, 'rgba(244,232,200,0.88)', 'left', '600');
    if (l2) text(c, l2, b.x + 24, b.y + 114, 15.5, 'rgba(244,232,200,0.88)', 'left', '600');
    text(c, 'click or press ' + (Number(b.id.slice(4)) + 1), b.x + b.w - 18, b.y + b.h - 18, 13, 'rgba(244,232,200,0.6)', 'right', '600');
  }
  text(c, 'Click a difference on either picture · wrong click −5s · arrows + Enter work too · H hint · P pause · R restart',
    640, 592, 17, PAL.cream, 'center', '600');
  text(c, state.best ? `Best carriage score so far: ${state.best}   ·   Total across carriages: ${state.totalScore}` :
    'Clear all three carriages for the conductor’s full marks.', 640, 626, 16, PAL.brassHi, 'center', '600');
  text(c, 'An original spot-the-difference hunt, drawn entirely in code. No two panels were harmed — well, one was tampered with.',
    640, 664, 14, 'rgba(244,232,200,0.6)', 'center', '600');
}
function dim(c) { c.fillStyle = 'rgba(6,10,20,0.72)'; c.fillRect(0, 0, W, H); }
function overlay(c, state, title, sub) {
  dim(c);
  box(c, 440, 240, 400, 330, '#141f36', PAL.brass, 3, 18);
  text(c, title, 640, 300, 44, PAL.brassHi);
  text(c, sub, 640, 342, 17, PAL.cream, 'center', '600');
  for (const b of buttonsFor(state)) drawButton(c, b, b.id === 'resume');
}
function drawComplete(c, state) {
  dim(c);
  const car = CARRIAGES[state.carriageIdx];
  box(c, 360, 92, 560, 560, '#141f36', PAL.brass, 3, 18);
  text(c, 'CARRIAGE CLEAR!', 640, 138, 42, PAL.good);
  text(c, `${car.name} — all ${state.diffs.length} differences found`, 640, 176, 18, PAL.cream, 'center', '600');
  drawStars(c, 640, 232, state.stars, 30);
  const rows = [
    ['Time to spare', fmtTime(state.timeLeft)], ['Mistakes', String(state.mistakes)],
    ['Hints used', String(state.hintsUsed)], ['Carriage score', String(state.score)],
    ['Total score', String(state.totalScore)], ['Best carriage', String(state.best)],
  ];
  rows.forEach(([k, v], i) => {
    const x = 440 + (i % 2) * 280, y = 292 + Math.floor(i / 2) * 44;
    text(c, k, x, y, 15, 'rgba(244,232,200,0.75)', 'left', '600');
    text(c, v, x + 150, y, 21, PAL.brassHi, 'right');
  });
  text(c, 'The conductor nods. The twin says nothing.', 640, 438, 16, 'rgba(244,232,200,0.85)', 'center', '600');
  state.foundOrder.slice(0, 4).forEach((f, i) =>
    text(c, '✓ ' + f.label, 640, 466 + i * 21, 14, 'rgba(200,245,210,0.9)', 'center', '600'));
  for (const b of buttonsFor(state)) drawButton(c, b, b.id === 'next');
}
function drawTimeUp(c, state) {
  dim(c);
  const remain = state.diffs.length - state.found.size;
  box(c, 390, 170, 500, 440, '#1d1626', PAL.red, 3, 18);
  text(c, 'DEPARTURE TIME!', 640, 232, 42, PAL.bad);
  text(c, `The train left with ${remain} difference${remain === 1 ? '' : 's'} still hiding.`, 640, 282, 19, PAL.cream, 'center', '600');
  text(c, `REMAINING ${remain}`, 640, 348, 54, '#fff3c8');
  text(c, `Found ${state.found.size} of ${state.diffs.length} · mistakes ${state.mistakes} · score ${state.score}`,
    640, 404, 17, PAL.brassHi, 'center', '600');
  text(c, 'The twin keeps its secrets… this time.', 640, 442, 16, 'rgba(244,232,200,0.85)', 'center', '600');
  for (const b of buttonsFor(state)) drawButton(c, b, b.id === 'retry');
}
