# Thunderbolt ⚡ 雷電射擊

Standalone vertical-scrolling arcade shooter — the game is a single HTML file (plus a small landing page), zero dependencies: no assets, no libraries, no network. Open it in any modern browser and play.
遊戲為單一 HTML 檔案（另附小型首頁），直式捲軸射擊，完全無外部依賴（無素材、無函式庫、無網路），用瀏覽器開啟即玩。

## Files | 檔案

| File | What it is |
| --- | --- |
| `index.html` | Landing page (GitHub Pages entry point) with a PLAY button 首頁（Pages 入口）與開始按鈕 |
| `thunderbolt.html` | The whole game — code, art and sound in one file 遊戲本體 |
| `README.md` | This document 本說明文件 |

## Run | 執行

- Double-click / open `index.html` (landing page) or `thunderbolt.html` directly in any modern browser. 直接用瀏覽器開啟首頁或遊戲即可。
- Hi-score persists per-browser via `localStorage` (key `tb_hi`). 最高分存在瀏覽器 localStorage（鍵名 `tb_hi`）。

## Controls | 操作

| Key | Action |
| --- | --- |
| WASD / Arrow keys | Move 移動 |
| Space / Z / J (hold) | Fire — hold for auto-fire 射擊（按住連發） |
| X / K | Bomb: clears enemy bullets and damages all enemies/boss 炸彈（清彈幕並傷害所有敵機/Boss） |
| P | Pause 暫停（auto-pauses when the tab is hidden or the window loses focus 切換分頁／失去焦點時自動暫停） |
| M | Mute / unmute 靜音切換 |
| Enter | Start / retry 開始／重玩 |

## Gameplay | 玩法

- Endless waves of four enemy types — drone, dart, gunner, tank; a boss (THUNDERBOLT MK-N) every 5th wave. 無限波次，四種敵機（無人機、飛鏢、炮手、坦克），每第 5 波出現 Boss。
- The player has 3 HP hearts plus 3 lives; taking a hit grants brief invulnerability, losing all hearts costs a life and resets the weapon to level 1. 玩家有 3 點血量加 3 條命；受擊後短暂无敵，血量歸零扣一條命並把武器重置回等級 1。
- Power-ups: **P** weapon upgrade (4 levels), **H** repair, **B** extra bomb (max 5). 道具：**P** 武器升級（共 4 級）、**H** 修復、**B** 額外炸彈（最多 5）。
- Combo multiplier — chain kills within ~3 s to build up to an x8 score multiplier; the HUD shows a "COMBO" badge and every kill pops a floating "+points". 連擊倍率——約 3 秒內連續擊墜可累積最高 x8 分數倍率；HUD 顯示 COMBO 標誌，每次擊墜浮現加分字。
- Bosses cycle through bullet patterns — rings, aimed fans and spread bursts — that speed up as their HP drops; touching the hull costs a heart. A red "WARNING" banner precedes each boss wave, and every wave opens with a "WAVE N" banner. Boss 循環釋放多種彈幕（環形、指向扇形、散射），血量越低越快；碰到船身會扣血。每波 Boss 前有紅色警告橫幅，每波開始顯示 WAVE N 橫幅。

## Tech notes | 技術備註

- Single file: canvas rendering on a fixed 60 Hz step loop (the canvas scales responsively to the window while keeping its 2:3 ratio); all art is drawn code (no images); audio is a tiny WebAudio oscillator synth — SFX plus a scheduled chiptune music loop that plays during gameplay. 單一檔案：canvas 以固定 60Hz 步進迴圈渲染（畫布隨視窗等比縮放、維持 2:3）；所有圖形皆為程式繪製（無圖片）；音效與遊戲中的電音音樂皆由 WebAudio 振蕩器合成。
- Performance guards cap particles (max 420) and entity counts so heavy bullet-hell frames stay smooth. 粒子上限 420 並限制實體數量，確保高密度彈幕時依然流暢。

## Change log | 更新記錄

- Initial build — waves, four enemy types, boss every 5th wave, power-ups, bombs, particles / screen shake / flash, synth SFX, hi-score. 初始版本：波次、四種敵機、每第 5 波 Boss、道具、炸彈、粒子／震屏／閃光、合成音效、最高分。
- 2026-09-06 — Relocated to this folder with a dedicated README; audio engine refactored into a schedulable synth (music loop ready), mute key `M` and auto-pause on tab switch added. 遷移至本資料夾並附專屬說明；音訊引擎重構為可排程合成器（音樂迴路就緒），新增靜音鍵 M 與切換分頁自動暫停。
- 2026-09-06 (optimization pass) — Fixed the wave-progression bug that froze the game on wave 1; strafe gunners now peel off after ~8 s so every wave can always clear; chiptune music loop now plays in-game; added combo multiplier (up to x8) with floating score popups, "WAVE N" and boss-warning banners, run stats on the game-over screen (wave · kills · max combo), boss contact damage, a 420-particle cap, responsive canvas scaling, and auto-pause when the window loses focus. 修復卡在第 1 波的波次推進錯誤；橫移炮手約 8 秒後離場，確保每波都能結束；電音音樂迴路正式於遊戲中播放；新增連擊倍率（最高 x8）與加分浮字、WAVE N／Boss 警告橫幅、結算畫面統計（波次・擊墜數・最大連擊）、Boss 碰撞傷害、420 粒子上限、畫布響應式縮放，以及視窗失去焦點時自動暫停。

---

# Raiden II Tribute ⚔ 雷電II 致敬復刻

An original tribute remake of the 1992 Seibu Kaihatsu arcade shooter *Raiden II* — a single HTML file, zero dependencies: all art is drawn in code (no images), all sound is synthesized with WebAudio, and **no copyrighted assets are used**. 對 1992 年 Seibu Kaihatsu 街機《雷電II》的原創致敬重製——單一 HTML 檔案、零依賴：所有圖形皆為程式繪製（無圖片）、音效由 WebAudio 合成，**不使用任何 copyrighted 素材**。

## Files | 檔案

| File | What it is |
| --- | --- |
| `raiden2.html` | The whole game — code, art and sound in one file 遊戲本體 |
| `.raiden2-smoke-test.cjs` | Headless smoke test (Node) — drives the game loop and simulates input Headless 煙霧測試 |
| `雷電遊戲-*.md` | Progress / work logs 進度與工作記錄 |

## Run | 執行

- Open `raiden2.html` directly in any modern browser — no server needed. 直接用瀏覽器開啟即可，無需伺服器。
- Hi-score persists per-browser via `localStorage` (key `raiden2_hi`). 最高分存於 localStorage（鍵名 `raiden2_hi`）。
- Smoke test: `node .raiden2-smoke-test.cjs raiden2.html`.

## Controls | 操作

| Key | Action |
| --- | --- |
| Arrows / WASD | Move 移動 |
| Space / Z (hold) | Fire **plus missiles** — hold for auto-fire; missiles are unlimited homing volleys that level up with M pickups (max 3) 射擊＋飛彈——按住連發；飛彈無限、自動追蹤，M 道具升級（上限 3） |
| B / Left Ctrl | Bomb — typed stock: **N** nuke clears bullets & hits everything, **S** smart salvo (homing volley, no bullet clear) 炸彈——庫存分兩種：N 清場全彈傷害／S 追蹤彈幕（不清彈） |
| P / Esc | Pause 暫停 |
| M | Mute / unmute — persisted via localStorage 靜音切換（存於 localStorage） |
| Enter / Space / Z | Start / retry (title & game-over screens) 開始／重新開始 |
| Touch (mobile) | Drag = move ship + auto-fire while held; on-screen bomb (bottom-right) & pause/resume (top-right) buttons; tap to start on title/game-over 觸控（手機）：拖曳＝移動＋按住自動開火；畫面炸彈／暫停按鈕（右下／右上）；標題／結算點觸開始 |

## Gameplay | 玩法

- Stage-based progression: enemy waves build up through each stage, a boss closes every stage, and a "STAGE CLEAR" interlude leads to the next one. 關卡制：每關波次敵機推進，關尾出現 Boss，過關後進入下一關。
- Power-ups drop from enemies: weapon **power** upgrades and weapon chips, **missile level** upgrades (M, max 3), **typed bombs** (N / S stock, max 5), and score items. 敵機掉落道具：武器升級與顏色芯片、飛彈等級（M，上限 3）、帶種類炸彈庫存（N／S，上限 5）與分數道具。
- Earn an extra life every 50,000 points. 每 50,000 分增加一條命。
- Full state flow — title (with controls help) → stage intro → play → stage clear → game over with hi-score — plus pause overlay, screen shake and particle effects. 完整狀態流程——標題（含操作說明）→ 關卡開始 → 遊戲中 → 過關 → 結算（含最高分）——另有暫停覆蓋、畫面震動與粒子特效。
- A flashing red WARNING banner precedes every boss, and each stage's boss is color-coded; the game-over screen shows score, stage and kill count. 每王出沒前有閃爍紅色 WARNING 警告橫幅；每關 Boss 以顏色區分；結算畫面顯示分數、關卡與擊墜數。

## Change log | 更新記錄

- 2026-12-21 — Complete build: fixed-step game loop, input handling, state overlays, stage/boss progression, power-ups, particles / screen shake, synth SFX, hi-score persistence; headless smoke test added. 完整版本：固定步長主迴圈、輸入處理、狀態 overlay、關卡／Boss 推進、道具、粒子／震屏、合成音效、最高分持久化；新增 headless 煙霧測試。
- 2026-12-21 (optimization pass) — Added a BGM sequencer, `M` mute key (persisted via `localStorage`), and auto-pause on window blur / tab switch; entity caps keep heavy bullet-hell frames smooth; bosses are color-coded per stage; a delayed flashing WARNING banner now precedes each boss (with a stage-clear guard); the game-over screen shows score, stage and kills. 新增 BGM 音序器、`M` 靜音鍵（localStorage 保存）與視窗失焦／切換分頁自動暫停；實體上限確保高密度彈幕流暢；Boss 依關次變色；延遲式閃爍 WARNING 警告橫幅（含過關判定保護）；結算畫面顯示分數、關卡與擊墜數。
- 2026-12-21 (touch controls) — Touch support: drag-to-move with hold-to-auto-fire, on-screen bomb & pause/resume buttons, tap-to-start on title/game-over screens; smoke test extended with 7 touch assertions (drag delta, fire hold/release, bomb button with cooldown gate, pause/resume). 觸控支援：拖曳移動＋按住自動開火、畫面炸彈／暫停按鈕、點觸標題／結算開始；煙霧測試新增 7 項觸控斷言。
- 2026-12-21 (difficulty pass) — Early-stage difficulty rebalance after researching the 1992 arcade original: stage 1 first wave delayed ~0.75s with a lighter opening (2 fighters + 3 bees, no divers), gun turrets deferred to later waves, no tanks, one fewer wave; per-stage enemy fire easing (stage 1 cooldown ×1.55 / bullet speed ×0.82, stage 2 ×1.2 / ×0.9, full speed from stage 3). 前期難度修正（對照 1992 街機原作）：第 1 關首波延後約 0.75 秒且開場更輕（2 架戰鬥機＋3 隻蜜蜂、無俯衝機）、機炮陣推遲到第 3 個波次循環、無坦克、循環少一輪；各 Stage 敵機射擊緩坡（stage 1 冷卻×1.55／彈速×0.82、stage 2 ×1.2／×0.9、stage 3 起原速）。
- 2026-12-21 (weapon system) — Player weapon system modelled on the 1992 arcade original: three primary weapons — Vulcan (default spread), Laser (fast focused bolts) and the signature Plasma Lock-on Laser (homing purple bolts, the Raiden II trademark) — each with its own power level; enemy drops now include colour-coded weapon chips (same colour upgrades that weapon, a different colour swaps to it and restores its stored level) plus P items that boost the current weapon; getting hit resets the current weapon's level; the HUD shows the active weapon and its pips; smoke test extended with 12 weapon assertions (30 total, all pass). 武器系統（對照 1992 街機原作）：三種主武——火神砲（預設散射）、電漿激光（高速集中彈）、質子電漿鎖定雷射（紫色鎖定彈，II 代招牌）——各武器獨立記錄等級；敵機掉落顏色芯片道具（同色升級該武器、異色切換並還原其儲存等級），P 道具提升當前武器；中彈重置當前武器等級；HUD 顯示目前武器與等級色塊；煙霧測試新增 12 項武器斷言（共 30 項全過）。
- 2026-12-21 (bullet-hell density pass) — Enemy bullets now expire after 150 frames with a 120-on-screen cap (previously 320, removed only off-screen); stage 1-3 fire cooldown and bullet speed get a gentle ramp (starting 2.2 / 0.72). 彈幕密度修正：敵彈 150 幀壽命＋畫面 120 顆上限（原 320 且只飞出屏才消失）；stage1-3 射擊冷卻與彈速緩坡（2.2／0.72 起）。
- 2026-12-21 (missiles & bombs rework) — Missiles reworked to the arcade style: fired by the same key as the main gun, unlimited homing volleys, M pickups level them up (levels 1-3: more missiles, more damage); bombs become a typed stock (initial N/N/S, max 5) — N nukes (clears bullets, damages everything), S fires a homing salvo without clearing; bomb drops carry their type; the HUD shows the missile level plus coloured bomb-stock chips; smoke test re-run with 4 new assertions (36 run, all pass). 飛彈改正版样式：與主武同鍵發射、無限追蹤彈幕、M 拾寶升級（1-3 級：彈數與傷害遞增）；炸彈改庫存制分兩種（初始 N/N/S、上限 5）——N 清場全彈傷害／S 追蹤彈幕不清彈；炸彈掉落帶種類；HUD 顯示飛彈等級＋炸彈色票；煙霧測試新增 4 項斷言（36 項全過）。
- 2026-12-22 (refactor & 1:1 pass) — Source refactored into two parts and spliced into the single file (921 lines, zero dependencies); pause unified to a flag so window blur / tab switch, the P key and the touch pause button all agree; touch bomb button fires on press (no phantom queue); weapon-chip colour mapping fixed (chips now resolve to their weapon instead of a raw colour letter); N bombs fully clear enemy bullets; missile/bomb/weapon behaviour aligned to the arcade contract — smoke test extended to 37 assertions, all pass. 重構串接（921 行單檔、零依賴）；暫停統一旗標制（失焦／切頁自動暫停、P 鍵、觸控暫停鍵一致）；觸控炸彈鍵隨按即發；修正芯片顏色映射（chip 正確解析為武器而非顏色代碼）；N 炸彈完全清除敵彈；飛彈／炸彈／武器對齊街機契約——煙霧測試擴至 37 項斷言全過。
