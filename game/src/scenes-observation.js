// Observation Car (hard, 12 differences). Panoramic glass, a telescope, a chess game mid-thought.
// `twin` flips only the twelve designed toggles; the star field itself never moves.
import { PAL } from './config.js';
import { box, circ, ell, line, poly, text, grad, glow, carriageShell, rug, star, rivets, rr } from './draw.js';
import { rng } from './rng.js';

export function paintObservation(c, twin) {
  carriageShell(c, '#2c3550', '#1a2138', 386);
  rug(c, 130, 398, 300, 36, '#274b5e', PAL.brass);
  panorama(c, twin);
  routeMap(c, twin);
  for (const x of [88, 456]) lantern(c, x, twin && x === 88); // DIFF lantern (left)
  telescope(c, twin);
  armchair(c, 182, 372, twin, true);   // DIFF cushion on this one
  chessTable(c, twin);
  gramophone(c, twin);
  globe(c, twin);
  bookshelf(c, twin);
  palm(c, twin);
  // side table with star atlas + cocoa, between telescope and armchair
  box(c, 196, 300, 44, 8, PAL.wood, PAL.ink, 2, 3);
  line(c, 204, 308, 200, 336, PAL.woodDk, 5); line(c, 232, 308, 236, 336, PAL.woodDk, 5);
  box(c, 200, 286, 30, 14, '#33526e', PAL.ink, 2, 2); star(c, 215, 293, 5, PAL.brassHi);
  box(c, 234, 288, 13, 12, PAL.red, PAL.ink, 2, 3);
  c.strokeStyle = 'rgba(244,240,220,0.8)'; c.lineWidth = 2.5;
  c.beginPath(); c.moveTo(240, 284); c.bezierCurveTo(234, 276, 246, 272, 240, 264); c.stroke();
  // brass rail + hanging straps
  line(c, 0, 232, 544, 232, PAL.brass, 3); rivets(c, 16, 232, 512, 18);
  for (const x of [150, 394]) { line(c, x, 0, x, 18, '#3a2a1c', 3); ell(c, x, 27, 8, 11, null, PAL.brass, 3); }
}
function panorama(c, twin) {
  const x = 18, y = 30, w = 508, h = 186;
  box(c, x - 6, y - 6, w + 12, h + 12, PAL.woodDk, PAL.brass, 3, 22);
  c.save(); rr(c, x, y, w, h, 16); c.clip();
  c.fillStyle = grad(c, x, y, w, h, [[0, '#0e1730'], [0.6, '#23345e'], [1, '#3d4a78']]); c.fillRect(x, y, w, h);
  const r = rng(97);
  for (let i = 0; i < 110; i++) {
    const sx = x + r() * w, sy = y + r() * 120, sr = r() * 1.6 + 0.5;
    circ(c, sx, sy, sr, `rgba(255,246,214,${0.45 + r() * 0.55})`);
  }
  if (!twin) { glow(c, 118, 66, 26, 'rgba(255,246,214,0.55)'); star(c, 118, 66, 11, '#fff6d6'); } // DIFF star
  star(c, 420, 58, 7, '#ffeeb8'); star(c, 250, 48, 6, '#ffeeb8');
  circ(c, 478, 66, 15, '#f7ead0', '#d9c491', 2); circ(c, 472, 60, 3, '#e3d0a4'); circ(c, 484, 72, 2.4, '#e3d0a4');
  // mountains; the tall peak keeps its snowcap only on the real train (DIFF snow)
  poly(c, [[x, 190], [110, 118], [190, 178], [270, 104], [350, 176], [430, 126], [x + w, 182], [x + w, y + h], [x, y + h]], '#2a3352');
  poly(c, [[322, 138], [342, 112], [364, 140], [352, 134], [342, 144], [332, 133]], twin ? '#2a3352' : '#eef2f8');
  poly(c, [[92, 134], [110, 118], [128, 136], [118, 130], [109, 139], [100, 129]], '#dfe7f2');
  poly(c, [[x, 216], [140, 168], [300, 206], [430, 172], [x + w, 200], [x + w, y + h], [x, y + h]], '#161e33');
  // pine silhouettes + a distant lit station
  const r2 = rng(53);
  for (let i = 0; i < 16; i++) {
    const px = x + 14 + r2() * (w - 28), ph = 16 + r2() * 16, py = y + h - 4;
    poly(c, [[px - 7, py], [px, py - ph], [px + 7, py]], '#0d1424');
  }
  box(c, 196, 188, 44, 24, '#101828'); poly(c, [[192, 188], [218, 174], [244, 188]], '#0d1424');
  for (const wx of [204, 218, 232]) box(c, wx, 196, 7, 9, '#ffd98a');
  // signal gantry (DIFF signal)
  line(c, 454, 216, 454, 132, '#0d1424', 6); line(c, 430, 136, 478, 136, '#0d1424', 5);
  box(c, 442, 140, 24, 34, '#101828', PAL.brass, 2, 4);
  circ(c, 454, 150, 7, twin ? '#ff5a4e' : '#3a2a2a', PAL.ink, 1.5);
  circ(c, 454, 166, 7, twin ? '#24382c' : '#57d977', PAL.ink, 1.5);
  if (!twin) glow(c, 454, 166, 20, 'rgba(87,217,119,0.5)'); else glow(c, 454, 150, 20, 'rgba(255,90,78,0.5)');
  c.restore();
  for (const mx of [145, 272, 399]) line(c, mx, y, mx, y + h, PAL.woodDk, 7);
  line(c, x, y + h, x + w, y + h, PAL.woodDk, 6);
}
function routeMap(c, twin) {
  box(c, 226, 168, 92, 56, PAL.paper, PAL.woodDk, 4, 4);
  text(c, 'ROUTE', 272, 178, 10, PAL.ink);
  const pts = [[238, 208], [256, 192], [272, 202], [290, 188], [306, 200]];
  c.beginPath(); pts.forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py));
  c.strokeStyle = PAL.red; c.lineWidth = 2.5; c.setLineDash([5, 3]); c.stroke(); c.setLineDash([]);
  pts.forEach(([px, py], i) => { if (!(twin && i === 2)) circ(c, px, py, 4, '#fff', PAL.red, 2.5); }); // DIFF map
  text(c, 'No.9', 272, 216, 9, '#6b5a3a');
}
function lantern(c, x, dark) {
  line(c, x, 0, x, 18, PAL.ink, 3);
  if (!dark) glow(c, x, 42, 44);
  box(c, x - 13, 20, 26, 40, dark ? 'rgba(90,80,60,0.85)' : 'rgba(255,201,110,0.9)', PAL.ink, 2.5, 7);
  line(c, x - 13, 33, x + 13, 33, PAL.ink, 2); line(c, x - 13, 47, x + 13, 47, PAL.ink, 2);
  poly(c, [[x - 16, 20], [x + 16, 20], [x + 8, 10], [x - 8, 10]], PAL.brass, PAL.ink, 2);
  circ(c, x, 64, 4, PAL.brass, PAL.ink, 1.5);
}
function telescope(c, twin) {
  // tripod + brass tube aimed at the glass; the lens glass changes colour (DIFF scope)
  line(c, 104, 316, 74, 392, PAL.woodDk, 6); line(c, 112, 316, 112, 394, PAL.woodDk, 6); line(c, 120, 316, 150, 392, PAL.woodDk, 6);
  circ(c, 112, 312, 9, PAL.brass, PAL.ink, 2);
  c.save(); c.translate(112, 306); c.rotate(-0.62);
  box(c, -14, -13, 96, 26, PAL.brass, PAL.ink, 2.5, 8);
  box(c, 30, -15, 12, 30, '#8a6a2f', PAL.ink, 2, 3); box(c, 62, -14, 10, 28, '#8a6a2f', PAL.ink, 2, 3);
  ell(c, 84, 0, 7, 12, twin ? '#9b6dd6' : '#7fc4d8', PAL.ink, 2.5);
  box(c, -30, -7, 18, 14, '#5e4a2f', PAL.ink, 2, 4); circ(c, -34, 0, 6, PAL.ink);
  c.restore();
  // star chart + stool
  box(c, 36, 250, 52, 40, PAL.paper, PAL.woodDk, 3, 3);
  const r = rng(31);
  for (let i = 0; i < 14; i++) circ(c, 42 + r() * 40, 256 + r() * 28, 1.6, PAL.ink);
  line(c, 46, 280, 60, 264, PAL.red, 1.8); line(c, 60, 264, 76, 272, PAL.red, 1.8);
  ell(c, 150, 386, 24, 8, '#7a2f3d', PAL.ink, 2); line(c, 138, 392, 134, 412, PAL.woodDk, 5); line(c, 162, 392, 166, 412, PAL.woodDk, 5);
}
function armchair(c, cx, cy, twin, striped) {
  box(c, cx - 42, cy - 78, 84, 84, '#5e3a4a', PAL.ink, 2.5, 16);          // back
  box(c, cx - 32, cy - 68, 64, 62, '#6d4658', PAL.ink, 2, 12);
  for (let i = -1; i <= 1; i++) circ(c, cx + i * 20, cy - 38, 3, PAL.brassHi);
  box(c, cx - 48, cy - 34, 22, 52, '#5e3a4a', PAL.ink, 2.5, 10);          // arms
  box(c, cx + 26, cy - 34, 22, 52, '#5e3a4a', PAL.ink, 2.5, 10);
  box(c, cx - 34, cy - 12, 68, 30, '#7a5468', PAL.ink, 2, 8);             // seat
  // cushion: stripes only on the real train's left chair (DIFF cushion)
  box(c, cx - 20, cy - 30, 40, 26, '#c9a24b', PAL.ink, 2, 7);
  if (!striped || !twin) { c.strokeStyle = '#8e3b46'; c.lineWidth = 4; for (let x = cx - 12; x <= cx + 12; x += 12) { c.beginPath(); c.moveTo(x, cy - 28); c.lineTo(x, cy - 6); c.stroke(); } }
  line(c, cx - 34, cy + 18, cx - 38, cy + 40, PAL.woodDk, 6); line(c, cx + 34, cy + 18, cx + 38, cy + 40, PAL.woodDk, 6);
}
function chessTable(c, twin) {
  const cx = 272, cy = 368;
  poly(c, [[cx - 52, cy], [cx + 52, cy], [cx + 42, cy + 34], [cx - 42, cy + 34]], PAL.wood, PAL.ink, 2);
  line(c, cx - 30, cy + 34, cx - 34, cy + 58, PAL.woodDk, 6); line(c, cx + 30, cy + 34, cx + 34, cy + 58, PAL.woodDk, 6);
  // board in perspective: 4x4 visible squares are enough to read as chess
  for (let row = 0; row < 4; row++) for (let col = 0; col < 8; col++) {
    const bx = cx - 48 + col * 12 + row * 2.5, by = cy - 22 + row * 7;
    poly(c, [[bx, by], [bx + 12, by], [bx + 10, by + 7], [bx - 2, by + 7]], (row + col) % 2 ? '#4a2f20' : '#efe3c2');
  }
  const piece = (x, y, col, tall) => {
    ell(c, x, y, 7, 3.5, col, PAL.ink, 1.5);
    poly(c, [[x - 4, y], [x + 4, y], [x + 2.5, y - tall], [x - 2.5, y - tall]], col, PAL.ink, 1.5);
    circ(c, x, y - tall - 3, 3.6, col, PAL.ink, 1.5);
  };
  piece(cx - 36, cy - 8, '#f4e8c8', 12); piece(cx - 12, cy - 14, '#2e2a33', 12);
  piece(cx + 24, cy - 10, '#f4e8c8', 12); piece(cx + 38, cy - 16, '#2e2a33', 15);
  if (!twin) { // DIFF queen: tall white piece with a crown, centre board
    piece(cx, cy - 12, '#fdf6e0', 20);
    for (let i = -1; i <= 1; i++) circ(c, cx + i * 5, cy - 38, 2.6, PAL.brass, PAL.ink, 1);
  }
  // captured pieces + score sheet beside the board
  piece(cx - 62, cy + 16, '#2e2a33', 10); piece(cx + 62, cy + 16, '#f4e8c8', 10);
  box(c, cx + 44, cy + 24, 30, 20, PAL.paper, PAL.ink, 1.5, 2);
  line(c, cx + 49, cy + 31, cx + 69, cy + 31, '#999', 1.8); line(c, cx + 49, cy + 37, cx + 65, cy + 37, '#999', 1.8);
}
function gramophone(c, twin) {
  const x = 366, y = 360;
  box(c, x - 34, y, 68, 40, PAL.wood, PAL.ink, 2.5, 5);                  // cabinet
  box(c, x - 26, y + 8, 52, 24, '#5e3d28', PAL.ink, 2, 3);
  rivets(c, x - 24, y + 36, 48, 5);
  ell(c, x - 6, y - 4, 26, 8, '#1c1c22', PAL.ink, 2);                     // record
  ell(c, x - 6, y - 4, 9, 3.5, PAL.red);
  line(c, x + 24, y - 2, x + 8, y - 12, PAL.brass, 3.5);                  // tonearm
  // horn: brass on the real train, crimson on the twin (DIFF horn)
  const horn = twin ? '#a62b3a' : PAL.brass;
  poly(c, [[x + 2, y - 34], [x + 44, y - 78], [x + 58, y - 44], [x + 16, y - 16]], horn, PAL.ink, 2.5);
  ell(c, x + 51, y - 61, 12, 20, twin ? '#7d1f2c' : '#a87f33', PAL.ink, 2.5, 0.5);
  c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 2;
  for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x + 12 + i * 12, y - 28 - i * 10); c.lineTo(x + 24 + i * 12, y - 16 - i * 8); c.stroke(); }
  circ(c, x + 40, y + 20, 7, null, PAL.brass, 3);                         // crank
  line(c, x + 34, y + 20, x + 40, y + 20, PAL.brass, 3);
}
function globe(c, twin) {
  const x = 448, y = 292;
  line(c, x, y + 34, x, y + 62, PAL.woodDk, 6);
  poly(c, [[x - 24, y + 74], [x + 24, y + 74], [x + 14, y + 60], [x - 14, y + 60]], PAL.wood, PAL.ink, 2);
  c.beginPath(); c.arc(x, y, 40, Math.PI * 0.72, Math.PI * 1.62); c.strokeStyle = PAL.brass; c.lineWidth = 4; c.stroke();
  circ(c, x, y, 34, '#3a6b8e', PAL.ink, 2.5);
  const land = twin ? '#c9853c' : '#4f9e6b'; // DIFF globe
  ell(c, x - 14, y - 12, 15, 10, land, null, 0, -0.4);
  ell(c, x + 12, y + 4, 12, 15, land, null, 0, 0.3);
  ell(c, x - 4, y + 20, 10, 7, land, null, 0, 0.2);
  ell(c, x + 20, y - 18, 8, 6, land);
  c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1.5;
  for (const k of [-0.55, 0, 0.55]) { c.beginPath(); c.ellipse(x, y, Math.abs(k) * 34 + 4, 34, 0, 0, Math.PI * 2); c.stroke(); }
  ell(c, x, y - 34, 16, 5, '#eef2f8');
}
function bookshelf(c, twin) {
  const x = 462, y = 196, w = 68;
  box(c, x, y, w, 150, PAL.woodDk, PAL.ink, 2.5, 4);
  const cols = ['#b83a32', '#33526e', '#2e6b4f', '#c9a24b', '#6d3a5e', '#1f7a72'];
  for (let shelf = 0; shelf < 3; shelf++) {
    const sy = y + 12 + shelf * 48;
    box(c, x + 5, sy + 34, w - 10, 6, PAL.wood, PAL.ink, 1.5, 2);
    let bx = x + 8;
    for (let i = 0; i < 6; i++) {
      const bw = 8 + ((i * 7 + shelf * 3) % 4), bh = 26 + ((i * 5 + shelf) % 8);
      const isRed = shelf === 0 && i === 3; // DIFF book: the red one, top shelf (494,238 area)
      if (!(twin && isRed)) {
        box(c, bx, sy + 34 - bh, bw, bh, isRed ? '#d63a2e' : cols[(i + shelf * 2) % cols.length], PAL.ink, 1.2, 1);
        line(c, bx + 2, sy + 34 - bh + 6, bx + bw - 2, sy + 34 - bh + 6, PAL.brassHi, 2);
      }
      bx += bw + 2;
    }
  }
  // reading glasses + bookmark ribbon on the middle shelf edge
  circ(c, x + 18, y + 104, 6, null, PAL.brass, 2); circ(c, x + 32, y + 104, 6, null, PAL.brass, 2);
  poly(c, [[x + 52, y + 58], [x + 58, y + 58], [x + 58, y + 84], [x + 55, y + 78], [x + 52, y + 84]], PAL.red, PAL.ink, 1.2);
}
function palm(c, twin) {
  const x = 58;
  poly(c, [[x - 24, 392], [x + 24, 392], [x + 17, 430], [x - 17, 430]], twin ? '#33526e' : '#a85a3a', PAL.ink, 2.5); // DIFF palm pot
  box(c, x - 26, 384, 52, 12, twin ? '#274058' : '#8e4a2e', PAL.ink, 2, 3);
  line(c, x, 386, x, 340, '#4a5e35', 6);
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.42;
    const ex = x + Math.cos(a) * 52, ey = 340 + Math.sin(a) * 44 + 14;
    c.beginPath(); c.moveTo(x, 342); c.quadraticCurveTo(x + Math.cos(a) * 34, 330 + Math.sin(a) * 30, ex, ey);
    c.strokeStyle = i % 2 ? '#2e6b4f' : '#3f8262'; c.lineWidth = 6; c.lineCap = 'round'; c.stroke();
    for (let t = 0.35; t < 1; t += 0.16) {
      const px = x + Math.cos(a) * 52 * t, py = 342 + (ey - 342) * t;
      line(c, px, py, px + 7, py + 9, '#2e6b4f', 2); line(c, px, py, px - 7, py + 9, '#2e6b4f', 2);
    }
  }
}
