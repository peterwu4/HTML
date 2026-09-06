# Thunderbolt ⚡ 雷電射擊

Standalone vertical-scrolling arcade shooter — one HTML file, zero dependencies: no assets, no libraries, no network. Open it in any modern browser and play.
單一 HTML 檔案的直式捲軸射擊遊戲，完全無外部依賴（無素材、無函式庫、無網路），用瀏覽器開啟即玩。

## Files | 檔案

| File | What it is |
| --- | --- |
| `thunderbolt.html` | The whole game — code, art and sound in one file 遊戲本體 |
| `README.md` | This document 本說明文件 |

## Run | 執行

- Double-click / open `thunderbolt.html` in any modern browser. 直接用瀏覽器開啟即可。
- Hi-score persists per-browser via `localStorage` (key `tb_hi`). 最高分存在瀏覽器 localStorage（鍵名 `tb_hi`）。

## Controls | 操作

| Key | Action |
| --- | --- |
| WASD / Arrow keys | Move 移動 |
| Space / Z / J (hold) | Fire — hold for auto-fire 射擊（按住連發） |
| X / K | Bomb: clears enemy bullets and damages all enemies/boss 炸彈（清彈幕並傷害所有敵機/Boss） |
| P | Pause 暫停（auto-pauses when the tab is hidden 切換分頁時自動暫停） |
| M | Mute / unmute 靜音切換 |
| Enter | Start / retry 開始／重玩 |

## Gameplay | 玩法

- Endless waves of four enemy types — drone, dart, gunner, tank; a boss (THUNDERBOLT MK-N) every 5th wave. 無限波次，四種敵機（無人機、飛鏢、炮手、坦克），每第 5 波出現 Boss。
- The player has 3 HP hearts plus 3 lives; taking a hit grants brief invulnerability, losing all hearts costs a life and resets the weapon to level 1. 玩家有 3 點血量加 3 條命；受擊後短暂无敵，血量歸零扣一條命並把武器重置回等級 1。
- Power-ups: **P** weapon upgrade (4 levels), **H** repair, **B** extra bomb (max 5). 道具：**P** 武器升級（共 4 級）、**H** 修復、**B** 額外炸彈（最多 5）。
- Bosses cycle through bullet patterns — rings, aimed fans and spread bursts — that speed up as their HP drops. Boss HP bar shows at the top during a fight. Boss 循環釋放多種彈幕（環形、指向扇形、散射），血量越低越快；戰鬥時頂部顯示 Boss 血條。

## Tech notes | 技術備註

- Single file: canvas rendering on a fixed 60 Hz step loop; all art is drawn code (no images); audio is a tiny WebAudio oscillator synth with a lookahead scheduler for the music engine. 單一檔案：canvas 以固定 60Hz 步進迴圈渲染；所有圖形皆為程式繪製（無圖片）；音效由 WebAudio 振蕩器合成，音樂引擎使用預排程（lookahead scheduler）。
- Performance guards cap particles and entity counts so heavy bullet-hell frames stay smooth. 粒子與實體數量有上限保護，確保高密度彈幕時依然流暢。

## Change log | 更新記錄

- Initial build — waves, four enemy types, boss every 5th wave, power-ups, bombs, particles / screen shake / flash, synth SFX, hi-score. 初始版本：波次、四種敵機、每第 5 波 Boss、道具、炸彈、粒子／震屏／閃光、合成音效、最高分。
- 2026-09-06 — Relocated to this folder with a dedicated README; audio engine refactored into a schedulable synth (music loop ready), mute key `M` and auto-pause on tab switch added. 遷移至本資料夾並附專屬說明；音訊引擎重構為可排程合成器（音樂迴路就緒），新增靜音鍵 M 與切換分頁自動暫停。
