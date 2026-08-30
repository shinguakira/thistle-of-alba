# Schiltron

The mechanic the campaign is built around, and the replacement for everything
retired in [reskin.md](reskin.md).

## The problem it solves

The player never gets a cavalry charge. England always does. A tactical RPG in
which one side simply has better units is not a game, so the answer has to be
that **the player's weak unit becomes strong by standing next to itself**.

That is also what actually happened. A schiltron is a block of long spears,
shoulder to shoulder, several ranks deep. One spearman is nothing. Two hundred
of them is a thing a horse will not go into. Wallace used them standing still at
Falkirk and lost, because standing still is a target for archers. Bruce trained
them to **move**, and that is the difference between ch19 and ch20.

## The rule

For a unit whose class `moveType` is `foot` and whose equipped weapon is a
lance, let

> **`s` = the number of orthogonally adjacent allied units that are also foot
> and lance-equipped** (0–4)

Then:

| | |
| --- | --- |
| defence, when the attacker is `mounted` | `def + s` |
| avoid, when the attacker is `mounted` | `avo + 10 × s` |
| effectiveness | at `s ≥ 2`, the lance is **effective (×3) against `mounted`** |
| crit | unchanged — a schiltron never crits, and that is fine |

Nothing applies against foot or bow attackers. **A schiltron is not armour, it
is an anti-cavalry formation**, and the counter is the one England historically
used: archers. Ch19 has to make that legible — Edward's bowmen shoot into
Randolph's ring and it very nearly works.

## What it does to the board

- **Spearmen have low move (4) and no avoid of their own.** Getting three of
  them adjacent takes two turns of planning and the player pays for it.
- A four-man block occupying a road is the campaign's basic defensive move and
  the reason so many boards are built around a single narrow front.
- The player's own cavalry (Keith's few) becomes a flanking tool, never a
  hammer — it exists to kill the archers who are killing the schiltron.

## Where the campaign teaches it

| ch | lesson |
| --- | --- |
| ch2 | two spearmen in an abbey gate; the tooltip fires the first time `s ≥ 1` |
| ch5 | it is not enough — the formation holds and the chapter is still lost |
| ch10 | the whole army is spears and the king is not there |
| ch12 | spears on a mountain path where cavalry cannot reach them at all |
| ch19 | Randolph's ring in the open, under arrows, against Clifford |
| ch20 | the schiltrons **advance**; the win condition is forward, not survival |

## The one thing the mechanic must not become

A wall the player parks and ignores. The counters are built in: archers ignore
it, foot ignores it, and the objective in ch20 is a `seize` on the far side of
the board, so a block that does not move loses. Every chapter from ch10 on
should have at least one reason to break formation.
