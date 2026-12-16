// Hunt rules: hit testing, scoring, combo, stars. Pure functions over the difference lists —
// game.js owns the mutable state, this file decides what a click means.
import { RULES } from './config.js';
export function diffAt(diffs, found, x, y) {
  let best = null, bestD = Infinity;
  for (const d of diffs) {
    if (found.has(d.id)) continue;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestD) { best = d; bestD = dist; }
  }
  return best;
}
export function alreadyFoundAt(diffs, found, x, y) {
  return diffs.some(d => found.has(d.id) && Math.hypot(x - d.x, y - d.y) <= d.r);
}
// Quick successive finds raise the multiplier; a mistake or a long pause resets it.
export function comboFor(previousCombo, secondsSinceLastFind) {
  if (secondsSinceLastFind == null || secondsSinceLastFind > RULES.comboWindow) return 1;
  return Math.min(previousCombo + 1, 5);
}
export const pointsFor = combo => RULES.basePoints + (combo - 1) * 60;
export function starsFor({ mistakes, hintsUsed, timeLeft, seconds }) {
  let stars = 3;
  if (mistakes >= 3 || hintsUsed >= 2) stars--;
  if (mistakes >= 6 || hintsUsed >= 3 || timeLeft < seconds * 0.08) stars--;
  return Math.max(1, stars);
}
export const fmtTime = s => {
  s = Math.max(0, Math.ceil(s));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
export function pickHint(diffs, found, rand = Math.random) {
  const left = diffs.filter(d => !found.has(d.id));
  return left.length ? left[Math.floor(rand() * left.length)] : null;
}
