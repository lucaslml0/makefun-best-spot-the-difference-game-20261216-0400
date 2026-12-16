// HUD: top bar (carriage, REMAINING, clock, score), timer bar, middle column (pips, combo,
// buttons) and the found-log strip along the bottom. Buttons are data so input can hit-test them.
import { W, PAL, CARRIAGES } from './config.js';
import { box, circ, text, line, glow, star } from './draw.js';
import { fmtTime } from './hunt.js';

export function buttonsFor(state) {
  if (state.screen === 'title') return CARRIAGES.map((car, i) => ({
    id: 'card' + i, x: 76 + i * 384, y: 408, w: 352, h: 148, label: car.name,
  }));
  if (state.screen === 'play') return [
    { id: 'hint', x: 582, y: 308, w: 116, h: 46, label: `HINT (${state.hintsLeft})` },
    { id: 'pause', x: 582, y: 364, w: 116, h: 40, label: 'PAUSE' },
    { id: 'restart', x: 582, y: 414, w: 116, h: 40, label: 'RESTART' },
    { id: 'menu', x: 582, y: 464, w: 116, h: 40, label: 'CARRIAGES' },
  ];
  if (state.screen === 'complete') return [
    { id: 'next', x: 470, y: 548, w: 160, h: 52, label: state.carriageIdx < 2 ? 'NEXT CAR ▸' : 'PLAY AGAIN' },
    { id: 'retry', x: 650, y: 548, w: 160, h: 52, label: 'REPLAY CAR' },
    { id: 'menu', x: 560, y: 612, w: 160, h: 44, label: 'CARRIAGES' },
  ];
  if (state.screen === 'timeup') return [
    { id: 'retry', x: 470, y: 520, w: 160, h: 52, label: 'TRY AGAIN' },
    { id: 'menu', x: 650, y: 520, w: 160, h: 52, label: 'CARRIAGES' },
  ];
  if (state.screen === 'pause') return [
    { id: 'resume', x: 560, y: 380, w: 160, h: 52, label: 'RESUME' },
    { id: 'restart', x: 560, y: 444, w: 160, h: 44, label: 'RESTART' },
    { id: 'menu', x: 560, y: 500, w: 160, h: 44, label: 'CARRIAGES' },
  ];
  return [];
}
export function drawButton(c, b, hot) {
  box(c, b.x, b.y, b.w, b.h, hot ? '#8a6a2f' : '#24304d', PAL.brass, 2.5, 10);
  box(c, b.x + 4, b.y + 4, b.w - 8, b.h - 8, null, 'rgba(240,212,136,0.35)', 1.5, 7);
  text(c, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, b.h > 48 ? 19 : 16, PAL.cream);
}
export function drawTopBar(c, state) {
  const car = CARRIAGES[state.carriageIdx];
  box(c, 0, 0, W, 58, '#0e1626', null, 0, 0);
  line(c, 0, 58, W, 58, PAL.brass, 2.5);
  text(c, 'THE TWIN NIGHT TRAINS', 18, 20, 15, PAL.brassHi, 'left');
  text(c, `${car.name} · ${car.diff} · ${state.diffs.length} differences`, 18, 42, 14, PAL.cream, 'left', '600');
  // The counter the whole game hangs on: huge, centred, impossible to miss.
  const remain = state.diffs.length - state.found.size;
  box(c, 470, 5, 340, 48, remain <= 2 ? '#5e1f1a' : '#1d2a47', PAL.brass, 2.5, 12);
  text(c, `REMAINING  ${remain}`, 640, 30, 36, remain === 0 ? PAL.good : '#fff3c8');
  const low = state.timeLeft <= 30;
  text(c, fmtTime(state.timeLeft), 1010, 24, 34, low ? PAL.bad : PAL.cream);
  text(c, 'before departure', 1010, 46, 12, 'rgba(244,232,200,0.75)', 'center', '600');
  text(c, `SCORE ${state.score}`, 1262, 20, 19, PAL.brassHi, 'right');
  text(c, `best ${state.best} · total ${state.totalScore}`, 1262, 43, 13, 'rgba(244,232,200,0.8)', 'right', '600');
  // draining timer bar
  const frac = Math.max(0, Math.min(1, state.timeLeft / state.seconds));
  box(c, 0, 58, W, 7, '#1a2438', null, 0, 0);
  box(c, 0, 58, W * frac, 7, low ? PAL.bad : PAL.brass, null, 0, 0);
}
export function drawMiddle(c, state) {
  const cx = 640;
  text(c, 'FOUND', cx, 92, 15, PAL.brassHi);
  const n = state.diffs.length, perRow = 4;
  for (let i = 0; i < n; i++) {
    const x = cx - 39 + (i % perRow) * 26, y = 118 + Math.floor(i / perRow) * 26;
    const got = i < state.found.size;
    circ(c, x, y, 10, got ? PAL.good : '#24304d', PAL.brass, 2);
    if (got) { line(c, x - 5, y, x - 1.5, y + 4, '#0c2a16', 3); line(c, x - 1.5, y + 4, x + 6, y - 5, '#0c2a16', 3); }
  }
  const pipRows = Math.ceil(n / perRow);
  const comboY = 118 + pipRows * 26 + 26;
  if (state.combo > 1) {
    glow(c, cx, comboY, 40, 'rgba(255,150,60,0.5)');
    text(c, `COMBO ×${state.combo}`, cx, comboY, 21, '#ffb35c');
  } else {
    text(c, 'find them fast', cx, comboY - 9, 13, 'rgba(244,232,200,0.65)', 'center', '600');
    text(c, 'for combo points', cx, comboY + 9, 13, 'rgba(244,232,200,0.65)', 'center', '600');
  }
  text(c, `mistakes ${state.mistakes}`, cx, 262, 15, state.mistakes ? '#ff9a8a' : PAL.cream, 'center', '600');
  text(c, `hints left ${state.hintsLeft}`, cx, 284, 15, PAL.cream, 'center', '600');
  for (const b of buttonsFor(state)) if (state.screen === 'play') drawButton(c, b, b.id === 'hint' && state.hintsLeft > 0);
  text(c, 'click either', cx, 520, 13, 'rgba(244,232,200,0.65)', 'center', '600');
  text(c, 'picture', cx, 538, 13, 'rgba(244,232,200,0.65)', 'center', '600');
}
export function drawFoundLog(c, state) {
  box(c, 14, 562, 852, 146, '#101a2e', PAL.brass, 2, 12);
  text(c, 'FOUND LOG — what the twin got wrong', 34, 584, 16, PAL.brassHi, 'left');
  if (!state.foundOrder.length)
    text(c, 'Nothing found yet. Compare the two carriages, panel by panel, corner by corner…', 34, 618, 16, 'rgba(244,232,200,0.7)', 'left', '600');
  state.foundOrder.forEach((f, i) => {
    const col = Math.floor(i / 4), row = i % 4;
    const x = 34 + col * 282, y = 612 + row * 24;
    circ(c, x + 7, y, 8, PAL.good, PAL.brass, 1.5);
    line(c, x + 3.5, y, x + 6, y + 3, '#0c2a16', 2.5); line(c, x + 6, y + 3, x + 11, y - 4, '#0c2a16', 2.5);
    text(c, f.label, x + 22, y, 13.5, PAL.cream, 'left', '600');
  });
  box(c, 880, 562, 386, 146, '#101a2e', 'rgba(201,162,75,0.55)', 2, 12);
  text(c, 'HOW TO HUNT', 900, 584, 16, PAL.brassHi, 'left');
  const lines = [
    'Click a difference on EITHER picture.',
    'Wrong click: −5 seconds, combo resets.',
    'Arrows move the crosshair · Enter marks',
    'Tab switches picture · H hint · P pause',
    'R restart · 1/2/3 carriage · M mute',
  ];
  lines.forEach((s, i) => text(c, s, 900, 610 + i * 20, 14.5, 'rgba(244,232,200,0.88)', 'left', '600'));
  if (state.message) {
    box(c, 880, 562, 386, 146, '#142218', PAL.good, 2, 12);
    text(c, state.message, 1073, 622, 19, '#c8f5d2');
    if (state.messageSub) text(c, state.messageSub, 1073, 652, 14, 'rgba(244,232,200,0.85)', 'center', '600');
  }
}
export function drawStars(c, cx, y, stars, big = 30) {
  for (let i = 0; i < 3; i++) {
    const x = cx + (i - 1) * (big * 2.2);
    if (i < stars) { glow(c, x, y, big * 1.5, 'rgba(255,217,138,0.45)'); star(c, x, y, big, '#f2c94c'); }
    else star(c, x, y, big, '#33415e');
  }
}
