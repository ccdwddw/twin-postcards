// boot.js — DOM wiring: tabs, HUD, buttons, keyboard, pointer input,
// and the ?shot= staging used for screenshots.

import { TwinPostcards, PANEL_W, PANEL_H } from './game.js';
import { SCENES } from './scenes.js';
import { DIFFICULTIES, MAX_MISTAKES, formatTime } from './levels.js';
import { sfx } from './audio.js';

const $ = (id) => document.getElementById(id);
const els = {
  sceneTabs: $('scene-tabs'),
  difficultyTabs: $('difficulty-tabs'),
  foundCount: $('found-count'),
  remaining: $('remaining-pill'),
  pips: $('pips'),
  timer: $('timer'),
  par: $('par'),
  hearts: $('hearts'),
  message: $('message'),
  hint: $('btn-hint'),
  lens: $('btn-lens'),
  sound: $('btn-sound'),
  restart: $('btn-restart'),
  newGame: $('btn-new'),
  overlay: $('overlay'),
  overlayStars: $('overlay-stars'),
  overlayTitle: $('overlay-title'),
  overlayStats: $('overlay-stats'),
  next: $('btn-next'),
  again: $('btn-again'),
  cards: { left: $('card-left'), right: $('card-right') },
  sceneNames: document.querySelectorAll('.scene-name'),
};

const game = new TwinPostcards({
  leftCanvas: $('panel-left'),
  rightCanvas: $('panel-right'),
  onUpdate: renderHud,
});

let lensOn = false;

function buildTabs() {
  els.sceneTabs.replaceChildren(...SCENES.map((scene) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = scene.name;
    btn.dataset.scene = scene.key;
    btn.addEventListener('click', () => {
      sfx.click();
      game.newGame(scene.key, game.difficulty, (Math.random() * 1e9) | 0);
    });
    return btn;
  }));
  els.difficultyTabs.replaceChildren(...Object.values(DIFFICULTIES).map((recipe) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = `${recipe.label} · ${recipe.count}`;
    btn.dataset.difficulty = recipe.key;
    btn.addEventListener('click', () => {
      sfx.click();
      game.newGame(game.sceneKey, recipe.key, (Math.random() * 1e9) | 0);
    });
    return btn;
  }));
}

function renderHud(state, message) {
  els.foundCount.textContent = `${state.found.size} / ${state.differences.length}`;
  els.remaining.textContent = state.remaining === 0
    ? 'All found!'
    : `${state.remaining} remaining`;
  els.remaining.classList.toggle('done', state.remaining === 0);
  els.pips.replaceChildren(...state.differences.map((d) => {
    const pip = document.createElement('span');
    pip.className = `pip${state.found.has(d.id) ? ' on' : ''}`;
    return pip;
  }));
  els.timer.textContent = formatTime(state.seconds);
  els.timer.classList.toggle('over-par', state.seconds > state.recipe.par);
  els.par.textContent = `par ${formatTime(state.recipe.par)}`;
  els.hearts.innerHTML = Array.from({ length: MAX_MISTAKES }, (_, i) =>
    `<span class="${i < MAX_MISTAKES - state.mistakes ? '' : 'lost'}">♥</span>`).join('');
  els.hint.textContent = `Hint (${state.hintsLeft})`;
  els.hint.disabled = state.hintsLeft <= 0 || state.phase !== 'playing';
  for (const btn of els.sceneTabs.children) {
    btn.classList.toggle('active', btn.dataset.scene === state.sceneKey);
  }
  for (const btn of els.difficultyTabs.children) {
    btn.classList.toggle('active', btn.dataset.difficulty === state.difficulty);
  }
  for (const nameEl of els.sceneNames) nameEl.textContent = state.scene.name;
  if (message) els.message.textContent = message;

  if (state.phase === 'won' || state.phase === 'lost') {
    const won = state.phase === 'won';
    els.overlay.hidden = false;
    els.overlayTitle.textContent = won ? 'Every difference found!' : 'The twin keeps its secrets…';
    els.overlayStats.textContent = state.summary();
    const stars = won ? state.stars() : 0;
    els.overlayStars.innerHTML = [1, 2, 3]
      .map((i) => `<span class="${i <= stars ? '' : 'dim'}">★</span>`).join('');
  } else {
    els.overlay.hidden = true;
  }
}

function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
  };
}

function wirePanel(side, canvas) {
  canvas.addEventListener('click', (event) => {
    const { x, y } = panelPoint(canvas, event);
    const mistakesBefore = game.mistakes;
    game.click(side, x, y);
    if (game.mistakes > mistakesBefore) {
      const card = els.cards[side];
      card.classList.remove('shake');
      void card.offsetWidth; // restart the animation
      card.classList.add('shake');
    }
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!lensOn) return;
    const { x, y } = panelPoint(canvas, event);
    game.setLens(true, side, x, y);
  });
  canvas.addEventListener('pointerleave', () => {
    if (lensOn) game.setLens(true, null);
  });
}

function setLens(on) {
  lensOn = on;
  els.lens.setAttribute('aria-pressed', String(on));
  game.setLens(on, null);
}

els.hint.addEventListener('click', () => game.useHint());
els.lens.addEventListener('click', () => { sfx.click(); setLens(!lensOn); });
els.sound.addEventListener('click', () => {
  const on = !sfx.isEnabled();
  sfx.setEnabled(on);
  els.sound.textContent = on ? 'Sound on' : 'Sound off';
  els.sound.setAttribute('aria-pressed', String(on));
  if (on) sfx.click();
});
els.restart.addEventListener('click', () => { sfx.click(); game.restart(); });
els.newGame.addEventListener('click', () => {
  sfx.click();
  game.newGame(game.sceneKey, game.difficulty, (Math.random() * 1e9) | 0);
});
els.next.addEventListener('click', () => { sfx.click(); game.nextScene(); });
els.again.addEventListener('click', () => { sfx.click(); game.restart(); });

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') game.useHint();
  else if (key === 'm') setLens(!lensOn);
  else if (key === 'r') game.restart();
  else if (key === 'n') game.newGame(game.sceneKey, game.difficulty, (Math.random() * 1e9) | 0);
  else if (key === '1') game.newGame(game.sceneKey, 'easy', (Math.random() * 1e9) | 0);
  else if (key === '2') game.newGame(game.sceneKey, 'normal', (Math.random() * 1e9) | 0);
  else if (key === '3') game.newGame(game.sceneKey, 'hard', (Math.random() * 1e9) | 0);
});

buildTabs();
wirePanel('left', $('panel-left'));
wirePanel('right', $('panel-right'));

// Screenshot staging (?shot=play|start|hint|win) or a fresh random game.
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const sceneKey = SCENES.some((s) => s.key === params.get('scene')) ? params.get('scene') : 'alpine';
const difficulty = DIFFICULTIES[params.get('difficulty')] ? params.get('difficulty') : 'normal';
const seed = Number.parseInt(params.get('seed') ?? '', 10);
if (['play', 'start', 'hint', 'win'].includes(shot)) {
  game.stageShot(shot, { sceneKey, difficulty, seed: Number.isFinite(seed) ? seed : 7 });
} else {
  game.newGame(sceneKey, difficulty, Number.isFinite(seed) ? seed : (Math.random() * 1e9) | 0);
}
