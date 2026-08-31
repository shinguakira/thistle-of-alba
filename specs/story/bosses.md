# Bosses

One per board, plus the two who recur. Ids are `e_` prefixed. Every one of them
is a real person and keeps their real name.

| ch | boss | class | who |
| --- | --- | --- | --- |
| ch0 | `e_hazelrig` ヘイゼルリグ | `general` | sheriff of Lanark, and son of the sheriff Wallace killed here in 1297 |
| ch1 | `e_comyn_r` ロバート・コミン | `paladin` | Red Comyn's uncle, who drew first |
| ch1 | `e_constable` 城代 | `general` | holds Dumfries castle; **can be talked down** and released, as the justices were |
| ch2 | `e_mowbray_j` ジョン・モーブレー | `paladin` | sent to break up the crowning |
| ch3 | `e_valence` ヴァレンス | `paladin` | **recurs at ch7** |
| ch4 | `e_lorn` ジョン・マクドゥーガル | `berserker` | **recurs at ch12** |
| ch5 | `e_prince` エドワード王子 | `greatKnight` | **returns as `e_edward2` at ch20** |
| ch6 | `e_clifford` クリフォード | `paladin` | **recurs at ch19** |
| ch7 | `e_valence` ヴァレンス | `paladin` | rematch; leaves the campaign |
| ch8 | `e_botetourt` ボートート | `general` | the rearguard; the real event is offstage |
| ch9 | `e_brechin` デイヴィッド・ド・ブレヒン | `paladin` | Buchan's nephew, holding the hall |
| ch10 | `e_buchan` バカン伯 | `paladin` | **recurs at ch11** |
| ch11 | `e_buchan` バカン伯 | `paladin` | driven out, not killed — he dies in England, 1308 |
| ch12 | `e_lorn` ジョン・マクドゥーガル | `berserker` | rematch above Loch Awe |
| ch13 | `e_lorn_a` アレグザンダー・マクドゥーガル | `general` | the father, in the sea-castle |
| ch14 | `e_oliphant` オリファント | `general` | **a Scot holding Perth for England** |
| ch15 | `e_linlithgow` 城代 | `general` | unnamed in the record; the peel's constable |
| ch16 | `e_fiennes` フィエンヌ | `mercenary`-statted `general` | Gascon, holds Roxburgh |
| ch17 | `e_lubaud` リュボー | `general` | Gascon, holds Edinburgh |
| ch18 | `e_mowbray_p` フィリップ・ド・モーブレー | `paladin` | makes the pact; **survives, and fights on the English side at ch20** |
| ch19 | `e_bohun_h` ヘンリー・ド・ボーアン | `paladin` | the duel; and `e_clifford` + `e_beaumont` against Randolph's ring |
| ch20 | `e_gloucester` グロスター伯 | `greatKnight` | dies in the first charge, as he did |
| ch20 | `e_edward2` エドワード2世 | `greatKnight` | the seize target; **withdraws, is not killed** |

## The two who recur, and why

**Valence (ch3, ch7)** is the campaign's proof that the protagonist has learned
something. Same commander, same army, opposite result, and the only variable is
that Bruce chose the ground the second time. Ch7's card should not say so.

**Lorn (ch4, ch12)** is the same trick on the same terrain type. Ch4 is a pass
with the player at the bottom of it. Ch12 is a pass with the player at the top.

## Bosses who are not killed

Four leave the board alive, and each needs `ChapterEvent.withdraw`:

- `e_randolph` at ch7 — so he can be recruited at ch12
- `e_buchan` at ch11 — he flees to England and dies there within the year
- `e_mowbray_p` at ch18 — he surrenders Stirling after ch20 and changes side
- `e_edward2` at ch20 — the final boss escapes, because he did, and because the
  war has fourteen more years to run

**A boss who withdraws must not be recorded in `Campaign.slain`.** If the player
kills any of them on the board instead, that is a legitimate outcome and the
later chapter reads the flag — except `e_edward2`, who is unkillable on the ch20
board and is a `seize` target rather than a `boss` objective.

## Edward I

**Never a boss and never on a board.** He is the pressure over Parts I and II
and he dies offstage in ch8, on the sand at Burgh by Sands, in sight of the
country he spent eighteen years trying to hold. The chapter tells the player by
having the enemy stop attacking.
