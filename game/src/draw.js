// Canvas drawing helpers shared by every scene painter and the HUD.
// All scene painters work in scene space (544x442) with the origin already translated.
import { PAL } from './config.js';
export const TAU = Math.PI * 2;
export function rr(c, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2); c.beginPath();
  c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
export function box(c, x, y, w, h, fill, stroke, lw = 2, r = 4) {
  rr(c, x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
export function circ(c, x, y, r, fill, stroke, lw = 2) {
  c.beginPath(); c.arc(x, y, r, 0, TAU);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
export function ell(c, x, y, rx, ry, fill, stroke, lw = 2, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
export function line(c, x1, y1, x2, y2, stroke, lw = 2, dash) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = lw; c.lineCap = 'round';
  if (dash) c.setLineDash(dash); c.stroke(); c.setLineDash([]);
}
export function poly(c, pts, fill, stroke, lw = 2) {
  c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); }
}
export function text(c, s, x, y, size, fill, align = 'center', weight = '700', font = 'Georgia, "Times New Roman", serif') {
  c.font = `${weight} ${size}px ${font}`; c.textAlign = align; c.textBaseline = 'middle';
  c.fillStyle = fill; c.fillText(s, x, y);
}
export function grad(c, x, y, w, h, stops, vertical = true) {
  const g = vertical ? c.createLinearGradient(x, y, x, y + h) : c.createLinearGradient(x, y, x + w, y);
  stops.forEach(([o, col]) => g.addColorStop(o, col)); return g;
}
export function glow(c, x, y, r, color = 'rgba(255,217,138,0.55)') {
  const g = c.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(255,217,138,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
}
// Wall panelling + floor + skirting: the carriage shell every scene sits inside.
export function carriageShell(c, wallTop, wallBot, floorY = 378) {
  c.fillStyle = grad(c, 0, 0, 544, floorY, [[0, wallTop], [1, wallBot]]); c.fillRect(0, 0, 544, floorY);
  c.strokeStyle = 'rgba(0,0,0,0.18)'; c.lineWidth = 2;
  for (let x = 68; x < 544; x += 68) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, floorY); c.stroke(); }
  c.fillStyle = 'rgba(255,240,200,0.06)'; c.fillRect(0, 0, 544, 26);
  box(c, 0, floorY - 10, 544, 10, PAL.woodDk, null, 0, 0);
  c.fillStyle = grad(c, 0, floorY, 544, 442 - floorY, [[0, '#7a5138'], [1, '#4e3220']]);
  c.fillRect(0, floorY, 544, 442 - floorY);
  c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 2;
  for (let x = -40; x < 580; x += 46) { c.beginPath(); c.moveTo(x, 442); c.lineTo(x + 26, floorY); c.stroke(); }
  line(c, 0, floorY, 544, floorY, PAL.brass, 3);
}
export function rug(c, x, y, w, h, base, trim) {
  box(c, x, y, w, h, base, trim, 3, 8);
  box(c, x + 10, y + 7, w - 20, h - 14, null, trim, 2, 6);
  c.fillStyle = trim;
  for (let dx = x + 26; dx < x + w - 14; dx += 30) { c.save(); c.translate(dx, y + h / 2); c.rotate(Math.PI / 4); c.fillRect(-4, -4, 8, 8); c.restore(); }
}
export function clockFace(c, x, y, r, hour, minute, rim = PAL.brass) {
  circ(c, x, y, r, PAL.paper, rim, 4); circ(c, x, y, r - 5, null, 'rgba(0,0,0,0.15)', 1);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU, big = i % 3 === 0;
    line(c, x + Math.sin(a) * (r - (big ? 9 : 6)), y - Math.cos(a) * (r - (big ? 9 : 6)),
            x + Math.sin(a) * (r - 3), y - Math.cos(a) * (r - 3), PAL.ink, big ? 3 : 2);
  }
  const ha = ((hour % 12) + minute / 60) / 12 * TAU, ma = minute / 60 * TAU;
  line(c, x, y, x + Math.sin(ha) * r * 0.52, y - Math.cos(ha) * r * 0.52, PAL.ink, 4);
  line(c, x, y, x + Math.sin(ma) * r * 0.78, y - Math.cos(ma) * r * 0.78, PAL.red, 3);
  circ(c, x, y, 3.5, PAL.ink);
}
export function star(c, x, y, r, fill) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fillStyle = fill; c.fill();
}
export function sconce(c, x, y) {
  glow(c, x, y, 34);
  line(c, x, y + 16, x, y + 2, PAL.brass, 3.5);
  poly(c, [[x - 13, y], [x + 13, y], [x + 7, y - 14], [x - 7, y - 14]], PAL.brass, PAL.ink, 2);
  circ(c, x, y + 1, 4.5, PAL.glow, PAL.ink, 1.2);
  box(c, x - 4, y + 16, 8, 10, PAL.woodDk, PAL.ink, 1.5, 2);
}
export function rivets(c, x, y, w, n, color = 'rgba(240,212,136,0.8)') {
  for (let i = 0; i < n; i++) circ(c, x + (n === 1 ? w / 2 : i * w / (n - 1)), y, 2.2, color);
}
