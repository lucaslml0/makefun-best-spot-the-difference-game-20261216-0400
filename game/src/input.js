// Input: mouse clicks and keyboard, translated into logical 1280x720 coordinates and
// named actions. game.js decides what each action does in each screen.
import { W, H, SW, SH, sceneOrigin } from './config.js';
export function attachInput(canvas, handlers) {
  const toLogical = e => {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H };
  };
  canvas.addEventListener('pointerdown', e => { e.preventDefault(); handlers.click(toLogical(e)); });
  canvas.addEventListener('pointermove', e => handlers.hover && handlers.hover(toLogical(e)));
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  window.addEventListener('keydown', e => {
    const k = e.key;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Tab'].includes(k)) e.preventDefault();
    handlers.key(k, e);
  });
}
// Which panel (0/1) and scene-space point a logical click lands on, or null outside both.
export function panelPoint(p) {
  for (let i = 0; i < 2; i++) {
    const o = sceneOrigin(i);
    if (p.x >= o.x && p.x <= o.x + SW && p.y >= o.y && p.y <= o.y + SH)
      return { panel: i, x: p.x - o.x, y: p.y - o.y };
  }
  return null;
}
export const inButton = (p, b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
