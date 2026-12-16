// levels.js — difficulty recipes, seeded difference picking, hit testing,
// and the star rating. Pure logic, no DOM, so the test suite can import it.

export const DIFFICULTIES = {
  easy:   { key: 'easy',   label: 'Easy',   count: 5,  quotas: { 1: 3, 2: 2, 3: 0 }, par: 90,  hints: 3 },
  normal: { key: 'normal', label: 'Normal', count: 7,  quotas: { 1: 2, 2: 3, 3: 2 }, par: 150, hints: 3 },
  hard:   { key: 'hard',   label: 'Hard',   count: 10, quotas: { 1: 2, 2: 4, 3: 4 }, par: 240, hints: 2 },
};

export const MAX_MISTAKES = 3;

// mulberry32: tiny deterministic PRNG, same seed → same level everywhere.
export function rng(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled(items, rand) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Pick exactly `quotas[tier]` differences from each subtlety tier.
export function pickDifferences(pool, difficultyKey, seed) {
  const recipe = DIFFICULTIES[difficultyKey];
  const rand = rng(seed);
  const picked = [];
  for (const tier of [1, 2, 3]) {
    const want = recipe.quotas[tier];
    if (!want) continue;
    const inTier = pool.filter((d) => d.tier === tier);
    picked.push(...shuffled(inTier, rand).slice(0, want));
  }
  return picked;
}

// Which unfound difference (if any) does a click at (x, y) land on?
// The nearest centre wins when markers overlap.
export function hitTest(differences, foundIds, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const d of differences) {
    if (foundIds.has(d.id)) continue;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) {
      best = d;
      bestDist = dist;
    }
  }
  return best;
}

// 1–3 stars from time against par, mistakes and hints spent.
export function starRating({ seconds, par, mistakes, hintsUsed }) {
  let score = 3;
  if (seconds > par) score -= 1;
  if (seconds > par * 1.8) score -= 1;
  if (mistakes >= 2) score -= 1;
  if (hintsUsed >= 2) score -= 1;
  return Math.max(1, Math.min(3, score));
}

export function formatTime(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
