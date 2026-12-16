// Game orchestration: state, screens, timer, and what clicks/keys do. Rendering lives in
// render.js, rules in hunt.js, art in the scene painters — this file only conducts.
import { CARRIAGES, RULES, SW, SH } from './config.js';
import { DIFFERENCES, diffCount } from './differences.js';
import { diffAt, alreadyFoundAt, comboFor, pointsFor, starsFor, pickHint } from './hunt.js';
import { buttonsFor } from './hud.js';
import { panelPoint, inButton } from './input.js';
import * as sfx from './audio.js';

export function createGame() {
  const state = {
    screen: 'title', carriageIdx: 0, diffs: DIFFERENCES.sleeper,
    previewDiffs: DIFFERENCES.sleeper,
    counts: Object.fromEntries(CARRIAGES.map(car => [car.id, diffCount(car.id)])),
    found: new Set(), foundOrder: [], pop: new Map(),
    score: 0, totalScore: 0, best: 0, mistakes: 0,
    hintsLeft: RULES.hintsPerSet, hintsUsed: 0,
    seconds: CARRIAGES[0].seconds, timeLeft: CARRIAGES[0].seconds,
    combo: 1, lastFindAt: null, huntTime: 0, nowT: 0,
    cursor: { panel: 0, x: SW / 2, y: SH / 2, visible: false },
    wrong: null, hintPulse: null, shakeUntil: -1,
    message: '', messageSub: '', messageUntil: -1,
    stars: 0, staged: false, lastTickSecond: -1, completedCars: new Set(),
  };
  const status = () => {
    const el = document.getElementById('status');
    if (el) el.textContent = state.screen === 'play'
      ? `${CARRIAGES[state.carriageIdx].name}: ${state.diffs.length - state.found.size} differences remaining`
      : `The Twin Night Trains — ${state.screen}`;
  };
  function startCarriage(idx) {
    const car = CARRIAGES[idx];
    Object.assign(state, {
      screen: 'play', carriageIdx: idx, diffs: DIFFERENCES[car.id],
      found: new Set(), foundOrder: [], pop: new Map(), score: 0, mistakes: 0,
      hintsLeft: RULES.hintsPerSet, hintsUsed: 0, seconds: car.seconds, timeLeft: car.seconds,
      combo: 1, lastFindAt: null, huntTime: 0, wrong: null, hintPulse: null,
      message: '', cursor: { panel: 0, x: SW / 2, y: SH / 2, visible: false }, lastTickSecond: -1,
    });
    sfx.startAmbient(); status();
  }
  function finishCarriage() {
    state.screen = 'complete';
    state.stars = starsFor(state);
    state.score += Math.round(state.timeLeft) * 2; // time bonus
    if (!state.completedCars.has(state.carriageIdx)) {
      state.completedCars.add(state.carriageIdx);
      state.totalScore += state.score;
    }
    state.best = Math.max(state.best, state.score);
    sfx.sfxComplete(); sfx.stopAmbient(); status();
  }
  function timeUp() {
    state.screen = 'timeup'; state.timeLeft = 0;
    sfx.sfxTimeUp(); sfx.stopAmbient(); status();
  }
  function attempt(panel, x, y) {
    if (state.screen !== 'play') return 'ignored';
    state.cursor = { panel, x, y, visible: true };
    if (alreadyFoundAt(state.diffs, state.found, x, y)) return 'already';
    const d = diffAt(state.diffs, state.found, x, y);
    if (d) {
      state.combo = comboFor(state.combo, state.lastFindAt == null ? null : state.huntTime - state.lastFindAt);
      state.lastFindAt = state.huntTime;
      const pts = pointsFor(state.combo);
      state.score += pts;
      state.found.add(d.id); state.foundOrder.push({ id: d.id, label: d.label, pts });
      state.pop.set(d.id, state.nowT);
      state.message = `Found it! +${pts}`; state.messageSub = d.label; state.messageUntil = state.nowT + 2.6;
      sfx.sfxFind(state.combo); status();
      if (state.found.size === state.diffs.length) finishCarriage();
      return 'found';
    }
    state.mistakes++; state.combo = 1; state.lastFindAt = null;
    state.timeLeft -= RULES.wrongSeconds;
    state.wrong = { panel, x, y, until: state.nowT + 0.9 };
    state.shakeUntil = state.nowT + 0.3;
    state.message = `Not there — −${RULES.wrongSeconds}s`; state.messageSub = 'The twin smirks. Keep comparing.';
    state.messageUntil = state.nowT + 2.2;
    sfx.sfxWrong();
    if (state.timeLeft <= 0) timeUp();
    return 'wrong';
  }
  function useHint() {
    if (state.screen !== 'play' || state.hintsLeft <= 0) return false;
    const d = pickHint(state.diffs, state.found);
    if (!d) return false;
    state.hintsLeft--; state.hintsUsed++;
    state.score = Math.max(0, state.score - RULES.hintCost);
    state.timeLeft -= RULES.hintSeconds;
    state.hintPulse = { x: d.x, y: d.y, until: state.nowT + 2.8 };
    state.message = 'A conductor’s hunch…'; state.messageSub = `Look in the glowing quarter. −${RULES.hintSeconds}s`;
    state.messageUntil = state.nowT + 2.6;
    sfx.sfxHint();
    if (state.timeLeft <= 0) timeUp();
    return true;
  }
  function act(id) {
    sfx.ensureAudio(); sfx.sfxClick();
    if (id.startsWith('card')) return startCarriage(Number(id.slice(4)));
    if (id === 'hint') return useHint();
    if (id === 'pause' && state.screen === 'play') { state.screen = 'pause'; sfx.stopAmbient(); }
    else if (id === 'resume' && state.screen === 'pause') { state.screen = 'play'; sfx.startAmbient(); }
    else if (id === 'restart' || id === 'retry') startCarriage(state.carriageIdx);
    else if (id === 'next') startCarriage(state.carriageIdx < 2 ? state.carriageIdx + 1 : 0);
    else if (id === 'menu') { state.screen = 'title'; sfx.stopAmbient(); }
    status();
  }
  function click(p) {
    sfx.ensureAudio();
    for (const b of buttonsFor(state)) if (inButton(p, b)) return act(b.id);
    if (state.screen !== 'play') return;
    const hit = panelPoint(p);
    if (hit) attempt(hit.panel, hit.x, hit.y);
  }
  function key(k) {
    sfx.ensureAudio();
    const cur = state.cursor;
    if (k.startsWith('Arrow')) {
      cur.visible = true;
      const step = 18;
      if (k === 'ArrowLeft') cur.x -= step; if (k === 'ArrowRight') cur.x += step;
      if (k === 'ArrowUp') cur.y -= step; if (k === 'ArrowDown') cur.y += step;
      cur.x = Math.max(6, Math.min(SW - 6, cur.x)); cur.y = Math.max(6, Math.min(SH - 6, cur.y));
      return;
    }
    if (k === 'Tab') { cur.panel = 1 - cur.panel; cur.visible = true; return; }
    if (k === '1' || k === '2' || k === '3') return startCarriage(Number(k) - 1);
    const lower = k.toLowerCase();
    if (lower === 'm') { sfx.toggleMute(); return; }
    if (state.screen === 'title' && (k === 'Enter' || k === ' ')) return startCarriage(0);
    if (state.screen === 'play') {
      if (k === 'Enter' || k === ' ') return attempt(cur.panel, cur.x, cur.y);
      if (lower === 'h') return useHint();
      if (lower === 'p' || k === 'Escape') return act('pause');
      if (lower === 'r') return startCarriage(state.carriageIdx);
    } else if (state.screen === 'pause') {
      if (lower === 'p' || k === 'Escape' || k === 'Enter') return act('resume');
      if (lower === 'r') return startCarriage(state.carriageIdx);
    } else if (state.screen === 'complete') {
      if (k === 'Enter' || k === ' ') return act('next');
      if (lower === 'r') return startCarriage(state.carriageIdx);
    } else if (state.screen === 'timeup') {
      if (k === 'Enter' || k === ' ' || lower === 'r') return startCarriage(state.carriageIdx);
    }
  }
  function update(dt) {
    state.nowT += dt;
    if (state.message && state.nowT > state.messageUntil) state.message = '';
    if (state.screen !== 'play' || state.staged) return;
    state.huntTime += dt;
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 10 && whole > 0 && whole !== state.lastTickSecond) { state.lastTickSecond = whole; sfx.sfxTick(); }
    if (state.timeLeft <= 0) timeUp();
  }
  // Deterministic staged scenes for screenshots (?shot=…): fixed finds, clock and score,
  // timer frozen. Real game state, just dealt a known hand.
  function stage(shot) {
    state.staged = true;
    const foundIds = (idx, ids, timeLeft, score, mistakes, hintsUsed) => {
      startCarriage(idx); state.staged = true;
      for (const id of ids) {
        const d = state.diffs.find(v => v.id === id);
        state.found.add(id); state.foundOrder.push({ id, label: d.label, pts: 200 });
        state.pop.set(id, -10);
      }
      Object.assign(state, { timeLeft, score, mistakes, hintsUsed, hintsLeft: RULES.hintsPerSet - hintsUsed, combo: 3 });
      state.cursor = { panel: 1, x: 300, y: 210, visible: true };
    };
    if (shot === 'play') {
      foundIds(0, ['moon', 'blanket', 'cat', 'poster'], 187, 860, 1, 0);
      state.best = 1740; state.totalScore = 860;
      state.message = 'Found it! +260'; state.messageSub = 'The poster sun became a crescent moon';
      state.messageUntil = 1e9;
    } else if (shot === 'dining') {
      foundIds(1, ['clock', 'candle', 'roses', 'picture'], 224, 920, 2, 1);
      state.best = 1740; state.totalScore = 2780;
      state.message = 'Found it! +260'; state.messageSub = 'The framed picture changed its scene';
      state.messageUntil = 1e9;
    } else if (shot === 'end') {
      foundIds(0, DIFFERENCES.sleeper.map(d => d.id), 96, 1740, 1, 0);
      state.screen = 'complete'; state.stars = 3; state.totalScore = 1932; state.best = 1932; state.score = 1932;
      state.cursor.visible = false;
    } else { state.screen = 'title'; }
    status();
  }
  return { state, startCarriage, attempt, useHint, act, click, key, update, stage };
}
