# ch8 — 第8章「バラの砂州で老王が死ぬ」

**Burgh by Sands, on the Solway, 7 July 1307.**

## The situation

Edward I, sixty-eight and unable to sit a horse for more than a few miles, has
himself carried north to finish this personally. He gets as far as the sands at
Burgh, within sight of Scotland, and dies there of dysentery. He leaves an order
that his bones be carried at the head of the army until the Scots are beaten.
His son ignores it and goes home.

**Robert is not present and never learns most of this.** The chapter is a raid
on the vanguard's crossing, and the player finds out the old king is dead the
same way the raiders did: the enemy stops.

## The board — 24×16

Tidal sand (`s`) and shallow water (`~`) with a causeway of `b` road through it.
Wide, flat and almost empty — the emptiest board in the campaign, on purpose,
because the chapter is about something happening somewhere else.

## Objective

| | |
| --- | --- |
| kind | `survive` 10 |
| label | 「渡しを十度、押さえる」 |
| defeat | Robert falls |

## Roster

Deploy 8. Forced: `p_robert`, `p_james`. `p_lamberton` joins on turn 3, walking
up the causeway from the English side with a safe-conduct nobody honours.

## Events

| turn | what |
| --- | --- |
| 1 | `e_botetourt` holds the far bank with twelve; the tide is out |
| 4 | the tide. `terrain` rewrites the outer sand ring to `~` over two turns, and the board gets smaller |
| 7 | **the enemy stops.** No script yet — the English units switch to `stationary` AI and do not attack |
| 8 | a rider reaches Botetourt. One line of dialogue, from him, not to the player |
| 10 | survive is met; the English withdraw without being beaten |

## Design note — turn 7

The three turns between the enemy going still and anybody explaining it are the
chapter. **Do not put a log line on turn 7.** The player should be told nothing
and should work out that something is wrong from the AI alone.

## What the script carries

- **Nobody on the player's side cheers.** The most dangerous man in their lives
  has died of an illness, in bed, out of reach, and what they feel about it is
  complicated and mostly to do with having wanted to do it themselves.
- Lamberton's arrival puts a churchman back in the party after Wishart, and the
  script is careful that he is not a replacement for Wishart.
- The Part II closing text: Edward II is king, the army has gone south, and for
  the first time since the crowning there is nothing coming north. **Robert
  turns around and looks at Scotland**, which is the transition into Part III.

## Card

「一三〇七年七月、ソルウェイの砂州。老王は、海の見えるところで死んだ。」
