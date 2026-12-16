// Dining Car (medium, 10 differences). Same contract as the sleeper: `twin` flips only the
// ten designed toggles; the rest of the carriage is identical down to the last village light.
import { PAL } from './config.js';
import { box, circ, ell, line, poly, text, grad, glow, carriageShell, rug, clockFace, star, rivets, rr, sconce } from './draw.js';
import { rng } from './rng.js';

export function paintDining(c, twin) {
  carriageShell(c, '#5e3a2e', '#3d261e');
  c.fillStyle = 'rgba(240,212,136,0.08)'; c.fillRect(0, 150, 544, 6); c.fillRect(0, 158, 544, 2);
  rug(c, 120, 398, 310, 36, '#33526e', PAL.brass);
  villageWindow(c, 30, twin, true);
  villageWindow(c, 404, twin, false);
  clockFace(c, 66, 78, 27, twin ? 11 : 7, twin ? 5 : 45); // DIFF clock
  picture(c, twin);
  menuBoard(c, twin);
  for (const x of [108, 272, 436]) hangingLamp(c, x, twin && x === 272); // DIFF lamp (middle)
  wallDecor(c);
  waiter(c);
  table(c, 108, 282, twin, 'left');
  table(c, 436, 282, twin, 'right');
  frontTable(c, twin);
  breadStand(c, twin);
  trolley(c, twin);
  // coat stand + plant corners
  line(c, 24, 300, 24, 392, PAL.woodDk, 5);
  for (const a of [-0.7, 0, 0.7]) line(c, 24, 308, 24 + Math.sin(a) * 26, 308 - Math.cos(a) * 20, PAL.brass, 3.5);
  ell(c, 24, 286, 22, 8, '#2e2a33', PAL.ink, 2); box(c, 10, 268, 28, 18, '#3a3542', PAL.ink, 2, 4);
  box(c, 500, 392, 34, 30, '#a85a3a', PAL.ink, 2, 4);
  for (let i = -3; i <= 3; i++) ell(c, 517 + i * 7, 372 - (3 - Math.abs(i)) * 6, 6, 20, i % 2 ? PAL.green : '#3f8262', null, 0, i * 0.35);
}
function villageWindow(c, x, twin, left) {
  const y = 168, w = 110, h = 96;
  box(c, x - 7, y - 7, w + 14, h + 14, PAL.woodDk, PAL.brass, 3, 16);
  c.save(); rr(c, x, y, w, h, 12); c.clip();
  c.fillStyle = grad(c, x, y, w, h, [[0, '#1d2a4d'], [1, '#3d3358']]); c.fillRect(x, y, w, h);
  const r = rng(left ? 7 : 19);
  for (let i = 0; i < 18; i++) circ(c, x + r() * w, y + r() * 40, 1.3, 'rgba(255,246,214,0.85)');
  circ(c, x + (left ? 88 : 24), y + 22, 10, '#f7ead0');
  // rooftops with lit windows; the twin lights one extra on the left (DIFF village)
  const houses = [[4, 58, 34, 38], [40, 48, 38, 48], [80, 62, 30, 34]];
  houses.forEach(([hx, hy, hw, hh], hi) => {
    box(c, x + hx, y + hy, hw, hh, '#141c30');
    poly(c, [[x + hx - 3, y + hy], [x + hx + hw / 2, y + hy - 14], [x + hx + hw + 3, y + hy]], '#0d1322');
    for (let wy = 0; wy < 2; wy++) for (let wx = 0; wx < 2; wx++) {
      const lit = (hi + wx + wy) % 2 === 0 || (twin && left && hi === 1 && wx === 1 && wy === 0);
      box(c, x + hx + 6 + wx * (hw / 2), y + hy + 8 + wy * 16, 8, 10, lit ? '#ffd98a' : '#232f4d');
    }
  });
  c.restore();
  line(c, x + w / 2, y, x + w / 2, y + h, PAL.woodDk, 5);
  for (const s of [0, 1]) poly(c, [[x + (s ? w : 0), y - 4], [x + (s ? w - 20 : 20), y + 8], [x + (s ? w - 10 : 10), y + 60], [x + (s ? w : 0), y + h]], '#7a2f3d', PAL.ink, 2);
}
function picture(c, twin) {
  box(c, 448, 84, 64, 76, PAL.brass, PAL.ink, 3, 3);
  box(c, 454, 90, 52, 64, grad(c, 454, 90, 52, 64, [[0, '#8fb6c9'], [1, '#e8d9ae']]), null, 0, 2);
  if (twin) { // DIFF picture: a train instead of a ship
    box(c, 460, 122, 40, 16, '#33526e', PAL.ink, 2, 3); box(c, 488, 110, 12, 14, '#33526e', PAL.ink, 2, 2);
    circ(c, 468, 142, 5, PAL.ink); circ(c, 492, 142, 5, PAL.ink); line(c, 456, 148, 504, 148, PAL.ink, 3);
    circ(c, 494, 100, 5, 'rgba(255,255,255,0.8)'); circ(c, 500, 94, 4, 'rgba(255,255,255,0.7)');
  } else {
    poly(c, [[462, 134], [498, 134], [490, 146], [470, 146]], '#6b4630', PAL.ink, 2);
    line(c, 480, 134, 480, 100, PAL.ink, 2.5);
    poly(c, [[482, 102], [482, 130], [498, 130]], '#fdf6e0', PAL.ink, 1.5);
    poly(c, [[478, 106], [478, 130], [464, 130]], '#f4e8c8', PAL.ink, 1.5);
    c.strokeStyle = '#3a6b8e'; c.lineWidth = 2.5;
    for (const wy of [150]) for (let wx = 458; wx < 500; wx += 12) { c.beginPath(); c.arc(wx + 5, wy, 5, Math.PI, 0); c.stroke(); }
  }
}
function menuBoard(c, twin) {
  box(c, 196, 62, 152, 86, '#1e2b26', PAL.brass, 4, 6);
  text(c, '— MENU —', 272, 80, 15, PAL.brassHi);
  const rows = [['SOUP', '4'], ['TROUT', '9'], ['ROAST', '12'], ['PUDDING', '5']];
  rows.forEach(([dish, price], i) => {
    if (twin && i === 0) return; // DIFF menu: the soup line is gone
    const y = 100 + i * 13;
    text(c, dish, 214, y, 11, PAL.cream, 'left', '600', 'Georgia, serif');
    line(c, 272, y + 3, 318, y + 3, 'rgba(244,232,200,0.4)', 1.5, [2, 4]);
    text(c, price, 330, y, 11, PAL.brassHi, 'right');
  });
  rivets(c, 208, 68, 128, 5);
}
function hangingLamp(c, x, dark) {
  line(c, x, 0, x, 24, PAL.ink, 3);
  if (!dark) glow(c, x, 44, 52);
  poly(c, [[x - 24, 46], [x + 24, 46], [x + 12, 24], [x - 12, 24]], dark ? '#5a4a33' : PAL.brass, PAL.ink, 2);
  circ(c, x, 47, 7, dark ? '#8a7a5c' : PAL.glow, PAL.ink, 1.5);
}
function wallDecor(c) {
  // wainscot rail, sconces and small framed prints so the upper wall is worth studying
  box(c, 0, 292, 544, 8, PAL.woodDk, null, 0, 0); line(c, 0, 292, 544, 292, PAL.brass, 2);
  sconce(c, 162, 108); sconce(c, 382, 108);
  for (const [x, col] of [[150, '#33526e'], [366, '#7a2f3d']]) {
    box(c, x, 128, 30, 38, PAL.brass, PAL.ink, 2.5, 3);
    box(c, x + 4, 132, 22, 30, col, null, 0, 2);
    circ(c, x + 15, 143, 6, '#f7ead0'); poly(c, [[x + 4, 162], [x + 14, 150], [x + 26, 162]], '#141c30');
  }
  // garland swag under the menu board
  c.beginPath(); c.moveTo(196, 152); c.quadraticCurveTo(272, 182, 348, 152);
  c.strokeStyle = PAL.green; c.lineWidth = 5; c.stroke();
  for (let i = 0; i <= 8; i++) {
    const t = i / 8, gx = 196 + t * 152, gy = 152 + Math.sin(t * Math.PI) * 22;
    circ(c, gx, gy, 4.5, i % 2 ? PAL.red : PAL.brassHi, PAL.ink, 1);
  }
}
function waiter(c) {
  const x = 176;
  circ(c, x, 196, 14, '#e8b48c', PAL.ink, 2);                              // head
  box(c, x - 13, 176, 26, 10, '#2e2a33', PAL.ink, 2, 4);                   // cap
  poly(c, [[x - 16, 212], [x + 16, 212], [x + 12, 282], [x - 12, 282]], '#f0ead8', PAL.ink, 2); // jacket
  poly(c, [[x - 6, 212], [x + 6, 212], [x, 232]], PAL.red, PAL.ink, 1.5); // bow tie area
  for (let y = 238; y < 278; y += 13) circ(c, x, y, 2.2, PAL.ink);
  line(c, x + 14, 222, x + 40, 206, '#f0ead8', 9);                         // raised arm
  ell(c, x + 48, 202, 24, 5, '#c8ccd4', PAL.ink, 2);                       // tray
  box(c, x + 38, 186, 9, 16, '#7a2f3d', PAL.ink, 1.5, 3);                  // bottle on tray
  ell(c, x + 58, 194, 7, 8, 'rgba(200,230,240,0.8)', PAL.ink, 1.5);
  line(c, x - 14, 224, x - 26, 262, '#f0ead8', 9);
  box(c, x - 13, 282, 11, 44, '#2e2a33', PAL.ink, 2, 3); box(c, x + 2, 282, 11, 44, '#2e2a33', PAL.ink, 2, 3);
  ell(c, x - 8, 330, 11, 5, PAL.ink); ell(c, x + 8, 330, 11, 5, PAL.ink);
}
function chair(c, x, y, flip) {
  box(c, x - 22, y - 46, 44, 52, '#6b4630', PAL.ink, 2, 8);
  box(c, x - 15, y - 39, 30, 38, '#7a2f3d', PAL.ink, 2, 6);
  for (let i = -1; i <= 1; i++) circ(c, x + i * 10, y - 20, 2.4, PAL.brassHi);
  box(c, x - 24, y + 4, 48, 10, '#7a2f3d', PAL.ink, 2, 4);
  line(c, x - 18, y + 14, x - 20, y + 44, PAL.woodDk, 5); line(c, x + 18, y + 14, x + 20, y + 44, PAL.woodDk, 5);
  if (flip) line(c, x - 22, y - 46, x + 22, y - 46, PAL.brass, 3);
}
function table(c, cx, cy, twin, side) {
  chair(c, cx - 58, cy + 26, false); chair(c, cx + 58, cy + 26, true);
  poly(c, [[cx - 52, cy], [cx + 52, cy], [cx + 40, cy + 58], [cx - 40, cy + 58]], '#f4ecd8', PAL.ink, 2); // cloth
  c.strokeStyle = 'rgba(184,58,50,0.5)'; c.lineWidth = 3;
  for (let x = cx - 40; x <= cx + 40; x += 16) { c.beginPath(); c.moveTo(x, cy + 4); c.lineTo(x * 0.92 + cx * 0.08, cy + 54); c.stroke(); }
  ell(c, cx, cy, 56, 15, '#fdf8ea', PAL.ink, 2.5);
  line(c, cx, cy + 58, cx, cy + 84, PAL.woodDk, 7); ell(c, cx, cy + 88, 26, 6, PAL.woodDk);
  for (const dx of [-30, 30]) { ell(c, cx + dx, cy - 2, 15, 6, '#fff', PAL.ink, 1.5); ell(c, cx + dx, cy - 2, 9, 3.5, '#e8d9ae'); }
  cup(c, cx - 44, cy - 8);
  if (side === 'right') { cup(c, cx + 2, cy - 12); if (twin) cup(c, 452, 270); } // DIFF cup (extra, at 452,270)
  else cup(c, cx + 44, cy - 8);
  if (side === 'left' && !twin) candle(c, 108, 256); // DIFF candle
  if (side === 'right') candle(c, cx, cy - 30);
  // small vase
  const vx = side === 'left' ? cx + 18 : cx - 20;
  poly(c, [[vx - 6, cy - 4], [vx + 6, cy - 4], [vx + 3, cy - 18], [vx - 3, cy - 18]], PAL.teal, PAL.ink, 1.5);
  for (const [dx, dy, col] of [[-7, -26, PAL.red], [0, -32, '#e88ca0'], [7, -26, PAL.red]]) {
    line(c, vx, cy - 16, vx + dx, cy + dy + 4, PAL.green, 2); circ(c, vx + dx, cy + dy, 5.5, col, PAL.ink, 1.2);
  }
}
function cup(c, x, y) {
  box(c, x - 8, y - 6, 16, 11, '#fff', PAL.ink, 1.8, 3);
  ell(c, x, y - 6, 8, 3, '#6b4630');
  c.beginPath(); c.arc(x + 11, y, 5, -1.2, 1.2); c.strokeStyle = PAL.ink; c.lineWidth = 2; c.stroke();
  ell(c, x, y + 8, 12, 3.5, '#e8e2d0', PAL.ink, 1.2);
}
function candle(c, x, y) {
  glow(c, x, y - 8, 30);
  box(c, x - 4, y - 2, 8, 20, '#fdf6e0', PAL.ink, 1.5, 2);
  ell(c, x, y - 10, 4.5, 8, '#ffb35c'); ell(c, x, y - 8, 2, 4.5, '#fff3c8');
  ell(c, x, y + 20, 12, 4, PAL.brass, PAL.ink, 1.5);
}
function frontTable(c, twin) {
  const cx = 272, cy = 352;
  chair(c, cx - 96, cy + 30, false); chair(c, cx + 96, cy + 30, true);
  poly(c, [[cx - 92, cy], [cx + 92, cy], [cx + 74, cy + 66], [cx - 74, cy + 66]], '#f4ecd8', PAL.ink, 2);
  c.strokeStyle = 'rgba(51,82,110,0.45)'; c.lineWidth = 3;
  for (let x = cx - 72; x <= cx + 72; x += 18) { c.beginPath(); c.moveTo(x, cy + 4); c.lineTo(cx + (x - cx) * 0.86, cy + 62); c.stroke(); }
  ell(c, cx, cy, 96, 20, '#fdf8ea', PAL.ink, 2.5);
  for (const dx of [-58, 58]) {
    ell(c, cx + dx, cy + 2, 20, 8, '#fff', PAL.ink, 1.8); ell(c, cx + dx, cy + 2, 12, 4.5, '#e8d9ae');
    line(c, cx + dx - 26, cy - 2, cx + dx - 26, cy + 8, '#9aa2ae', 3); line(c, cx + dx + 26, cy - 2, cx + dx + 26, cy + 8, '#9aa2ae', 3);
    cup(c, cx + dx + (dx < 0 ? -34 : 34), cy - 8);
  }
  candle(c, cx - 30, cy - 26); candle(c, cx + 30, cy - 26);
  // centrepiece roses (DIFF roses)
  poly(c, [[cx - 11, cy - 6], [cx + 11, cy - 6], [cx + 6, cy - 30], [cx - 6, cy - 30]], PAL.teal, PAL.ink, 2);
  const rose = twin ? '#f2c94c' : PAL.red, rose2 = twin ? '#f7dc8a' : '#e88ca0';
  for (const [dx, dy, col] of [[-16, -44, rose], [0, -54, rose2], [16, -44, rose], [-8, -36, rose2], [9, -37, rose]]) {
    line(c, cx, cy - 28, cx + dx, cy + dy + 6, PAL.green, 2.5);
    circ(c, cx + dx, cy + dy, 8, col, PAL.ink, 1.5);
    c.beginPath(); c.arc(cx + dx, cy + dy, 4, 0.4, 4.4); c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 1.8; c.stroke();
  }
  ell(c, cx - 22, cy - 34, 9, 4.5, PAL.green, null, 0, -0.6); ell(c, cx + 22, cy - 34, 9, 4.5, PAL.green, null, 0, 0.6);
}
function breadStand(c, twin) {
  box(c, 356, 368, 62, 8, PAL.wood, PAL.ink, 2, 3);
  line(c, 364, 376, 360, 406, PAL.woodDk, 5); line(c, 410, 376, 414, 406, PAL.woodDk, 5);
  poly(c, [[360, 344], [414, 344], [406, 368], [368, 368]], '#a87c4f', PAL.ink, 2); // basket
  c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 2;
  for (let x = 368; x < 410; x += 10) { c.beginPath(); c.moveTo(x, 346); c.lineTo(x - 2, 366); c.stroke(); }
  const rolls = twin ? [[374, 338], [400, 338]] : [[370, 338], [387, 332], [404, 338]]; // DIFF bread
  for (const [x, y] of rolls) { ell(c, x, y, 13, 9, '#e0a458', PAL.ink, 2); line(c, x - 6, y - 3, x + 6, y - 3, '#b87a34', 2.5); }
  box(c, 364, 352, 46, 10, '#f4ecd8'); // cloth napkin over the rim
}
function trolley(c, twin) {
  box(c, 432, 378, 96, 10, '#c8ccd4', PAL.ink, 2, 3);
  box(c, 432, 416, 96, 8, '#aab0ba', PAL.ink, 2, 3);
  for (const x of [440, 520]) line(c, x, 378, x, 424, '#8a9099', 5);
  circ(c, 446, 432, 8, PAL.ink); circ(c, 514, 432, 8, PAL.ink);
  line(c, 528, 384, 540, 372, '#8a9099', 4);
  if (!twin) { // DIFF bottle
    box(c, 468, 330, 20, 48, '#2e5e46', PAL.ink, 2, 5);
    box(c, 474, 312, 8, 20, '#2e5e46', PAL.ink, 2, 2); box(c, 472, 306, 12, 8, PAL.brass, PAL.ink, 1.5, 2);
    box(c, 471, 346, 14, 18, PAL.paper, PAL.ink, 1, 1); star(c, 478, 355, 4.5, PAL.red);
  }
  // cake dome + glasses
  ell(c, 506, 376, 24, 6, '#c8ccd4', PAL.ink, 2);
  c.beginPath(); c.arc(506, 376, 22, Math.PI, 0); c.fillStyle = 'rgba(200,230,240,0.45)'; c.fill(); c.strokeStyle = PAL.ink; c.lineWidth = 2; c.stroke();
  box(c, 490, 362, 32, 13, '#e88ca0', PAL.ink, 1.5, 3); circ(c, 506, 358, 4, PAL.red, PAL.ink, 1);
  for (const x of [448, 462]) { poly(c, [[x - 6, 352], [x + 6, 352], [x + 2, 368], [x - 2, 368]], 'rgba(200,230,240,0.7)', PAL.ink, 1.5); line(c, x, 368, x, 378, PAL.ink, 2); }
  box(c, 444, 396, 30, 20, '#f4ecd8', PAL.ink, 1.5, 2); box(c, 482, 400, 34, 16, PAL.teal, PAL.ink, 1.5, 2);
}
