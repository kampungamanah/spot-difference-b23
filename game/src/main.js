// main.js — wires Lantern Harbour to the page: painting both pictures,
// pointer, touch and keyboard play, the magnifier lens, sound, overlays,
// and the staged screenshot scenes behind ?shot=play|campaign|magnifier|complete.

import { SCENES, TOTAL_DIFFERENCES, changedElements } from './scenes.js';
import {
  VIEW_W, VIEW_H, paintScene, paintFoundRing, paintMissMark, paintHintRing, paintCrosshair,
} from './paint.js';
import {
  DIFFICULTIES, Round, loadSave, storeSave, recordResult, starsFor, totalStars, formatClock,
} from './engine.js';

const $ = (id) => document.getElementById(id);
const leftCanvas = $('panel-left');
const rightCanvas = $('panel-right');
const lens = $('lens');
const leftCtx = leftCanvas.getContext('2d');
const rightCtx = rightCanvas.getContext('2d');
const lensCtx = lens.getContext('2d');

const save = loadSave();
let round = null;
let paused = false;
let magnifierOn = false;
let pointer = { panel: 'right', x: VIEW_W / 2, y: VIEW_H / 2, inside: false };
let cursor = { panel: 'right', x: VIEW_W / 2, y: VIEW_H / 2, shown: false };
let lastFrame = performance.now();
let audioCtx = null;

function beep(freq, dur = 0.09, type = 'sine', when = 0) {
  if (!save.sound) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const t = audioCtx.currentTime + when;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.12, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + dur);
  } catch {
    // Silent harbours are still playable.
  }
}

function soundFound() { beep(880, 0.09); beep(1318, 0.12, 'sine', 0.07); }
function soundMiss() { beep(164, 0.14, 'triangle'); }
function soundWin() { [660, 880, 1108, 1318].forEach((f, i) => beep(f, 0.14, 'sine', i * 0.09)); }
function soundClick() { beep(520, 0.05, 'triangle'); }

function say(text) {
  $('message').textContent = text;
  $('status').textContent = text;
}

function hintLabel() {
  if (!round) return 'Hint';
  return round.difficulty.hints >= 99 ? 'Hint (∞)' : `Hint (${round.hintsLeft} left)`;
}

function refreshHud() {
  if (!round) return;
  const scene = round.scene;
  $('hud-scene').textContent = `Scene ${round.sceneIndex + 1} of ${SCENES.length}`;
  $('hud-counter').textContent = `Found ${round.found.size}/${round.total} · ${round.remaining} left`;
  $('hud-score').textContent = `Score ${round.score}`;
  $('hud-streak').textContent = round.streak >= 3 ? `Streak ${round.streak} 🔥` : `Streak ${round.streak}`;
  $('hud-clock').textContent = round.modeKey === 'timer'
    ? `⏳ ${formatClock(round.timeLeft)}`
    : formatClock(round.elapsed);
  $('hud-stars').textContent = `★ ${totalStars(save)}/${SCENES.length * 3}`;
  $('scene-name').textContent = scene.name;
  $('scene-tag').textContent = scene.tag;
  $('btn-hint').textContent = hintLabel();
  $('btn-hint').disabled = round.over || round.hintsLeft <= 0;
  $('progress-fill').style.width = `${(round.found.size / round.total) * 100}%`;
}

function paintPanel(ctx, panel, elements, now) {
  paintScene(ctx, round.scene, elements);
  for (const diff of round.scene.diffs) {
    if (!round.found.has(diff.id)) continue;
    const x = panel === 'left' ? diff.lx : diff.rx;
    const y = panel === 'left' ? diff.ly : diff.ry;
    const pulse = Math.max(0, 6 - (now - round.lastFoundAt) / 90);
    paintFoundRing(ctx, x, y, diff.r, pulse);
  }
  if (round.hintDiff && now < round.hintUntil) {
    const diff = round.scene.diffs.find((d) => d.id === round.hintDiff);
    if (diff) {
      const x = panel === 'left' ? diff.lx : diff.rx;
      const y = panel === 'left' ? diff.ly : diff.ry;
      paintHintRing(ctx, x, y, diff.r, now);
    }
  }
  if (round.lastMiss && round.lastMiss.panel === panel) {
    const age = now - round.lastMiss.at;
    if (age < 700) paintMissMark(ctx, round.lastMiss.x, round.lastMiss.y, age);
  }
  if (cursor.shown && cursor.panel === panel && !round.over) {
    paintCrosshair(ctx, cursor.x, cursor.y);
  }
}

function paintLens() {
  if (!magnifierOn || !round || round.over) {
    lens.hidden = true;
    return;
  }
  const source = pointer.inside ? pointer : cursor;
  const canvas = source.panel === 'left' ? leftCanvas : rightCanvas;
  const stageRect = $('stage').getBoundingClientRect();
  const canvasRect = canvas.getBoundingClientRect();
  const scaleX = canvasRect.width / VIEW_W;
  const scaleY = canvasRect.height / VIEW_H;
  const cx = canvasRect.left - stageRect.left + source.x * scaleX;
  const cy = canvasRect.top - stageRect.top + source.y * scaleY;
  const size = lens.width;
  lens.style.left = `${cx - size / 2}px`;
  lens.style.top = `${cy - size / 2}px`;
  lens.hidden = false;
  const zoom = 2.1;
  const srcW = size / zoom;
  const srcH = size / zoom;
  lensCtx.clearRect(0, 0, size, size);
  lensCtx.save();
  lensCtx.beginPath();
  lensCtx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
  lensCtx.clip();
  lensCtx.drawImage(canvas, source.x - srcW / 2, source.y - srcH / 2, srcW, srcH, 0, 0, size, size);
  lensCtx.restore();
  lensCtx.strokeStyle = '#ffffff';
  lensCtx.lineWidth = 1.5;
  lensCtx.beginPath();
  lensCtx.moveTo(size / 2 - 10, size / 2);
  lensCtx.lineTo(size / 2 + 10, size / 2);
  lensCtx.moveTo(size / 2, size / 2 - 10);
  lensCtx.lineTo(size / 2, size / 2 + 10);
  lensCtx.stroke();
}

function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (round && !paused) {
    const wasOver = round.over;
    round.tick(dt);
    if (!wasOver && round.over && round.timedOut) onRoundEnd();
    refreshHud();
  }
  if (round) {
    paintPanel(leftCtx, 'left', round.scene.els, now);
    paintPanel(rightCtx, 'right', changedElements(round.scene), now);
    paintLens();
  }
  requestAnimationFrame(frame);
}

function startScene(index) {
  const clamped = Math.max(0, Math.min(SCENES.length - 1, index));
  round = new Round(clamped, save.difficulty, save.mode);
  paused = false;
  cursor = { panel: 'right', x: VIEW_W / 2, y: VIEW_H / 2, shown: false };
  hideAllOverlays();
  $('btn-pause').textContent = 'Pause';
  say(`Find ${round.total} differences in ${round.scene.name}. Tap either picture.`);
  refreshHud();
}

function hideAllOverlays() {
  for (const id of ['overlay-map', 'overlay-complete', 'overlay-pause', 'overlay-help']) {
    $(id).hidden = true;
  }
}

function starsHtml(n) {
  let html = '';
  for (let i = 0; i < 3; i += 1) html += i < n ? '★' : '<span class="dim">★</span>';
  return html;
}

function onRoundEnd() {
  const { result, stars } = recordResult(save, round.sceneIndex, round);
  refreshHud();
  if (result.completed) {
    soundWin();
    $('complete-title').textContent = `${round.scene.name} complete!`;
    $('complete-note').textContent = stars === 3
      ? 'A flawless harbour eye — every difference found cleanly.'
      : 'Every difference found. Fewer misses and hints earn more stars.';
  } else {
    soundMiss();
    $('complete-title').textContent = 'Time up!';
    $('complete-note').textContent = result.found >= Math.ceil(result.total / 2)
      ? 'You found at least half, so the next stop is open. Retry any time for more stars.'
      : 'Find at least half before the timer ends to open the next stop — or switch to Relaxed mode.';
  }
  $('complete-stars').innerHTML = starsHtml(stars);
  $('complete-detail').textContent =
    `Found ${result.found}/${result.total} · Score ${result.score} · Best streak ${result.bestStreak} · ` +
    `Misses ${result.mistakes} · Hints ${result.hintsUsed} · Time ${formatClock(result.elapsed)}`;
  $('btn-next').textContent = round.sceneIndex >= SCENES.length - 1 ? 'Back to scene 1' : 'Next scene';
  $('overlay-complete').hidden = false;
  say(result.completed ? `Scene complete — ${stars} star${stars === 1 ? '' : 's'}!` : 'Time up.');
}

function doTap(panel, x, y) {
  if (!round || paused) return;
  if (round.over) return;
  const outcome = round.tap(panel, x, y, performance.now());
  if (outcome.kind === 'found') {
    soundFound();
    const bonus = outcome.streakBonus > 0 ? ` Streak bonus +${outcome.streakBonus}!` : '';
    say(`Found: ${outcome.diff.note}. ${round.remaining} to go.${bonus}`);
  } else if (outcome.kind === 'complete') {
    say(`Found: ${outcome.diff.note}. That was the last one!`);
    onRoundEnd();
  } else if (outcome.kind === 'miss') {
    soundMiss();
    say(`Not there — −${outcome.penalty} points, streak reset. Keep looking; misses never block you.`);
  }
  refreshHud();
}

function canvasPoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
    y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
  };
}

function bindPanel(canvas, panel) {
  canvas.addEventListener('pointerdown', (event) => {
    const p = canvasPoint(event, canvas);
    pointer = { panel, x: p.x, y: p.y, inside: true };
    cursor = { panel, x: p.x, y: p.y, shown: false };
    doTap(panel, p.x, p.y);
  });
  canvas.addEventListener('pointermove', (event) => {
    const p = canvasPoint(event, canvas);
    pointer = { panel, x: p.x, y: p.y, inside: true };
  });
  canvas.addEventListener('pointerleave', () => {
    pointer.inside = false;
  });
}

function setMagnifier(on) {
  magnifierOn = on;
  $('btn-magnifier').textContent = `Magnifier: ${on ? 'On' : 'Off'}`;
  $('btn-magnifier').setAttribute('aria-pressed', String(on));
  if (!on) lens.hidden = true;
}

function setPaused(on) {
  if (!round || round.over) return;
  paused = on;
  $('overlay-pause').hidden = !on;
  $('btn-pause').textContent = on ? 'Resume' : 'Pause';
  say(on ? 'Paused. Your found differences are safe.' : 'Resumed — keep hunting.');
}

function renderMap() {
  const grid = $('scene-grid');
  grid.innerHTML = '';
  $('map-summary').textContent =
    `Stars ${totalStars(save)} of ${SCENES.length * 3} · ${TOTAL_DIFFERENCES} differences in all · Finish a scene to open the next stop.`;
  SCENES.forEach((scene, i) => {
    const locked = i >= save.unlocked;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `scene-card${locked ? ' locked' : ''}`;
    btn.id = `scene-card-${i}`;
    const stars = save.stars[i] || 0;
    const best = save.best[i] || 0;
    btn.innerHTML =
      `<div class="num">Stop ${i + 1} · ${scene.diffs.length} differences</div>` +
      `<div class="name">${scene.name}</div>` +
      `<div class="meta">${locked ? '🔒 Locked' : starsHtml(stars)}</div>` +
      `<div class="best">${locked ? 'Finish the previous stop to open' : best > 0 ? `Best score ${best}` : 'Not played yet'}</div>`;
    btn.addEventListener('click', () => {
      soundClick();
      if (locked) {
        say(`${scene.name} is locked — finish stop ${i} first.`);
        return;
      }
      startScene(i);
    });
    grid.appendChild(btn);
  });
}

function openMap() {
  renderMap();
  hideAllOverlays();
  $('overlay-map').hidden = false;
}

function applySettingsFromUi() {
  save.difficulty = $('sel-difficulty').value;
  save.mode = $('sel-mode').value;
  storeSave(save);
  startScene(round ? round.sceneIndex : 0);
  say(`Settings applied: ${DIFFICULTIES[save.difficulty].label}, ${save.mode === 'timer' ? 'Timer race' : 'Relaxed'}. Scene restarted.`);
}

function bindControls() {
  bindPanel(leftCanvas, 'left');
  bindPanel(rightCanvas, 'right');

  // After any button or picker is used, hand the keyboard back to the game
  // so arrows and Enter keep playing instead of re-pressing the control.
  document.addEventListener('click', (event) => {
    if (event.target.tagName === 'BUTTON') event.target.blur();
  });
  document.addEventListener('change', (event) => {
    if (event.target.tagName === 'SELECT') event.target.blur();
  });

  $('btn-hint').addEventListener('click', () => {
    soundClick();
    if (!round || paused) return;
    const diff = round.useHint(performance.now());
    if (diff) say(`Hint: look for “${diff.note.toLowerCase()}” — the gold ring shows where. −30 points.`);
    else say('No hints left on this difficulty. The magnifier still helps!');
    refreshHud();
  });

  $('btn-magnifier').addEventListener('click', () => {
    soundClick();
    setMagnifier(!magnifierOn);
    say(magnifierOn ? 'Magnifier on — it follows your pointer or crosshair at 2×.' : 'Magnifier off.');
  });

  $('btn-pause').addEventListener('click', () => { soundClick(); setPaused(!paused); });
  $('btn-resume').addEventListener('click', () => { soundClick(); setPaused(false); });
  $('btn-restart').addEventListener('click', () => { soundClick(); startScene(round.sceneIndex); });
  $('btn-pause-restart').addEventListener('click', () => { soundClick(); startScene(round.sceneIndex); });
  $('btn-menu').addEventListener('click', () => { soundClick(); openMap(); });
  $('btn-pause-map').addEventListener('click', () => { soundClick(); paused = false; openMap(); });
  $('btn-complete-map').addEventListener('click', () => { soundClick(); openMap(); });
  $('btn-map-close').addEventListener('click', () => { soundClick(); hideAllOverlays(); });
  $('btn-map-reset').addEventListener('click', () => {
    soundClick();
    save.stars = {};
    save.best = {};
    save.unlocked = 1;
    storeSave(save);
    renderMap();
    refreshHud();
    say('Saved progress reset. The harbour tour starts fresh.');
  });

  $('btn-help').addEventListener('click', () => { soundClick(); hideAllOverlays(); $('overlay-help').hidden = false; });
  $('btn-help-close').addEventListener('click', () => { soundClick(); hideAllOverlays(); });

  $('btn-sound').addEventListener('click', () => {
    save.sound = !save.sound;
    storeSave(save);
    $('btn-sound').textContent = `Sound: ${save.sound ? 'On' : 'Off'}`;
    $('btn-sound').setAttribute('aria-pressed', String(save.sound));
    soundClick();
    say(save.sound ? 'Sound on.' : 'Sound off.');
  });

  $('btn-next').addEventListener('click', () => {
    soundClick();
    startScene(round.sceneIndex >= SCENES.length - 1 ? 0 : round.sceneIndex + 1);
  });
  $('btn-replay').addEventListener('click', () => { soundClick(); startScene(round.sceneIndex); });

  $('sel-difficulty').addEventListener('change', applySettingsFromUi);
  $('sel-mode').addEventListener('change', applySettingsFromUi);

  document.addEventListener('keydown', (event) => {
    if (!round) return;
    const key = event.key;
    const step = event.shiftKey ? 48 : 16;
    const move = (dx, dy) => {
      cursor.shown = true;
      cursor.x = Math.max(0, Math.min(VIEW_W, cursor.x + dx));
      cursor.y = Math.max(0, Math.min(VIEW_H, cursor.y + dy));
      pointer.inside = false;
      event.preventDefault();
    };
    if (key === 'ArrowLeft') move(-step, 0);
    else if (key === 'ArrowRight') move(step, 0);
    else if (key === 'ArrowUp') move(0, -step);
    else if (key === 'ArrowDown') move(0, step);
    else if (key === 'Tab') {
      cursor.panel = cursor.panel === 'left' ? 'right' : 'left';
      cursor.shown = true;
      event.preventDefault();
    } else if (key === 'Enter' || key === ' ') {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
      cursor.shown = true;
      doTap(cursor.panel, cursor.x, cursor.y);
      event.preventDefault();
    } else if (key === 'h' || key === 'H') $('btn-hint').click();
    else if (key === 'm' || key === 'M') $('btn-magnifier').click();
    else if (key === 'p' || key === 'P') setPaused(!paused);
    else if (key === 'r' || key === 'R') startScene(round.sceneIndex);
    else if (key === 'Escape') openMap();
  });
}

/** Screenshot staging: play the real rules into a photogenic state. */
function stageShot(name) {
  if (name === 'campaign') {
    save.stars = { 0: 3, 1: 2, 2: 3, 3: 1 };
    save.best = { 0: 1240, 1: 980, 2: 1310, 3: 860 };
    save.unlocked = 5;
    startScene(0);
    openMap();
    return;
  }
  if (name === 'complete') {
    startScene(2);
    for (const diff of round.scene.diffs) round.tap('right', diff.rx, diff.ry, performance.now());
    round.elapsed = 83;
    onRoundEnd();
    return;
  }
  startScene(0);
  const picks = name === 'magnifier' ? [0, 1, 3] : [0, 1, 3, 5];
  for (const i of picks) {
    const diff = round.scene.diffs[i];
    round.tap('right', diff.rx, diff.ry, performance.now());
  }
  round.elapsed = 47;
  say(`Found: ${round.scene.diffs[picks[picks.length - 1]].note}. ${round.remaining} to go.`);
  if (name === 'magnifier') {
    const target = round.scene.diffs[4];
    pointer = { panel: 'right', x: target.rx, y: target.ry, inside: true };
    cursor = { panel: 'right', x: target.rx, y: target.ry, shown: true };
    setMagnifier(true);
    say('Magnifier on — zoomed on the changed picture. 7 differences still to find.');
  }
  refreshHud();
}

function boot() {
  $('sel-difficulty').value = save.difficulty;
  $('sel-mode').value = save.mode;
  $('btn-sound').textContent = `Sound: ${save.sound ? 'On' : 'Off'}`;
  $('btn-sound').setAttribute('aria-pressed', String(save.sound));
  bindControls();
  const params = new URLSearchParams(location.search);
  const shot = params.get('shot');
  if (shot) stageShot(shot);
  else startScene(0);
  requestAnimationFrame(frame);
  // A small handle so automated playtests can tap real difference positions.
  window.__lanternHarbour = {
    get round() { return round; },
    scenes: SCENES,
    startScene,
    tap: doTap,
    save,
  };
}

boot();
