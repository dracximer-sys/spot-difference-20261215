# TWIN TIDE — spot what the tide changed

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/dracximer-sys/spot-difference-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/dracximer-sys/spot-difference-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

**BLINK COMPARE spot-the-difference: 24 Nusantara scenes, 168 differences
(7 per scene, one of each type), 4 lenses, 12 draft cards, 7 ranks.**

Two panels show the same harbor, market, temple yard, rice terrace or night
market — before and after the tide. Exactly 7 things changed. Find them all
before the 90-second tide clock runs out.

## The named mechanic: BLINK COMPARE [B]

Press **B** and the right panel blinks between BEFORE and AFTER for 6 seconds.
Changed pixels jump out at your eyes the way astronomers blink-compare star
plates to find moving objects. It is the fastest honest way to spot a swap —
but charges are limited, so spend them where your eyes stall.

## How to play

- Click a difference in **either** panel. Found differences ring green in both.
- Every scene hides exactly 7 differences, one of each type: **color swap,
  missing object, added object, moved object, count change, sign text change,
  pattern change**.
- Misclick: −25 score, −3s, streak breaks. Streaks pay growing bonuses.
- Clear a scene, then **draft 1 of 2 tide cards** — every gain carries a BUT
  ("+2 BLINK charges BUT the clock runs 10% faster").
- Debrief after a failed or final scene: stars, breakdown by difference type,
  accuracy, best streak, advice naming your weakest read, and scene history.
- Climb 7 ranks from Tide Watcher to Legend of the Twin Tide across all
  24 scenes.

## The 4 lenses (all real, all charged)

| Lens | Key | Effect |
| --- | --- | --- |
| BLINK COMPARE | B | Right panel blinks BEFORE/AFTER for 6s |
| MAGNIFIER | Z | 2x lens follows your cursor for 8s |
| HINT RING | H | Pulsing ring circles one unfound difference for 2.5s |
| FREEZE FRAME | F | Tide clock stops for 8s |

## Content, counted from the code

- **24 scenes** (Sunda Kelapa harbor, Beringharjo market, Prambanan temple
  yard, Tegalalang rice terraces, night market, fishing beach, old station,
  village garden, Kapuas river dock, Dieng, spice market, lighthouse point,
  bamboo grove, coffee plantation, Pelabuhan Ratu sunset, flower market,
  Kota Tua, mangrove shore, Merapi foothills, fish market, Kuta, tea garden,
  lantern festival, final estuary), each with its own palette, sign board,
  ground type and object mix, ~45 vector objects per panel.
- **168 differences** = 24 scenes × 7, exactly one of each of the 7 types in
  every scene, generated deterministically from a seed (mulberry32).
- **12 draft cards**, pick 1 of 2, every card a real trade-off with a BUT.
- **7 ranks**, **4 lenses**, timer, misclick penalty, streak/combo, dense HUD
  (scene, found x/7, time, score, streak, rank, lens charges) and a content
  footer strip on every screen. Full English UI, WebAudio synth sound (M mute).

## Run it

```sh
node serve.ts          # http://127.0.0.1:8080
node tools/autopilot.mjs   # clicks all 168 differences, records misclicks
node tools/dossier.mjs     # deterministic JSON dossier (same bytes every run)
```

Screenshot states: `?shot=menu|play|draft|debrief&seed=1`.
The play shot catches BLINK COMPARE mid-blink on the AFTER phase with three
differences already ringed.

Plain canvas + ES modules, no dependencies, works offline. MIT licensed.
