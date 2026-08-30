# ch4 — 第4章「ダリーの隘路」

**Dail Righ, at the head of Strathfillan, August 1306.**

## The situation

What is left of the army is walking west into the mountains, hoping to reach the
Isles and a boat. At Dail Righ they are ambushed — not by the English, who are
sixty miles behind, but by **John MacDougall of Lorn**, whose family is married
into the Comyns and who has been waiting for them.

Two defeats in one summer, and the second one is from countrymen.

## The board — 20×20, tall

A river valley narrowing north to south. `h` 山 walls on both sides with `^` 峰
above them, a single track (`b`) down the middle, `~` water along the west.
Lorn's men are on the slopes; the party is on the track.

**Cavalry is dead weight.** `p_campbell` and `p_atholl` cost 4 per mountain tile
and cannot enter a peak at all. The card says so.

## Objective

| | |
| --- | --- |
| kind | `escape` — **every surviving unit** must reach the south edge |
| label | 「谷を抜けろ。ひとり残らず」 |
| defeat | Robert falls |

The engine's `escape` ends when the lord leaves; ch4 wants the variant where
units already off the board are safe and the chapter ends when the last one is
out. If that is more than the engine has, the fallback is `escape` on Robert
with every unit still on the board counted as lost — which is worse, and truer.

## Roster

Deploy 6. Forced: `p_robert`, `p_fraser`.

`p_fraser` is **taken on turn 8** by script — Simon Fraser was captured in
August 1306 and executed in September. He fights a rearguard and does not come
back. His removal is a `withdraw`; the Part I epilogue text names what happened
to him.

## Events

| turn | what |
| --- | --- |
| 1 | the ambush; `e_lorn` and ten `fighter`/`eArcher` on both slopes |
| 3 | rockfall — `ChapterEvent.terrain` closes two track tiles to `w` |
| 5 | three `berserker` from the north; the party cannot go back |
| 8 | `p_fraser` holds the track and is taken |
| 10 | Lorn stops at the valley mouth |

## The brooch

Lorn's men pull Bruce off his horse and one of them keeps his cloak-brooch. The
Brooch of Lorn is a real object and the MacDougalls still have it. **In the
script it is one line, dropped, and never mentioned again until ch12**, where
Lorn is wearing it.

## What the script carries

- **Scots ambushing Scots**, stated plainly by somebody on the player's side who
  is upset about it, and not softened.
- The band splits here. The women and the older men are sent north to Kildrummy,
  which is ch5, and Robert goes west, which is ch6. The split is a decision
  Robert makes on the board and it is the wrong one.

## Card

「一三〇六年八月、ダリー。追ってきたのは、イングランド人ではなかった。」
