// The Twin Night Trains — shared constants: stage size, panel geometry, palette, carriage list.
// Everything is drawn on one 1280x720 logical canvas; CSS scales it to the window.
export const W = 1280, H = 720;
export const SW = 544, SH = 442;                 // scene picture size inside each panel
export const PANEL_Y = 66, PANEL_H = 486;
export const PANELS = [
  { x: 14,  label: 'TRAIN No.9',  sub: 'the real carriage' },
  { x: 706, label: 'ITS TWIN',    sub: 'someone tampered here' },
];
export const sceneOrigin = i => ({ x: PANELS[i].x + 8, y: PANEL_Y + 36 });
export const PAL = {
  ink: '#10182b', night: '#16233f', deep: '#0c1220', brass: '#c9a24b', brassHi: '#f0d488',
  cream: '#f4e8c8', paper: '#efe3c2', red: '#b83a32', teal: '#1f7a72', wood: '#6b4630',
  woodDk: '#4a2f20', green: '#2e6b4f', plum: '#6d3a5e', sky1: '#2b3a67', sky2: '#7a4a6b',
  glow: '#ffd98a', good: '#57d977', bad: '#ff5a4e',
};
export const CARRIAGES = [
  { id: 'sleeper',     name: 'Sleeper Car at Dusk', diff: 'EASY',   seconds: 240, blurb: 'Bunks, a cat, and a moon that may not be there.' },
  { id: 'dining',      name: 'Dining Car',          diff: 'MEDIUM', seconds: 300, blurb: 'Candles, menus and one cup too many.' },
  { id: 'observation', name: 'Observation Car',     diff: 'HARD',   seconds: 360, blurb: 'Stars, signals and a chess queen gone walkabout.' },
];
export const RULES = { wrongSeconds: 5, hintSeconds: 10, hintCost: 150, hintsPerSet: 3, basePoints: 200, comboWindow: 12 };
