# Arc Structure

Twenty-one boards: **序章 (ch0), 第1章–第19章 (ch1–ch19), 終章 (ch20)**. Eight
years, 1306 to midsummer 1314. The engine's slots are renumbered `CH0`–`CH20`;
the four spare slots of the old campaign are retired, not filled.

## The shape

| part | chapters | years | the question |
| --- | --- | --- | --- |
| **I — The Killing and the Rout** | ch0–ch5 | 1306 | can he survive what he has done? |
| **II — The Return** | ch6–ch8 | 1307 | can a beaten man fight a different way? |
| **III — The Civil War** | ch9–ch13 | 1307–08 | what is he willing to do to Scots? |
| **IV — The Castles** | ch14–ch18 | 1310–14 | can he take back a country by trickery? |
| **V — Bannockburn** | ch19–ch20 | June 1314 | can he win the battle he never wanted? |

Part I is a **losing streak with a crown in the middle of it**, and it is the
point of the campaign. The player wins ch1 and ch2, then loses ch3, loses ch4,
and fails ch5 no matter what they do. Anyone who reaches ch6 has been taught the
lesson the historical Bruce learned: do not meet this enemy in the open.

## The chapters

| | title | where / when | objective | notes |
| --- | --- | --- | --- | --- |
| ch0 | 序章「何も届かなかった町」 | Lanark, 1305 autumn | `escape` | tutorial; Wallace is already dead |
| ch1 | 第1章「灰色僧の教会」 | Dumfries, 1306-02-10 | `seize` | the murder; then take the castle |
| ch2 | 第2章「石のない戴冠」 | Scone, 1306-03-25 | `survive` 8 | hold the abbey until the crowning |
| ch3 | 第3章「メスヴェンの朝」 | Methven, 1306-06-19 | `escape` | **scripted defeat**; Randolph is taken |
| ch4 | 第4章「ダリーの隘路」 | Dail Righ, 1306-08 | `escape` | Scots ambush Scots; the band splits |
| ch5 | 第5章「キルドラミーの女たち」 | Kildrummy, 1306-09 | `survive` 12 | **cannot be won**; the family is taken |
| ch6 | 第6章「グレン・トルールの湖」 | Glen Trool, 1307-04 | `rout` | first ambush; the player sets it |
| ch7 | 第7章「ラウドン・ヒル」 | Loudoun Hill, 1307-05-10 | `boss` | Valence beaten on chosen ground |
| ch8 | 第8章「バラの砂州で老王が死ぬ」 | Burgh by Sands, 1307-07 | `survive` 10 | Edward I dies offstage on turn 7 |
| ch9 | 第9章「バカンへ」 | Buchan, 1307-12 | `seize` | the civil war opens |
| ch10 | 第10章「病んだ王」 | Inverurie, 1308-05 | `survive` 9 → `rout` | Robert undeployable until turn 5 |
| ch11 | 第11章「バカンの焼き討ち」 | Buchan, 1308 summer | `seize` | **the moral fork**; villages can be burned |
| ch12 | 第12章「ブランダーの隘路」 | Pass of Brander, 1308-08 | `rout` | Lorn rematch; Randolph recruitable |
| ch13 | 第13章「ダンスタフニッジ」 | Dunstaffnage, 1308-08 | `seize` | castle assault, same week |
| ch14 | 第14章「堀を渡る」 | Perth, 1313-01 | `seize` | night wade; ladders |
| ch15 | 第15章「干し草の車」 | Linlithgow, 1313 | `breach` | jam the gate with a wagon |
| ch16 | 第16章「牛の皮」 | Roxburgh, 1314-02 | `seize` | crawl in under hides, Shrove Tuesday |
| ch17 | 第17章「城岩を登る」 | Edinburgh, 1314-03-14 | `seize` | thirty units, no cavalry, night |
| ch18 | 第18章「夏至までの約束」 | Stirling; pact 1313, chapter spring 1314 | `survive` 6 | Edward Bruce's pact; the trap closes |
| ch19 | 第19章「バノックバーンの一日目」 | 1314-06-23 | `survive` 12 | de Bohun duel; Randolph's ring holds |
| ch20 | 終章「バノックバーンの二日目」 | 1314-06-24 | `seize` | the schiltrons advance |

## What carries between chapters

The engine already records named enemies killed (`Campaign.slain`), skips
scripted arrivals (`ChapterEvent.unless`) and keeps the dead off the deployment
list (`Seed.unlessSlain`). Four things use it.

### 1. Randolph — the branch that must not break a chapter

Thomas Randolph is the player's unit in ch3 and is **taken, not killed**. He
appears as an enemy in ch7. From there:

- If the player lets him withdraw, ch12 has James Douglas talk him back and
  ch17's cliff climb is led by Randolph, as it was.
- If the player kills him at Loudoun Hill, `unless: 'e_randolph'` cancels the
  ch12 recruitment, and **ch17 is led by Douglas instead**, with its own script.

Both halves are required. The board of ch17 is identical either way — a chapter
may not be made unwinnable by an earlier one.

### 2. Buchan — the count that darkens the ending

ch11 has nine villages of the Comyn country. Visiting one takes its supplies;
**burning one rewrites the tile to 灰 and raises `harried`.** The chapter is
winnable at `harried: 0`.

| harried | ch12–ch13 | ending |
| --- | --- | --- |
| 0–2 | Comyn remnants reinforce both chapters | the king who was merciful and slower for it |
| 3–6 | one reinforcement wave | the historical middle |
| 7–9 | no reinforcements; ch13 opens with the castle already short of men | the king who broke a province |

### 3. Seton — the defection that has to be earned

Alexander Seton walks into the Scottish camp the night before Bannockburn.
He arrives in ch19 **only if the player has not killed him** in ch14 or ch16,
where he is on the English side. `Seed.unlessSlain`.

### 4. The pact

ch18 is not optional and has no branch. Edward Bruce promises Mowbray that
Stirling will be surrendered if no English army comes by midsummer. The script
plays it as the mistake it was, and it is the reason the last two chapters exist.

## The endings

**Not implemented, and honestly marked.** A scoring pass after ch20 that reads
`harried`, whether Randolph returned, whether Seton came over, and which of the
named companions are alive, and picks among four closing texts. The epilogue
covers 1314–1328 in prose either way: the prisoner exchange that brings Elizabeth,
Marjorie, Christina and the blind Wishart home; Edward Bruce crowned in Ireland
and dead at Faughart in 1318; the Declaration of Arbroath in 1320; and the
Treaty of Edinburgh–Northampton in 1328, in which England finally writes down
that Robert is king. Bruce dies the following year.
