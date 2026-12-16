// engine.js — the rules of Lantern Harbour: difficulties, scoring, streaks,
// hints, stars and the saved campaign. No DOM in here; main.js drives it.

import { SCENES } from './scenes.js';

export const DIFFICULTIES = {
  gentle: { label: 'Gentle', hitBonus: 20, hints: 99, seconds: 360, missPenalty: 10 },
  classic: { label: 'Classic', hitBonus: 8, hints: 5, seconds: 300, missPenalty: 20 },
  sharp: { label: 'Sharp Eyes', hitBonus: 0, hints: 3, seconds: 240, missPenalty: 30 },
};

export const MODES = {
  relaxed: { label: 'Relaxed (no countdown)' },
  timer: { label: 'Timer race' },
};

const SAVE_KEY = 'lantern-harbour-v1';

export function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        stars: parsed.stars || {},
        best: parsed.best || {},
        unlocked: Math.max(1, parsed.unlocked || 1),
        difficulty: DIFFICULTIES[parsed.difficulty] ? parsed.difficulty : 'gentle',
        mode: MODES[parsed.mode] ? parsed.mode : 'relaxed',
        sound: parsed.sound !== false,
      };
    }
  } catch {
    // A fresh harbour if storage is unavailable.
  }
  return { stars: {}, best: {}, unlocked: 1, difficulty: 'gentle', mode: 'relaxed', sound: true };
}

export function storeSave(save) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch {
    // Playing on without saving beats crashing.
  }
}

export function totalStars(save) {
  return Object.values(save.stars).reduce((sum, n) => sum + n, 0);
}

export function starsFor(result) {
  if (!result.completed) return result.found >= Math.ceil(result.total / 2) ? 1 : 0;
  if (result.mistakes <= 2 && result.hintsUsed <= 1) return 3;
  if (result.mistakes <= 5 && result.hintsUsed <= 3) return 2;
  return 1;
}

export class Round {
  constructor(sceneIndex, difficultyKey, modeKey) {
    this.sceneIndex = sceneIndex;
    this.scene = SCENES[sceneIndex];
    this.difficultyKey = difficultyKey;
    this.difficulty = DIFFICULTIES[difficultyKey];
    this.modeKey = modeKey;
    this.found = new Set();
    this.mistakes = 0;
    this.hintsUsed = 0;
    this.hintsLeft = this.difficulty.hints;
    this.streak = 0;
    this.bestStreak = 0;
    this.score = 0;
    this.elapsed = 0;
    this.timeLeft = this.difficulty.seconds;
    this.over = false;
    this.completed = false;
    this.timedOut = false;
    this.hintDiff = null;
    this.hintUntil = 0;
    this.lastMiss = null;
    this.lastFoundAt = 0;
  }

  get total() {
    return this.scene.diffs.length;
  }

  get remaining() {
    return this.total - this.found.size;
  }

  hitRadius(diff) {
    return diff.r + this.difficulty.hitBonus;
  }

  /** Tap a panel ('left' or 'right') at logical (x, y). Returns the outcome. */
  tap(panel, x, y, now) {
    if (this.over) return { kind: 'over' };
    for (const diff of this.scene.diffs) {
      if (this.found.has(diff.id)) continue;
      const cx = panel === 'left' ? diff.lx : diff.rx;
      const cy = panel === 'left' ? diff.ly : diff.ry;
      const dist = Math.hypot(x - cx, y - cy);
      if (dist <= this.hitRadius(diff)) {
        this.found.add(diff.id);
        this.streak += 1;
        this.bestStreak = Math.max(this.bestStreak, this.streak);
        const streakBonus = Math.min(75, Math.max(0, this.streak - 2) * 25);
        this.score += 100 + streakBonus;
        this.lastFoundAt = now;
        if (this.hintDiff === diff.id) this.hintDiff = null;
        if (this.found.size === this.total) {
          this.over = true;
          this.completed = true;
          const timeBonus = this.modeKey === 'timer' ? Math.floor(this.timeLeft) * 2 : 0;
          this.score += timeBonus;
          return { kind: 'complete', diff, streakBonus, timeBonus };
        }
        return { kind: 'found', diff, streakBonus };
      }
    }
    this.mistakes += 1;
    this.streak = 0;
    this.score = Math.max(0, this.score - this.difficulty.missPenalty);
    this.lastMiss = { panel, x, y, at: now };
    return { kind: 'miss', penalty: this.difficulty.missPenalty };
  }

  useHint(now) {
    if (this.over) return null;
    if (this.hintsLeft <= 0) return null;
    const open = this.scene.diffs.filter((d) => !this.found.has(d.id));
    if (open.length === 0) return null;
    const diff = open[0];
    this.hintsLeft -= 1;
    this.hintsUsed += 1;
    this.score = Math.max(0, this.score - 30);
    this.hintDiff = diff.id;
    this.hintUntil = now + 4000;
    return diff;
  }

  tick(dtSeconds) {
    if (this.over) return;
    this.elapsed += dtSeconds;
    if (this.modeKey === 'timer') {
      this.timeLeft -= dtSeconds;
      if (this.timeLeft <= 0) {
        this.timeLeft = 0;
        this.over = true;
        this.timedOut = true;
      }
    }
  }

  result() {
    return {
      completed: this.completed,
      timedOut: this.timedOut,
      found: this.found.size,
      total: this.total,
      mistakes: this.mistakes,
      hintsUsed: this.hintsUsed,
      bestStreak: this.bestStreak,
      score: this.score,
      elapsed: this.elapsed,
    };
  }
}

export function recordResult(save, sceneIndex, round) {
  const result = round.result();
  const stars = starsFor(result);
  const previous = save.stars[sceneIndex] || 0;
  if (stars > previous) save.stars[sceneIndex] = stars;
  const best = save.best[sceneIndex] || 0;
  if (result.score > best) save.best[sceneIndex] = result.score;
  // Progress is never blocked: finishing a scene — or finding at least half
  // of it before the timer runs out — always opens the next stop.
  if (result.completed || result.found >= Math.ceil(result.total / 2)) {
    save.unlocked = Math.max(save.unlocked, Math.min(SCENES.length, sceneIndex + 2));
  }
  storeSave(save);
  return { result, stars, newStars: stars > previous };
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
