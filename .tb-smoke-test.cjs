'use strict';
/* Headless smoke test for thunderbolt.html — stubs the DOM, drives update()/draw() manually. */
const fs = require('fs');
const html = fs.readFileSync(process.argv[2], 'utf8');
const m = html.match(/<script>([\s\S]*?)<\/script>/);
if(!m){ console.error('no script tag found'); process.exit(1); }

/* ---- browser/DOM stubs ---- */
const gradient = { addColorStop(){} };
function makeCtx(){
  const cache = {};
  return new Proxy({}, {
    get(t, p){
      if(p === 'createLinearGradient') return () => gradient;
      if(typeof p !== 'string' || typeof p === 'symbol') return undefined;
      if(!(p in t)) t[p] = function(){};
      return t[p];
    },
    set(t, p, v){ t[p] = v; return true; }
  });
}
const ctxStub = makeCtx();
globalThis.window = {}; // no AudioContext -> audio paths self-disable (AC stays null)
const listeners = {};
globalThis.addEventListener = (ev, fn) => { (listeners[ev] = listeners[ev] || []).push(fn); };
globalThis.document = {
  hidden: false,
  getElementById: () => ({ getContext: () => ctxStub, width: 480, height: 720 }),
  addEventListener: () => {},
};
globalThis.localStorage = { getItem: () => null, setItem(){} };
globalThis.performance = { now: () => Date.now() };
let rafCb = null;
globalThis.requestAnimationFrame = (cb) => { rafCb = cb; return 1; }; // captured, never auto-run

/* ---- run the game script with a test handle appended (shares scope via same eval program) ---- */
const code = m[1] + `
;globalThis.__T = {
  get state(){return state}, set state(v){state=v},
  get waveNum(){return waveNum}, get boss(){return boss},
  get score(){return score}, get combo(){return combo},
  get kills(){return kills}, get lives(){return lives},
  P, update, draw, startGame, startWave, hitPlayer, useBomb,
};`;
(0, eval)(code);

const T = globalThis.__T;
let failures = 0;
function check(name, cond){ console.log((cond ? 'PASS' : 'FAIL') + ' - ' + name); if(!cond) failures++; }

/* Phase 1: title screen — 60 frames of update+draw, no crash */
for(let i=0;i<60;i++){ T.update(); T.draw(); }
check('title screen runs 60 frames', true);

/* Phase 2: start game, run 90s with god-mode player and NO input.
   Waves must advance well past wave 1 (the old bug froze at wave 1 forever). */
T.startGame();
let maxWave = 0, bossSeen = false, lastWave = 1;
for(let i=0;i<60*150;i++){
  T.P.invuln = 1000;                 // keep the stationary player alive so waves can progress
  T.update(); T.draw();
  if(T.waveNum > maxWave) maxWave = T.waveNum;
  if(T.boss) bossSeen = true;
  if(T.waveNum !== lastWave){ console.log('      wave ' + T.waveNum + ' started at t=' + (i/60).toFixed(1) + 's'); lastWave = T.waveNum; }
}
check('waves advance past wave 1 (waveNum=' + T.waveNum + ', need >=4)', T.waveNum >= 4);
check('boss spawned during run', bossSeen);

/* Phase 3: boss contact damage */
T.startGame(); T.startWave(5);
for(let i=0;i<260;i++){ T.update(); }   // let the boss spawn (t=90) and finish entering (~154 more frames)
const b = T.boss;
check('boss present & entered', !!b && !b.entering);
if(b){
  T.P.invuln = 0;
  const hpBefore = T.P.hp;
  T.P.x = b.x; T.P.y = b.y;            // park the player on top of the hull
  T.update();
  check('boss contact damages player (hp ' + hpBefore + ' -> ' + T.P.hp + ')', T.P.hp < hpBefore);
}

/* Phase 4: game over via spaced hits, then Enter restarts */
for(let i=0;i<60*40 && T.state===1;i++){ if(i%95===0) T.hitPlayer(1); T.update(); }
check('game over reached (state=' + T.state + ')', T.state === 2);
for(let i=0;i<60;i++){ T.update(); T.draw(); }   // game-over screen renders (stats line included)
(listeners.keydown || []).forEach(f => f({ key:'Enter', preventDefault(){} }));
check('Enter restarts game (state=' + T.state + ')', T.state === 1);

/* Phase 5: bomb + mute keys don't crash */
T.useBomb(); T.update(); T.draw();
(listeners.keydown || []).forEach(f => f({ key:'m', preventDefault(){} }));
check('bomb & mute ok', true);

console.log(failures === 0 ? 'ALL TESTS PASSED' : failures + ' FAILURE(S)');
process.exit(failures === 0 ? 0 : 1);
