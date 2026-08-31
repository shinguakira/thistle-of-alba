# ch7 — 第7章「ラウドン・ヒル」

**Loudoun Hill, Ayrshire, 10 May 1307.** Valence again.

## The situation

Bruce sends Valence a challenge to fight at Loudoun Hill on a named day, and
then spends three days digging. The ground is a neck of dry land between two
bogs; he cuts three ditches across it from either side, leaving a front so
narrow that Valence's superior numbers can only arrive a few ranks at a time.

Valence comes anyway, because a commander who declines a second offered battle
against a man he has already beaten has a different problem.

## The board — 24×18

A road running west to east across the middle. **Bog either side of it** — this
is where `m` カース first appears (see [reskin.md](../reskin.md#new-terrain--the-carse)).
Three ditch lines cut the road at intervals: each is two `~` tiles with a
one-tile gap, and the gaps do not line up.

The player starts west of the third ditch. The front is four tiles wide.

## Objective

| | |
| --- | --- |
| kind | `boss` — `e_valence` |
| label | 「ヴァレンスを討て」 |
| defeat | Robert falls |

## Roster

**Compressed.** Robert Keith comes over to Bruce around 1308–09, not at Loudoun
Hill in May 1307; he is a year and a half early here, and that is a deliberate
trade — the campaign needs its cavalry commander before Part III and there is no
better door for him than the chapter that proves ditches beat horse.

Deploy 8. Forced: `p_robert`. `p_keith` defects on turn 5 —
`ChapterEvent.defect` on a `cavalier` who has been visible in the English line
since turn 1, and who is the reason the player should not blanket the east side
with fire.

`e_randolph` is on this board. See the branch below.

## Events

| turn | what |
| --- | --- |
| 1 | Valence commits the cavalry at the first ditch and loses it there |
| 3 | English foot cross on the flanks and enter the carse, where they stall |
| 5 | `p_keith` defects with two `cavalier` |
| 6 | `e_randolph` **withdraws** unless already killed |
| 8 | Valence takes the front personally |

## The Randolph branch

`e_randolph` is a named `paladin` on the English right, and the script points at
him on turn 1 so the player knows exactly who he is. He leaves on turn 6 by
`ChapterEvent.withdraw`.

- **left alive** → ch12 recruits him back, and ch17 is his chapter
- **killed** → `Campaign.slain` records `e_randolph`; ch12 skips the recruitment
  via `unless`, and ch17 runs its Douglas variant

Killing him is not punished and is not called a mistake. It is a decision about
a man who is currently trying to kill your king.

## What the script carries

- **The three days of digging**, shown, not summarised. The chapter opens with
  the ditches already there and Douglas complaining about his hands.
- Valence and Robert do not speak before the battle. They speak after, briefly,
  and Valence is the one who ends it.
- Keith's reason for changing sides is about the ditches: he has just watched
  heavy cavalry become useless and drawn the obvious conclusion.

## Card

「一三〇七年五月十日、ラウドン・ヒル。三日かけて、地面のほうを直した。」
