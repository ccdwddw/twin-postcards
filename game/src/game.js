// game.js — Twin Postcards state, rendering and click handling.
// Both panels paint the same scene; the right one activates the picked
// differences. Found rings, hint pulses, wrong-click crosses, sparkles
// and the magnifier lens are drawn over the painting each frame.

import { SCENES, sceneByKey } from './scenes.js';
import { DIFFICULTIES, MAX_MISTAKES, pickDifferences, hitTest, starRating, formatTime } from './levels.js';
import { sfx } from './audio.js';

export const PANEL_W = 560;
export const PANEL_H = 420;
const SCALE = 2; // canvas backing store is 1120x840 for crisp screenshots

export class TwinPostcards {
  constructor({ leftCanvas, rightCanvas, onUpdate }) {
    this.canvases = { left: leftCanvas, right: rightCanvas };
    this.ctxs = { left: leftCanvas.getContext('2d'), right: rightCanvas.getContext('2d') };
    this.onUpdate = onUpdate;
    this.sceneKey = SCENES[0].key;
    this.difficulty = 'normal';
    this.seed = 1;
    this.differences = [];
    this.found = new Set();
    this.mistakes = 0;
    this.hintsLeft = 3;
    this.hintsUsed = 0;
    this.seconds = 0;
    this.phase = 'playing';
    this.combo = 0;
    this.hintId = null;
    this.hintUntil = 0;
    this.wrongMarks = [];
    this.pops = new Map();
    this.sparkles = [];
    this.lens = { on: false, side: null, x: 0, y: 0 };
    this.frozen = false; // screenshot staging freezes the clock
    this.lastTick = performance.now();
    this.frame = this.frame.bind(this);
    requestAnimationFrame(this.frame);
  }

  get scene() { return sceneByKey(this.sceneKey); }
  get recipe() { return DIFFICULTIES[this.difficulty]; }
  get remaining() { return this.differences.length - this.found.size; }

  newGame(sceneKey, difficulty, seed) {
    this.sceneKey = sceneKey;
    this.difficulty = difficulty;
    this.seed = seed;
    this.differences = pickDifferences(this.scene.pool, difficulty, seed);
    this.found = new Set();
    this.mistakes = 0;
    this.hintsLeft = this.recipe.hints;
    this.hintsUsed = 0;
    this.seconds = 0;
    this.phase = 'playing';
    this.combo = 0;
    this.hintId = null;
    this.wrongMarks = [];
    this.pops.clear();
    this.sparkles = [];
    this.emit(`Find ${this.differences.length} differences between the twin postcards. Click either picture where they disagree.`);
  }

  restart() {
    this.newGame(this.sceneKey, this.difficulty, this.seed);
  }

  nextScene() {
    const idx = SCENES.findIndex((s) => s.key === this.sceneKey);
    const next = SCENES[(idx + 1) % SCENES.length];
    this.newGame(next.key, this.difficulty, (Math.random() * 1e9) | 0);
  }

  click(side, x, y) {
    if (this.phase !== 'playing') return;
    const hit = hitTest(this.differences, this.found, x, y);
    if (hit) {
      this.found.add(hit.id);
      this.combo += 1;
      this.pops.set(hit.id, performance.now());
      this.burst(hit.x, hit.y);
      if (this.hintId === hit.id) this.hintId = null;
      sfx.found(this.combo - 1);
      if (this.remaining === 0) {
        this.phase = 'won';
        sfx.win();
        this.emit('Every difference found — the twin is exposed!');
      } else {
        const praise = this.combo >= 4 ? 'On fire! ' : this.combo === 3 ? 'Sharp eyes! ' : '';
        this.emit(`${praise}Found it — ${hit.label.charAt(0).toLowerCase()}${hit.label.slice(1)}. ${this.remaining} to go.`);
      }
    } else {
      this.mistakes += 1;
      this.combo = 0;
      this.seconds += 5;
      this.wrongMarks.push({ side, x, y, until: performance.now() + 650 });
      sfx.wrong();
      if (this.mistakes >= MAX_MISTAKES) {
        this.phase = 'lost';
        sfx.lose();
        this.emit('Out of hearts — the dashed rings show what you missed.');
      } else {
        this.emit(`Not there. ${MAX_MISTAKES - this.mistakes} ${MAX_MISTAKES - this.mistakes === 1 ? 'heart' : 'hearts'} left, +5s.`);
      }
    }
  }

  useHint() {
    if (this.phase !== 'playing' || this.hintsLeft <= 0) return;
    const unfound = this.differences.filter((d) => !this.found.has(d.id));
    if (!unfound.length) return;
    const pick = unfound[(Math.random() * unfound.length) | 0];
    this.hintId = pick.id;
    this.hintUntil = performance.now() + 2600;
    this.hintsLeft -= 1;
    this.hintsUsed += 1;
    this.seconds += 10;
    sfx.hint();
    this.emit(`Hint: look near the glowing ring — ${pick.label.charAt(0).toLowerCase()}${pick.label.slice(1)}. (+10s)`);
  }

  setLens(on, side = null, x = 0, y = 0) {
    this.lens = { on, side, x, y };
  }

  burst(x, y) {
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2 + Math.random() * 0.4;
      const speed = 26 + Math.random() * 52;
      this.sparkles.push({
        x, y,
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed - 22,
        born: performance.now(),
        life: 620 + Math.random() * 260,
        hue: [46, 96, 140, 200][i % 4],
      });
    }
  }

  stars() {
    return starRating({
      seconds: this.seconds,
      par: this.recipe.par,
      mistakes: this.mistakes,
      hintsUsed: this.hintsUsed,
    });
  }

  summary() {
    return `${this.scene.name} · ${this.recipe.label} · time ${formatTime(this.seconds)} (par ${formatTime(this.recipe.par)}) · ${this.mistakes} wrong clicks · ${this.hintsUsed} hints`;
  }

  emit(message) {
    this.onUpdate(this, message);
  }

  // Deterministic staged states for screenshots: honest mid-game boards
  // built through the same pick/click machinery, clock frozen.
  stageShot(kind, { sceneKey, difficulty, seed }) {
    this.newGame(sceneKey, difficulty, seed);
    this.frozen = true;
    const total = this.differences.length;
    const markFound = (n) => {
      for (const d of this.differences.slice(0, n)) {
        this.found.add(d.id);
        this.pops.set(d.id, performance.now() - 1000);
      }
    };
    if (kind === 'start') {
      this.seconds = 0;
      this.emit(`Find ${total} differences between the twin postcards. Click either picture where they disagree.`);
    } else if (kind === 'play') {
      markFound(Math.max(1, total - 3));
      this.seconds = 47;
      const last = this.differences[this.found.size - 1];
      this.emit(`Found it — ${last.label.charAt(0).toLowerCase()}${last.label.slice(1)}. ${this.remaining} to go.`);
    } else if (kind === 'hint') {
      markFound(Math.max(1, total - 2));
      this.seconds = 83;
      this.hintsLeft = this.recipe.hints - 1;
      this.hintsUsed = 1;
      const target = this.differences.find((d) => !this.found.has(d.id));
      this.hintId = target.id;
      this.hintUntil = performance.now() + 60_000;
      this.emit(`Hint: look near the glowing ring — ${target.label.charAt(0).toLowerCase()}${target.label.slice(1)}. (+10s)`);
    } else if (kind === 'win') {
      markFound(total);
      this.seconds = 96;
      this.phase = 'won';
      this.emit('Every difference found — the twin is exposed!');
    }
    this.draw(performance.now());
  }

  frame(now) {
    const dt = Math.min(0.1, (now - this.lastTick) / 1000);
    this.lastTick = now;
    if (this.phase === 'playing' && !this.frozen) {
      const before = Math.floor(this.seconds);
      this.seconds += dt;
      if (Math.floor(this.seconds) !== before) this.emit();
    }
    this.draw(now);
    requestAnimationFrame(this.frame);
  }

  draw(now) {
    for (const side of ['left', 'right']) {
      const ctx = this.ctxs[side];
      ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
      ctx.clearRect(0, 0, PANEL_W, PANEL_H);
      const active = new Set(this.differences.map((d) => d.id));
      this.scene.paint(ctx, side === 'right' ? (id) => active.has(id) : () => false);
      this.drawMarkers(ctx, side, now);
      if (this.lens.on && this.lens.side === side) this.drawLens(ctx, side);
    }
  }

  drawMarkers(ctx, side, now) {
    // found rings mirrored on both panels, with a little pop on arrival
    for (const d of this.differences) {
      if (!this.found.has(d.id)) continue;
      const born = this.pops.get(d.id) ?? 0;
      const age = Math.min(1, (now - born) / 320);
      const ease = 1 - (1 - age) ** 3;
      const r = (d.r + 4) * (0.55 + 0.45 * ease) + Math.sin(age * Math.PI) * 3;
      ctx.strokeStyle = '#2e9e4f';
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(d.x, d.y, r + 2.6, 0, Math.PI * 2);
      ctx.stroke();
      // check badge at the ring's shoulder
      const bx = d.x + r * 0.72;
      const by = d.y - r * 0.72;
      ctx.fillStyle = '#2e9e4f';
      ctx.beginPath();
      ctx.arc(bx, by, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(bx - 4.4, by + 0.4);
      ctx.lineTo(bx - 1.2, by + 3.8);
      ctx.lineTo(bx + 4.8, by - 3.6);
      ctx.stroke();
    }
    // pulsing amber hint ring
    if (this.hintId && now < this.hintUntil) {
      const d = this.differences.find((x) => x.id === this.hintId);
      if (d && !this.found.has(d.id)) {
        const pulse = 1 + Math.sin(now / 160) * 0.14;
        const grad = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r * 2.1);
        grad.addColorStop(0, 'rgba(255,190,70,0.34)');
        grad.addColorStop(1, 'rgba(255,190,70,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r * 2.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#f59a1e';
        ctx.lineWidth = 3.4;
        ctx.setLineDash([8, 6]);
        ctx.lineDashOffset = -now / 40;
        ctx.beginPath();
        ctx.arc(d.x, d.y, (d.r + 7) * pulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    // dashed reveal rings when the player runs out of hearts
    if (this.phase === 'lost') {
      for (const d of this.differences) {
        if (this.found.has(d.id)) continue;
        ctx.strokeStyle = '#d84a3a';
        ctx.lineWidth = 3;
        ctx.setLineDash([7, 6]);
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r + 4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    // wrong-click crosses, only on the panel that was clicked
    this.wrongMarks = this.wrongMarks.filter((m) => now < m.until);
    for (const m of this.wrongMarks) {
      if (m.side !== side) continue;
      const fade = Math.min(1, (m.until - now) / 300);
      ctx.strokeStyle = `rgba(216,74,58,${fade})`;
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(m.x - 10, m.y - 10);
      ctx.lineTo(m.x + 10, m.y + 10);
      ctx.moveTo(m.x + 10, m.y - 10);
      ctx.lineTo(m.x - 10, m.y + 10);
      ctx.stroke();
    }
    // sparkle burst particles
    this.sparkles = this.sparkles.filter((p) => now - p.born < p.life);
    for (const p of this.sparkles) {
      const t = (now - p.born) / 1000;
      const lifeFrac = 1 - (now - p.born) / p.life;
      const px = p.x + p.vx * t;
      const py = p.y + p.vy * t + 130 * t * t;
      ctx.fillStyle = `hsla(${p.hue}, 85%, 58%, ${lifeFrac})`;
      ctx.beginPath();
      ctx.arc(px, py, 2.6 * lifeFrac + 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawLens(ctx, side) {
    const { x, y } = this.lens;
    const R = 74;
    const ZOOM = 2.1;
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, R, 0, Math.PI * 2);
    ctx.clip();
    ctx.translate(x, y);
    ctx.scale(ZOOM, ZOOM);
    ctx.translate(-x, -y);
    const active = new Set(this.differences.map((d) => d.id));
    this.scene.paint(ctx, side === 'right' ? (id) => active.has(id) : () => false);
    ctx.restore();
    ctx.strokeStyle = '#8a5a38';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(x, y, R, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.7)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(x, y, R - 4, 0, Math.PI * 2);
    ctx.stroke();
    // handle
    ctx.strokeStyle = '#8a5a38';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + R * 0.68, y + R * 0.68);
    ctx.lineTo(x + R * 0.68 + 34, y + R * 0.68 + 34);
    ctx.stroke();
  }
}
