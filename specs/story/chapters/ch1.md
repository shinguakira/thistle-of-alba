# ch1 — 第1章「灰色僧の教会」

**Dumfries, 10 February 1306.**

## The situation

Bruce and John "Red" Comyn — the two men with a claim and a following — meet at
the Greyfriars church in Dumfries, while the English justices are holding court
in the town's castle a few streets away. The record does not agree on what was
said. It agrees on what happened: they quarrelled, Bruce stabbed Comyn in front
of the high altar, and walked out.

Outside, he told his men he was not sure he had killed him. **Roger de
Kirkpatrick** said he would make sure, went back in, and came out again.
Comyn's uncle **Sir Robert Comyn** drew on them and was cut down by
**Christopher Seton**, Bruce's brother-in-law.

**And then Bruce did not run.** He took the castle. The justices inside were
surrounded, surrendered, and were let go south. That is why this chapter is a
seize and not an escape: a man who has just done murder in a church has to hold
something by nightfall or nobody follows him tomorrow.

## The board — 20×14, no scroll

The friary and its churchyard at the south. Four streets north through the town.
**The castle at the north-west**, one gate, a hall with the constable on the
throne. Buildings are `w`, streets `_`, churchyard `,`.

Two `V` villages: a smith who arms the party, and a house that will not open.

## Objective

| | |
| --- | --- |
| kind | `seize` — the castle hall (4, 1) |
| label | 「城を制圧せよ」 |
| defeat | Robert falls |

## Roster

Deploy 7. Forced: `p_robert`. **`p_kirkpatrick` and `p_seton_c` are deployable
from this chapter** — both were at Dumfries and both are in the opening script,
so they are on the preparation list rather than walking on mid-battle.

**James Douglas and Bishop Wishart are not here.** Douglas joins Bruce on the
road to Scone in March; Wishart absolves him at Glasgow and produces the robes
there. Both are `joinsAt: 2`.

## Events

| turn | what |
| --- | --- |
| 1 | `e_comyn_r`, four `mercenary` and one `eArcher` in the town; three `soldier` inside the castle |
| 3 | town garrison — two `soldier` from the east edge |
| 5 | two `cavalier` follow |
| 8 | two more `soldier` out of the friary itself — the way the party came in |

## The constable

`e_constable` sits on the throne and does not move. **He can be talked down**
(`recruitableBy: 'p_robert'`) — the justices came to read documents, not to
fight, and in the record they surrender and are released. Killing him also takes
the castle. The chapter does not say which is right.

## What the script carries

- **No justification.** Robert does not explain, then or ever. The nearest thing
  to an account is his own 「仕留めたかどうかは、分からん」 and Kirkpatrick's
  reply, which is four words in the record and one line here.
- **Peebles, 1299.** Comyn seized Bruce by the throat at a council seven years
  before this, and had to be pulled off. He says so himself, in the church,
  which is the last thing he gets to say.
- Seton is the one who notices the town has turned. He is married to Robert's
  sister and calls him 義兄上; both of those matter in Part I.
- The closing scene sets up Glasgow and then Scone, and Wishart's robes are
  named before he appears.

## Card

「一三〇六年二月十日、ダンフリーズ。灰色僧の教会で。」
