// Sleeper Car at Dusk (easy, 8 differences). One painter, two panels: `twin` flips only the
// eight designed toggles listed in differences.js, everything else is byte-for-byte the same art.
import { PAL } from './config.js';
import { box, circ, ell, line, poly, text, grad, glow, carriageShell, rug, clockFace, star, rivets, rr, sconce } from './draw.js';
import { rng } from './rng.js';

export function paintSleeper(c, twin) {
  carriageShell(c, '#274b5e', '#17303f');
  // wallpaper diamonds
  c.fillStyle = 'rgba(244,232,200,0.07)';
  for (let y = 24; y < 370; y += 34) for (let x = 20 + (y % 68 ? 17 : 0); x < 544; x += 34) {
    c.save(); c.translate(x, y); c.rotate(Math.PI / 4); c.fillRect(-3, -3, 6, 6); c.restore();
  }
  rug(c, 150, 392, 270, 40, '#5e2f3a', PAL.brass);
  windowView(c, twin);
  bunks(c, twin);
  luggageRack(c, twin);
  poster(c, twin);
  coats(c);
  washstand(c);
  sideTables(c, twin);
  slippers(c, twin);
  // ceiling lamp + hanging strap handles
  line(c, 272, 0, 272, 16, PAL.ink, 3); glow(c, 272, 26, 46);
  poly(c, [[252, 30], [292, 30], [282, 14], [262, 14]], PAL.brass, PAL.ink, 2);
  circ(c, 272, 31, 6, PAL.glow, PAL.ink, 1.5);
  for (const x of [70, 474]) { line(c, x, 0, x, 22, '#3a2a1c', 3); ell(c, x, 32, 9, 12, null, PAL.brass, 3); }
}
function windowView(c, twin) {
  const x = 198, y = 34, w = 164, h = 172;
  box(c, x - 8, y - 8, w + 16, h + 16, PAL.woodDk, PAL.brass, 3, 26);
  c.save(); rr(c, x, y, w, h, 20); c.clip();
  c.fillStyle = grad(c, x, y, w, h, [[0, '#3b3f74'], [0.55, '#a85a6b'], [1, '#e8975a']]); c.fillRect(x, y, w, h);
  const r = rng(41);
  for (let i = 0; i < 26; i++) circ(c, x + r() * w, y + r() * 70, 1.4, 'rgba(255,246,214,0.9)');
  if (!twin) { // DIFF moon
    glow(c, 322, 74, 34, 'rgba(255,240,190,0.5)');
    circ(c, 322, 74, 17, '#f7ead0', '#d9c491', 2);
    circ(c, 316, 68, 3.4, '#e3d0a4'); circ(c, 328, 80, 2.6, '#e3d0a4'); circ(c, 324, 64, 2, '#e3d0a4');
  }
  circ(c, 238, 150, 24, '#ffb35c'); glow(c, 238, 150, 52, 'rgba(255,170,90,0.45)');
  poly(c, [[x, 168], [x + 52, 128], [x + 96, 160], [x + 128, 138], [x + w, 166], [x + w, y + h], [x, y + h]], '#3d3358');
  poly(c, [[x, 188], [x + 66, 156], [x + 118, 184], [x + w, 164], [x + w, y + h], [x, y + h]], '#241d3d');
  for (const [bx, by] of [[226, 92], [248, 82], [262, 98]]) { // birds
    c.beginPath(); c.arc(bx - 6, by, 6, Math.PI * 1.15, Math.PI * 1.85); c.strokeStyle = '#241d3d'; c.lineWidth = 2.4; c.stroke();
    c.beginPath(); c.arc(bx + 6, by, 6, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
  }
  c.restore();
  line(c, x + w / 2, y, x + w / 2, y + h, PAL.woodDk, 6);
  line(c, x, y + h / 2, x + w, y + h / 2, PAL.woodDk, 5);
  // curtains tied back
  for (const s of [0, 1]) {
    const cx = s ? x + w - 4 : x + 4;
    poly(c, [[cx, y - 4], [cx + (s ? -30 : 30), y + 10], [cx + (s ? -14 : 14), y + 96], [cx + (s ? -34 : 34), y + h + 6], [cx, y + h + 6]], '#7a2f3d', PAL.ink, 2);
    line(c, cx + (s ? -12 : 12), y + 96, cx + (s ? -20 : 20), y + 96, PAL.brass, 5);
  }
  box(c, x - 14, y + h + 8, w + 28, 10, PAL.wood, PAL.ink, 2, 3);
  // little plant + mug on the sill
  box(c, 214, 196, 20, 16, '#a85a3a', PAL.ink, 2, 3);
  for (let i = -2; i <= 2; i++) ell(c, 224 + i * 6, 188 - Math.abs(i) * -2, 5, 11, PAL.green, null, 0, i * 0.5);
  box(c, 330, 198, 16, 14, PAL.teal, PAL.ink, 2, 3); ell(c, 349, 205, 5, 6, null, PAL.teal, 3);
}
function bunks(c, twin) {
  for (const [top, blanketCol] of [[118, twin ? PAL.teal : PAL.red], [278, '#33526e']]) { // DIFF blanket (top)
    box(c, 14, top - 34, 172, 118, '#12222e', PAL.woodDk, 3, 8);           // alcove
    box(c, 22, top + 26, 156, 20, PAL.cream, PAL.ink, 2, 6);              // mattress
    box(c, 66, top + 8, 112, 38, blanketCol, PAL.ink, 2, 8);              // blanket
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2;
    for (let x = 80; x < 172; x += 18) { c.beginPath(); c.moveTo(x, top + 12); c.lineTo(x, top + 42); c.stroke(); }
    box(c, 28, top + 12, 42, 26, '#fdf6e0', PAL.ink, 2, 9);               // pillow
    line(c, 34, top + 25, 64, top + 25, 'rgba(0,0,0,0.18)', 2);
    box(c, 14, top + 46, 172, 10, PAL.wood, PAL.ink, 2, 3);               // bunk board
    rivets(c, 30, top + 51, 140, 6);
    // reading lamp
    glow(c, 164, top - 14, 30); line(c, 176, top - 26, 166, top - 16, PAL.brass, 3);
    poly(c, [[154, top - 8], [176, top - 8], [170, top - 22], [160, top - 22]], PAL.brass, PAL.ink, 2);
    // curtain bunched at the side
    for (let i = 0; i < 4; i++) ell(c, 24 + i * 5, top - 2, 6, 44, i % 2 ? '#6d2a38' : '#84384a', null, 0);
  }
  // ladder
  line(c, 158, 164, 158, 300, PAL.brass, 4); line(c, 178, 164, 178, 300, PAL.brass, 4);
  for (let y = 182; y < 300; y += 24) line(c, 158, y, 178, y, PAL.brass, 3.5);
  // book + spectacles on lower bunk
  box(c, 138, 312, 30, 9, PAL.plum, PAL.ink, 2, 2); box(c, 141, 309, 26, 5, PAL.paper, PAL.ink, 1, 1);
  circ(c, 52, 268, 7, null, PAL.brass, 2); circ(c, 68, 268, 7, null, PAL.brass, 2); line(c, 59, 268, 61, 268, PAL.brass, 2);
  if (!twin) cat(c, 118, 322); // DIFF cat
  else { ell(c, 118, 332, 34, 7, 'rgba(0,0,0,0.18)'); } // warm dent where the cat was
}
function cat(c, x, y) {
  ell(c, x, y + 8, 36, 17, '#e08a3c', PAL.ink, 2);                        // curled body
  circ(c, x - 26, y - 2, 15, '#eda355', PAL.ink, 2);                      // head
  poly(c, [[x - 38, y - 12], [x - 34, y - 26], [x - 24, y - 15]], '#eda355', PAL.ink, 2);
  poly(c, [[x - 22, y - 15], [x - 14, y - 27], [x - 10, y - 12]], '#eda355', PAL.ink, 2);
  c.strokeStyle = '#b8641f'; c.lineWidth = 3;
  for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(x - 4 + i * 12, y + 8, 12, Math.PI * 1.1, Math.PI * 1.7); c.stroke(); }
  c.beginPath(); c.arc(x + 30, y + 12, 16, Math.PI * 0.9, Math.PI * 1.9); c.strokeStyle = '#e08a3c'; c.lineWidth = 7; c.stroke();
  line(c, x - 32, y - 2, x - 24, y - 2, PAL.ink, 2.4);                    // closed eye
  text(c, 'z', x - 44, y - 30, 15, PAL.cream); text(c, 'z', x - 54, y - 44, 11, 'rgba(244,232,200,0.7)');
}
function luggageRack(c, twin) {
  box(c, 384, 98, 144, 8, PAL.brass, PAL.ink, 2, 3);
  for (let x = 392; x < 524; x += 16) line(c, x, 106, x, 118, PAL.brass, 2.5);
  const top = twin ? '#6d3a8e' : '#2e6b4f'; // DIFF case
  box(c, 414, 50, 76, 48, top, PAL.ink, 2.5, 7);
  box(c, 414, 68, 76, 9, 'rgba(0,0,0,0.25)'); line(c, 436, 50, 436, 98, PAL.brass, 4); line(c, 468, 50, 468, 98, PAL.brass, 4);
  box(c, 442, 40, 20, 10, null, PAL.woodDk, 3, 4);
  box(c, 492, 66, 36, 32, '#a85a3a', PAL.ink, 2, 6); line(c, 510, 66, 510, 98, PAL.ink, 3);
  star(c, 504, 80, 6, PAL.cream);
  box(c, 386, 72, 26, 26, '#33526e', PAL.ink, 2, 5); circ(c, 399, 85, 7, PAL.brass, PAL.ink, 1.5); // hatbox
}
function poster(c, twin) {
  box(c, 446, 108, 64, 88, PAL.paper, PAL.woodDk, 4, 3);
  box(c, 452, 114, 52, 56, grad(c, 452, 114, 52, 56, [[0, '#2b3a67'], [1, '#7a4a6b']]), null, 0, 2);
  if (twin) { circ(c, 478, 140, 13, '#f7ead0'); circ(c, 486, 135, 11, '#4a4066'); } // DIFF poster
  else { circ(c, 478, 140, 13, '#ffb35c', '#e07f2e', 2); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; line(c, 478 + Math.cos(a) * 16, 140 + Math.sin(a) * 16, 478 + Math.cos(a) * 21, 140 + Math.sin(a) * 21, '#ffb35c', 3); } }
  poly(c, [[452, 170], [470, 152], [486, 166], [504, 156], [504, 170]], '#241d3d');
  text(c, 'NIGHT', 478, 180, 11, PAL.ink); text(c, 'EXPRESS', 478, 191, 9, PAL.red);
}
function coats(c) {
  line(c, 384, 132, 436, 132, PAL.brass, 4);
  for (const [x, col] of [[392, '#33526e'], [416, '#7a2f3d']]) {
    circ(c, x + 8, 132, 3.5, PAL.brass);
    poly(c, [[x, 140], [x + 16, 140], [x + 20, 216], [x - 4, 216]], col, PAL.ink, 2);
    line(c, x + 8, 146, x + 8, 210, 'rgba(0,0,0,0.3)', 2);
    for (let y = 158; y < 206; y += 16) circ(c, x + 8, y, 2.2, PAL.brass);
  }
  // scarf + flat cap on hooks
  poly(c, [[428, 140], [438, 140], [436, 196], [426, 190]], PAL.teal, PAL.ink, 2);
  for (let y = 152; y < 190; y += 12) line(c, 427, y, 437, y, PAL.cream, 2.5);
  ell(c, 404, 238, 20, 8, '#5e4a2f', PAL.ink, 2); box(c, 390, 224, 28, 12, '#6d5836', PAL.ink, 2, 6);
}
function sideTables(c, twin) {
  // folding table with alarm clock + book stack
  box(c, 368, 330, 80, 9, PAL.wood, PAL.ink, 2, 3);
  line(c, 378, 339, 372, 378, PAL.woodDk, 5); line(c, 438, 339, 444, 378, PAL.woodDk, 5);
  circ(c, 392, 278, 7, PAL.brass, PAL.ink, 2); circ(c, 420, 278, 7, PAL.brass, PAL.ink, 2); // bells
  clockFace(c, 406, 302, 25, twin ? 6 : 9, twin ? 30 : 0); // DIFF clock
  line(c, 392, 324, 386, 332, PAL.ink, 3); line(c, 420, 324, 426, 332, PAL.ink, 3);
  box(c, 368, 316, 26, 7, PAL.red, PAL.ink, 1.5, 2); box(c, 371, 309, 22, 7, PAL.teal, PAL.ink, 1.5, 2);
  // tea table
  box(c, 438, 356, 90, 9, PAL.wood, PAL.ink, 2, 3);
  line(c, 448, 365, 444, 392, PAL.woodDk, 5); line(c, 518, 365, 522, 392, PAL.woodDk, 5);
  ell(c, 470, 338, 24, 18, '#8e3b46', PAL.ink, 2.5);                       // teapot
  poly(c, [[448, 334], [434, 322], [446, 346]], '#8e3b46', PAL.ink, 2);
  c.beginPath(); c.arc(496, 336, 11, -1.2, 1.2); c.strokeStyle = PAL.ink; c.lineWidth = 4; c.stroke();
  circ(c, 470, 319, 5, PAL.brass, PAL.ink, 1.5);
  if (!twin) { // DIFF teapot steam
    c.strokeStyle = 'rgba(244,240,220,0.85)'; c.lineWidth = 3; c.lineCap = 'round';
    for (const dx of [-8, 4]) { c.beginPath(); c.moveTo(438 + dx, 318); c.bezierCurveTo(430 + dx, 306, 446 + dx, 300, 438 + dx, 288); c.stroke(); }
  }
  ell(c, 508, 350, 13, 5, PAL.cream, PAL.ink, 1.5); box(c, 500, 338, 16, 12, PAL.cream, PAL.ink, 2, 3);
  // suitcase on the floor
  box(c, 452, 396, 66, 34, '#7a5138', PAL.ink, 2.5, 6);
  line(c, 474, 396, 474, 430, PAL.ink, 4); line(c, 496, 396, 496, 430, PAL.ink, 4);
  box(c, 478, 388, 16, 9, null, PAL.woodDk, 3, 4); star(c, 463, 412, 6, PAL.brassHi);
}
function washstand(c) {
  // fold-down washstand under the window: mirror, basin, towel, ewer — fills the centre wall
  sconce(c, 214, 252); sconce(c, 330, 252);
  ell(c, 272, 262, 34, 44, '#b9d2dc', PAL.brass, 5);
  ell(c, 260, 246, 10, 22, 'rgba(255,255,255,0.5)', null, 0, 0.4);
  circ(c, 272, 214, 5, PAL.brass, PAL.ink, 1.5);
  box(c, 222, 322, 100, 10, PAL.wood, PAL.ink, 2, 3);
  line(c, 232, 332, 228, 372, PAL.woodDk, 5); line(c, 312, 332, 316, 372, PAL.woodDk, 5);
  ell(c, 258, 318, 30, 10, '#fdf6e0', PAL.ink, 2); ell(c, 258, 316, 21, 6, '#a9c8d4');
  poly(c, [[296, 322], [300, 296], [308, 288], [316, 296], [320, 322]], '#8fb6c9', PAL.ink, 2);
  line(c, 322, 300, 330, 308, PAL.ink, 3);
  line(c, 204, 300, 204, 344, PAL.brass, 3.5);
  box(c, 192, 302, 24, 40, '#f4ecd8', PAL.ink, 2, 3);
  line(c, 192, 332, 216, 332, PAL.teal, 4); line(c, 192, 338, 216, 338, PAL.teal, 3);
  box(c, 332, 306, 20, 36, '#e8d9ae', PAL.ink, 2, 3); // hanging washcloth
  line(c, 332, 318, 352, 318, PAL.red, 3);
  // boots under the stand
  for (const x of [240, 272]) {
    box(c, x, 352, 16, 22, '#3a2a1c', PAL.ink, 2, 3);
    ell(c, x + 12, 374, 15, 6, '#3a2a1c', PAL.ink, 2);
  }
}
function slippers(c, twin) {
  const one = x => { ell(c, x, 410, 20, 9, '#b83a32', PAL.ink, 2); ell(c, x - 8, 404, 11, 8, '#d95a4e', PAL.ink, 2); circ(c, x - 8, 400, 4, PAL.cream); };
  one(238); if (!twin) one(268); // DIFF slipper
  // folded newspaper + water carafe by the rug
  box(c, 300, 402, 44, 26, PAL.paper, PAL.ink, 2, 2);
  text(c, 'DAILY', 322, 410, 10, PAL.ink); line(c, 306, 418, 338, 418, '#999', 2); line(c, 306, 423, 332, 423, '#999', 2);
  poly(c, [[196, 430], [200, 402], [208, 394], [216, 402], [220, 430]], 'rgba(170,210,225,0.75)', PAL.ink, 2);
  ell(c, 208, 418, 9, 10, 'rgba(90,150,190,0.7)');
}
