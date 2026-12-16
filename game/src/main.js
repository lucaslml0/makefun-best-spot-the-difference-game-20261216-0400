// Bootstrap: canvas, input, the animation loop, and ?shot= staging for screenshots.
import { createGame } from './game.js';
import { drawAll } from './render.js';
import { attachInput } from './input.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const game = createGame();
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) game.stage(shot);
attachInput(canvas, { click: p => game.click(p), key: k => game.key(k) });
let last = performance.now();
function frame(t) {
  const dt = Math.min(0.05, (t - last) / 1000); last = t;
  game.update(game.state.staged ? 0.016 : dt);
  drawAll(ctx, game.state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// Handle for automated play-testing; harmless in normal play. The seed parameter is
// accepted for shots.json compatibility — staging is fully deterministic without it.
window.__twin = game;
window.__twinReady = true;
