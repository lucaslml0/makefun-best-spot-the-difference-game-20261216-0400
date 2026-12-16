// Tiny seeded PRNG so decorative scatter (stars, rivets, grain) is identical on both panels
// and in every screenshot. Same seed in, same picture out — the twin only differs where designed.
export function rng(seed) {
  let s = (seed >>> 0) || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export const pick = (r, arr) => arr[Math.floor(r() * arr.length) % arr.length];
export const range = (r, lo, hi) => lo + r() * (hi - lo);
