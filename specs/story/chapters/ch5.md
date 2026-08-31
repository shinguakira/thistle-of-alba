# ch5 — 第5章「キルドラミーの女たち」

**Kildrummy castle, Mar, September 1306.** Then Tain, a week later.

## The situation

The queen, Robert's daughter, his sisters and Isabella MacDuff are sent north
with Nigel Bruce and the Earl of Atholl to hold Kildrummy and then take ship for
Orkney. **Kildrummy is betrayed from inside** — a smith fires the grain store —
and the party that gets away is run down at the sanctuary of Tain.

Nigel Bruce is hanged at Berwick. Atholl is hanged at London, higher than the
rest, because he is related to the English royal house. Elizabeth is held for
eight years. Isabella MacDuff and Mary Bruce are kept in cages hung on castle
walls. Marjorie, aged twelve, is very nearly put in one as well.

## The board — 22×16

Kildrummy: curtain wall, a great hall, a bailey, the grain store (`V`), a
postern at the north. Besiegers outside on all three landward sides. The board
is a castle from the *inside*, which is the only time in the campaign.

## Objective

| | |
| --- | --- |
| kind | `survive` 12 |
| label | 「北の門から逃がせ」 |
| guard | `n_elizabeth`, `n_marjorie` |
| defeat | the guard units fall. Robert is not on this board |

## The chapter cannot be won

Surviving twelve turns ends the chapter. It does not save anybody. The closing
script is the ride to Tain and the sanctuary being broken into, and everyone
named above is taken regardless of how well the board went.

**This has to be honest about itself.** No hidden good ending, no reward for
being fast. What the player's performance changes is exactly one thing: how many
of the *unnamed* garrison get out through the postern, which the epilogue text
counts.

The reason is the rule in `AGENTS.md` — a chapter must not make the next one
impossible. Isabella freed here would have to be somewhere for the next fifteen
chapters, and the campaign has nowhere to put her that is not a lie.

## Roster

Deploy 5, from a restricted pool: `p_nigel`, `p_atholl`, `p_isabella`, `p_hay`,
`p_boyd`. **Robert is not deployable and is not on the board.** Neither is
Campbell, who went west with him, nor James, nor Seton — Christopher Seton is
taken at Loch Doon in the south-west, not here (see [ch4.md](ch4.md)).

`p_nigel` is killed by script on turn 12. `p_atholl` and `p_isabella` leave by
`withdraw` in the closing script. All three drop off the roster; the preparation
screen from ch6 on has three fewer faces and no note on it explaining why.

## Events

| turn | what |
| --- | --- |
| 1 | the siege opens; `e_prince` — Edward of Caernarfon, the future Edward II, aged 22 |
| 3 | the grain store burns. `terrain` rewrites four bailey tiles to `#` |
| 5 | the wall is breached at the south-east; `terrain` opens two `w` tiles |
| 8 | the women move to the postern and the guard units begin acting on their own |
| 12 | survive is met; the closing script is Tain |

## What the script carries

- **The prince is not a monster and is barely interested.** He is twenty-two, he
  is doing what his father sent him to do, and he is courteous to Elizabeth.
  That is the whole of his ch5 characterisation and it is what makes ch20 land.
- Nigel's last scene is with Marjorie and is about something small.
- Isabella is given no speech. She is taken in the middle of a sentence.
- **Robert hears all of it in ch6, from a messenger, in four lines**, and the
  game does not show his face while it happens.

## Card

「一三〇六年九月、キルドラミー。王はそこに居なかった。」
