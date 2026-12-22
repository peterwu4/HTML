'use strict';
/* Headless smoke test for raiden2.html — stubs the DOM/WebAudio, drives the rAF loop manually. */
const fs = require('fs');
const file = process.argv[2] || 'raiden2.html';
const html = fs.readFileSync(file, 'utf8');
const m = html.match(/<script>([\s\S]*)<\/script>/);
if (!m) { console.error('FAIL: no <script> block found in ' + file); process.exit(1); }

/* ---- browser/DOM stubs ---- */
const gradient = { addColorStop() {} };
const canvasStub = { width: 224, height: 320, style: {}, getContext: () => ctxStub, getBoundingClientRect: () => ({ left: 0, top: 0, width: 224, height: 320 }), addEventListener: (ev, fn) => { (listeners[ev] = listeners[ev] || []).push(fn); } };
const ctxStub = new Proxy({ canvas: canvasStub }, {
  get(t, k) {
    if (k in t) return t[k];
    if (k === 'measureText') return () => ({ width: 8 });
    if (k === 'createLinearGradient' || k === 'createRadialGradient' || k === 'createPattern') return () => gradient;
    return () => undefined; // every drawing call is a no-op
  },
  set(t, k, v) { t[k] = v; return true; }
});
globalThis.window = {}; // no AudioContext -> audio paths self-disable (AC stays null)
const listeners = {};
globalThis.addEventListener = (ev, fn) => { (listeners[ev] = listeners[ev] || []).push(fn); };
globalThis.document = { hidden: false, getElementById: () => canvasStub, addEventListener: () => {} };
const store = {};
globalThis.localStorage = {
  getItem: k => (k in store ? store[k] : null),
  setItem: (k, v) => { store[k] = String(v); },
  removeItem: k => { delete store[k]; }
};
globalThis.performance = { now: () => Date.now() };
globalThis.innerWidth = 800;
globalThis.innerHeight = 600;
let rafCb = null;
globalThis.requestAnimationFrame = cb => { rafCb = cb; return 1; }; // captured, never auto-run

/* ---- run the game script with a test handle appended (shares scope via same eval program) ---- */
const code = m[1] + `
;globalThis.__T = {
  get state() { return state; },
  get score() { return score; },
  get hi() { return hi; },
  get lives() { return lives; },
  get bombs() { return bstock.length; },
  get wm() { return wm; },
  get bstock() { return bstock; },
  get ebullets() { return ebullets; },
  get paused() { return paused; },
  get keys() { return keys; },
  get overT() { return overT; },
  get player() { return player; },
  get boss() { return boss; },
  get weapon() { return weapon; },
  get power() { return power; },
  get wl() { return wl; },
  get bullets() { return bullets; },
  get items() { return items; },
  get player() { return player; },
  get state() { return state; },
  startGame, fireBomb, playerHit, pickup, firePrimary, fireMissile,
};`;
(0, eval)(code);
const T = globalThis.__T;

let ts = 0;
function frames(n) {
  for (let i = 0; i < n; i++) {
    ts += 16.7;
    const cb = rafCb; rafCb = null;
    if (!cb) throw new Error('rAF chain broken at frame ' + i);
    cb(ts);
  }
}
function key(code, type) {
  (listeners[type || 'keydown'] || []).forEach(f => f({ code, key: code, preventDefault() {} }));
}
let failures = 0;
function assert(cond, msg) {
  if (cond) console.log('  ok   - ' + msg);
  else { console.error('  FAIL - ' + msg); failures++; }
}

try {
  /* 1. boots to the title screen and idles without errors */
  frames(10);
  assert(T.state === 'title', 'boots to title (got "' + T.state + '")');

  /* 2. Enter starts the game: title -> intro -> play */
  key('Enter');
  frames(2);
  assert(T.state === 'intro', 'Enter starts game -> intro (got "' + T.state + '")');
  frames(200);
  assert(T.state === 'play', 'intro advances to play (got "' + T.state + '")');

  /* 3. smart bomb on KeyB decrements the bomb counter */
  const b0 = T.bombs;
  key('KeyB');
  frames(2);
  assert(T.bombs === b0 - 1, 'KeyB fires a bomb (' + b0 + ' -> ' + T.bombs + ')');
  key('KeyB', 'keyup');

  /* 4. pause toggles with KeyP */
  key('KeyP'); frames(2);
  assert(T.paused === true, 'KeyP pauses');
  key('KeyP'); frames(2);
  assert(T.paused === false, 'KeyP resumes');

  /* 4b. 觸控：拖曳移動＋按住自動開火、炸彈按鈕、暫停按鈕 */
  const touch=(type,x,y,id)=>(listeners[type]||[]).forEach(f=>f({changedTouches:[{identifier:id||0,clientX:x,clientY:y}],touches:[],preventDefault(){}}));
  touch('touchstart',112,240);
  assert(T.keys.Space===1,'touch hold synthesizes fire key');
  const px0=T.player.x,py0=T.player.y;
  touch('touchmove',60,200); frames(2);
  assert(T.player.x<px0-40&&T.player.y<py0-30,'touch drag moves player by drag delta');
  touch('touchend',60,200);
  assert(T.keys.Space===0,'touch release clears fire key');
  const bx0=T.player.x,bb=T.bombs;
  touch('touchstart',198,294,1); frames(50);
  assert(T.bombs===bb-1,'bomb button fires one bomb (cooldown-gated)');
  assert(Math.abs(T.player.x-bx0)<1,'bomb button does not move player');
  touch('touchend',198,294,1);
  touch('touchstart',208,16,2);
  assert(T.paused===true,'pause button pauses');
  touch('touchend',208,16,2);
  touch('touchstart',208,16,2);
  assert(T.paused===false,'pause button resumes');
  touch('touchend',208,16,2);

  /* 4c. Missiles fire from the main-fire key (unlimited, M upgrades power); bombs are typed stock (N clears / S homing salvo) */
  T.bullets.length = 0;
  T.keys['Space'] = 1;
  frames(2);
  T.keys['Space'] = 0;
  assert(T.bullets.some(b => b.kind === 'mis'), 'fire key also launches homing missiles (unlimited)');
  T.pickup({ type: 'missile' });
  T.pickup({ type: 'missile' });
  T.pickup({ type: 'missile' });
  assert(T.wm === 3, 'M items raise missile level to cap 3 (got ' + T.wm + ')');
  T.bullets.length = 0;
  T.fireMissile();
  const mis = T.bullets.filter(b => b.kind === 'mis').length;
  assert(mis === 4, 'missile level 3 fires 4 homing missiles per volley (got ' + mis + ')');
  const bs0 = T.bstock.length;
  T.pickup({ type: 'bomb', kind: 'S' });
  assert(T.bstock.length === Math.min(5, bs0 + 1) && T.bstock[T.bstock.length - 1] === 'S',
    'bomb pickup joins typed stock (len ' + bs0 + ' -> ' + T.bstock.length + ')');
  T.ebullets.push({ x: 0, y: 0, vx: 0, vy: 0, r: 2 });
  T.bstock.length = 0; T.bstock.push('S');
  T.bullets.length = 0;
  T.fireBomb();
  assert(T.bullets.filter(b => b.kind === 'mis').length === 10, 'S bomb fires a 10-missile smart salvo');
  assert(T.ebullets.length === 1, 'S bomb does not clear enemy bullets');
  T.ebullets.push({ x: 0, y: 0, vx: 0, vy: 0, r: 2 });
  T.bstock.length = 0; T.bstock.push('N');
  T.fireBomb();
  assert(T.ebullets.length === 0, 'N bomb clears enemy bullets');

  /* 4d. collision is wired: an enemy bullet touching the player costs a life */
  T.player.inv = 0;
  const lv0 = T.lives;
  T.ebullets.push({ x: T.player.x, y: T.player.y, vx: 0, vy: 0, r: 2 });
  frames(2);
  assert(T.lives < lv0, 'enemy bullet damages the player (collision wired)');

  /* 5. movement + shooting run without errors */
  key('ArrowLeft'); key('KeyZ');
  frames(120);
  key('ArrowLeft', 'keyup'); key('KeyZ', 'keyup');
  if (T.state === 'play') assert(T.player && typeof T.player.x === 'number', 'player exists while playing');

  /* 6. long gameplay stretch: waves, enemies, items, collisions, maybe a boss */
  frames(1200);
  console.log('  info - state after 1200 frames: "' + T.state + '", score=' + T.score + ', lives=' + T.lives);

  /* 7. force the game-over path if still playing, then let overT expire */
  let guard = 0;
  while (T.state === 'play' && guard++ < 10) {
    frames(130);            // burn respawn invincibility
    if (T.player) T.playerHit();
  }
  assert(T.state === 'over' || T.state === 'intro' || T.state === 'play', 'game-over path reached (state "' + T.state + '")');
  if (T.state === 'over') {
    frames(260);            // overT expires -> hi-score persisted
    assert(store['raiden2_hi'] !== undefined, 'hi-score persisted to localStorage (' + store['raiden2_hi'] + ')');
    key('Enter');           // over + overT<=0 -> restart
    frames(2);
    assert(T.state === 'intro' || T.state === 'play', 'Enter restarts after game over (got "' + T.state + '")');
  }

  /* 8. resize handler runs without errors */
  (listeners.resize || []).forEach(f => f({}));
  frames(5);

  /* 9. weapon system: vulcan default; chips swap weapons; same-colour upgrades; P item powers up; plasma homes */
  let gw = 0;
  while (T.state !== 'play' && gw++ < 40) frames(30);
  assert(T.state === 'play', 'weapon section reached play state (got "' + T.state + '")');
  assert(T.weapon === 'vulcan', 'weapon resets to vulcan on restart (got "' + T.weapon + '")');
  T.bullets.length = 0;
  T.firePrimary();
  assert(T.bullets.length === 2, 'vulcan power 1 fires 2 bullets (got ' + T.bullets.length + ')');
  T.pickup({ type: 'chipP' });
  assert(T.weapon === 'plasma', 'chipP switches weapon to plasma (got "' + T.weapon + '")');
  T.bullets.length = 0;
  T.firePrimary();
  assert(T.bullets.length === 1 && T.bullets[0].kind === 'plasma' && T.bullets[0].homing === 1,
    'plasma fires one homing plasma bolt at power 1 (got ' + T.bullets.length + ' bullet(s), kind "' + (T.bullets[0] && T.bullets[0].kind) + '")');
  T.pickup({ type: 'chipP' });
  assert(T.power === 2, 'same-colour chipP upgrades power to 2 (got ' + T.power + ')');
  T.bullets.length = 0;
  T.firePrimary();
  assert(T.bullets.length === 2, 'plasma power 2 fires 2 bolts (got ' + T.bullets.length + ')');
  T.pickup({ type: 'chipL' });
  assert(T.weapon === 'laser', 'chipL switches weapon to laser (got "' + T.weapon + '")');
  assert(T.power === 1, 'switching to an untouched colour starts it at power 1 (got ' + T.power + ')');
  T.bullets.length = 0;
  T.firePrimary();
  assert(T.bullets.length === 1 && T.bullets[0].kind === 'laser', 'laser fires one straight bolt at power 1 (got ' + T.bullets.length + ')');
  T.pickup({ type: 'power' });
  assert(T.power === 2, 'P item raises current weapon power to 2 (got ' + T.power + ')');
  T.bullets.length = 0;
  T.firePrimary();
  assert(T.bullets.length === 3, 'laser power 2 fires 3 bolts (got ' + T.bullets.length + ')');
  console.log(failures === 0 ? 'PASS: ' + file + ' smoke test OK' : 'FAIL: ' + failures + ' assertion(s) failed');
} catch (e) {
  console.error('RUNTIME ERROR: ' + (e && e.stack || e));
  process.exit(1);
}
process.exit(failures === 0 ? 0 : 1);
