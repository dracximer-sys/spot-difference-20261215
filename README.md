# TWIN TIDE — spot what the tide changed

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/dracximer-sys/spot-difference-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/dracximer-sys/spot-difference-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

**BLINK COMPARE + TIDE CALL spot-the-difference: 36 Nusantara scenes, 252
differences (7 per scene, one of each type), 6 tide states, 4 lenses, a
coin shop economy, 12 persistent draft supply cards, a 36-stamp collection
log, and 7 ranks. Progression is the game.**

Two panels show the same harbor, market, temple yard, rice terrace or night
market — before and after the tide. Exactly 7 things changed. Read the
scene's tide state, spend your lenses where they are strong, earn coins,
shop between scenes, and stamp every scene in your collection log.

## The named mechanic: BLINK COMPARE [B]

Press **B** and the right panel blinks between BEFORE and AFTER. Changed
pixels jump out at your eyes the way astronomers blink-compare star plates
to find moving objects. Charges are limited — and how long the blink lasts
depends on the tide state you are standing in.

## The second named mechanic: TIDE CALL [C]

Spotting a change is easy. **Naming** it is the skill. Press **C** (or click
a type chip in the TIDE CALL strip under the lenses) to call the type of
your next find — Color, Missing, Added, Moved, Count, Sign or Pattern —
*before* you click it. A right call pays **+50 score and double coins** and
builds your **CALL CHAIN**; finding a different type resets the chain (the
call stays armed). Every scene opens with the richest call armed — Pattern,
16 coins, the hardest read — so re-calling to an easier type is a real
trade-off on every find: Color pays only 8. The strip shows all 7 types
with coin values, the armed call lit, found types ticked off, and your
chain — the decision is on screen the whole scene.

## Read the condition: 6 tide states

Every scene rolls one tide state (6 scenes each). The HUD chip names it and
every lens button shows its effectiveness % under that condition.
Effectiveness really scales lens duration, hint-ring radius and magnifier
zoom — and the condition shrinks the click target of the difference type it
hides, so reading the condition tells you what to lens.

| Tide state | BLINK | MAGNIFIER | HINT | FREEZE | The read |
| --- | --- | --- | --- | --- | --- |
| Dawn | 100% | 110% | 100% | 100% | Soft first light, every lens reads true |
| Fog | **140%** | 55% | 90% | 100% | Magnifier weak, blink jumps out; sign text harder |
| Dusk | 110% | 80% | **145%** | 100% | Color swaps harder to click, hint rings bloom wider |
| Night Market Glow | 90% | **135%** | 110% | 90% | Pattern swaps harder, magnifier cuts through |
| Rain Squall | 65% | 90% | 120% | **140%** | Blink smears, freeze frame is precious |
| Golden Noon | 115% | 115% | 85% | 85% | Hard light, everything sharp, nothing free |

The draft + shop screen names the **next** scene's tide state, so you shop
for the condition you are about to enter.

## Shop economy: coins in, power out

Finds pay coins by difference type — pattern 16, moved 14, missing 12,
count 11, added 10, sign 9, color 8 (80 coins per perfect scene, +25 clear
bonus, 60 starting purse). Between scenes the **LENS SHOP** sells:

- **Charge packs** — +2 BLINK (40 coins), +2 MAGNIFIER (35), +2 HINT (45),
  +2 FREEZE (40).
- **Permanent upgrades (stack by level)** — WIDE HINT RING +40% radius
  (120 coins), EXTRA TIME +10s per scene clock (100), LONG BLINK +2s blink
  (110).

## Persistent draft supplies + collection log

Clear a scene, then **draft 1 of 2 supply cards** — every gain carries a
BUT ("+2 BLINK charges BUT the clock runs 10% faster"). Drafted cards are
**persistent supplies**: they stack in the supplies strip on the play HUD,
draft screen and debrief (icon + name), and their effects stay live across
every later scene.

Clearing a scene stamps it (1-3 stars) in the **collection log** — 36 stamp
slots shown on the debrief, with your progression count in the play HUD.
Failed scenes stamp an X. Collect all 36.

## How to play

- Click a difference in **either** panel. Found differences ring green in both.
- **TIDE CALL [C]**: call the type of your next find before clicking it —
  right call +50 and double coins, chain builds; wrong type resets the chain.
- Every scene hides exactly 7 differences, one of each type: **color swap,
  missing object, added object, moved object, count change, sign text change,
  pattern change**.
- Misclick: -25 score, -3s, streak breaks. Streaks pay growing bonuses.
- Between scenes: draft a supply card, then shop with your coins.
- Debrief after a failed or final scene: stars, breakdown by difference
  type, accuracy, best streak, coins earned, shop upgrade levels, supplies,
  collection log, and advice naming your weakest read.
- Climb 7 ranks from Tide Watcher to Legend of the Twin Tide (12,000+)
  across all 36 scenes.

## The 4 lenses (all real, all charged, all tide-scaled)

| Lens | Key | Base effect |
| --- | --- | --- |
| BLINK COMPARE | B | Right panel blinks BEFORE/AFTER for 6s x tide % |
| MAGNIFIER | Z | Lens follows your cursor for 8s x tide %, zoom shrinks in fog |
| HINT RING | H | Pulsing ring circles one unfound difference, radius x tide % |
| FREEZE FRAME | F | Tide clock stops for 8s x tide % |

## Content, counted from the code

- **36 scenes** (Sunda Kelapa harbor, Beringharjo market, Prambanan temple
  yard, Tegalalang rice terraces, night market, fishing beach, old station,
  village garden, Kapuas river dock, Dieng, spice market, lighthouse point,
  bamboo grove, coffee plantation, Pelabuhan Ratu sunset, flower market,
  Kota Tua, mangrove shore, Merapi foothills, fish market, Kuta, tea garden,
  lantern festival, floating market, train crossing, waterfall trail, salt
  fields, wayang stage, cliff temple, bat cave, pearl harbor, durian
  orchard, kite festival, canal town, moonlit pier, final estuary), each
  with its own palette, sign board, ground type, object mix and tide state,
  ~45 vector objects per panel.
- **252 differences** = 36 scenes x 7, exactly one of each of the 7 types in
  every scene, generated deterministically from a seed (mulberry32).
- **6 tide states** changing lens effectiveness % and hiding one diff type.
- **Shop economy**: 7 shop items (4 charge packs + 3 permanent upgrades),
  coin values per difference type, clear bonus, starting purse.
- **12 draft supply cards**, pick 1 of 2, persistent and stacking.
- **TIDE CALL**: 7 callable types, +50 score and double coins per right
  call, CALL CHAIN tracked into the debrief (right calls + best chain).
- **Collection log**: 36 stamp slots. **7 ranks**, **4 lenses**, timer,
  misclick penalty, streak/combo, dense HUD (scene, progression stamps,
  found x/7, time, score, streak, rank, tide-state chip, supplies strip,
  coin purse, lens charges + effectiveness %) and a content footer strip on
  every screen. Full English UI, WebAudio synth sound (M mute).

## Run it

```sh
node serve.ts          # http://127.0.0.1:8080
node tools/autopilot.mjs   # clicks all 252 differences, counts coins, records misclicks
node tools/dossier.mjs     # deterministic JSON dossier (same bytes every run)
```

Screenshot states: `?shot=menu|play|draft|debrief&seed=1`.
The play shot catches BLINK COMPARE at 140% in Fog with the tide-state chip,
supplies strip and coin purse on the HUD, and the TIDE CALL strip armed with
a live CHAIN x2; the draft shot shows the supply draft and the LENS SHOP
side by side.

Plain canvas + ES modules, no dependencies, works offline. MIT licensed.
