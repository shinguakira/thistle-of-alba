# ch3 — 第3章「メスヴェンの朝」

**Methven, near Perth, 19 June 1306.** Twelve weeks after the crowning.

## The situation

Bruce offers Aymer de Valence battle outside Perth. Valence declines, politely,
saying the day is late — and attacks before dawn the next morning while the
Scots are dispersed and unarmoured.

This is not treachery by the standards of the war. It is a commander refusing to
fight on his enemy's terms, which is precisely what Bruce will spend the rest of
the campaign doing. **The script must not call it dishonourable.** The player's
units will.

## The board — 24×16

Open field. The most open board in the campaign and the only one in Part I. A
wood at the west edge (`f`), a road east to Perth, and nothing to stand behind.

## Objective

| | |
| --- | --- |
| kind | `escape` — the wood at the west edge |
| label | 「西の森まで退け」 |
| defeat | Robert falls |

**A scripted defeat that the player still plays.** Reaching the wood is winning;
the campaign still loses the battle. The chapter is about what it costs to get
four units off a field.

## Roster

Deploy 6. Forced: `p_robert`, `p_thomas`.

`p_thomas` is **removed by script on turn 6**, wherever he is standing and
whatever his HP — unhorsed and taken. If he is already dead, the script is
skipped and he never appears again; that is the branch and it starts here.

## Events

| turn | what |
| --- | --- |
| 1 | dawn; the party starts scattered, in three groups, unable to reach each other |
| 2 | `e_valence` and twelve English commit; four `paladin` on the road |
| 4 | two `sniper` on the north ridge — the first archers who really hurt |
| 6 | `p_thomas` is taken. `withdraw`, not `kill` — nothing is recorded in `slain` |
| 8 | Valence stops pursuing at the treeline and says so |

## Design note — starting scattered

The three start groups are the whole difficulty. The player cannot form a
schiltron in the first three turns because the spearmen are not adjacent and
cannot become adjacent, which is exactly the state Bruce's army was caught in.

## What the script carries

- **Valence's one paragraph.** He is given the clearest statement of the English
  case in the campaign — the oaths, the murder, the law — and then he attacks.
  Nobody answers it. Robert does not try.
- Thomas Randolph's capture is loud and public and Robert cannot reach him.
- The end-of-chapter text is not encouraging. The campaign is losing and says so.

## Card

「一三〇六年六月十九日、メスヴェン。夜が明けきる前だった。」
