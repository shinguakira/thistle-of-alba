# Roster

Twenty-four playable units. **Twenty-two are real people**; the two invented
ones say so in their row and exist because the record does not name a rank-and-
file Ettrick archer or a Carrick spearman, and the roster needs both.

`id` is the code name, `name` is the katakana the game prints. `joinsAt` is
0-based, so 序章 is 0 and 第1章 is 1.

## Part I — the band that loses (ch0–ch5)

| id | name | class → promotion | joins | fate |
| --- | --- | --- | --- | --- |
| `p_robert` | ロバート | `lord` → `masterLord` | ch0 | the campaign |
| `p_edward` | エドワード | `fighter` → `warrior` | ch0 | survives to ch20; dies in Ireland, 1318 (epilogue) |
| `p_nigel` | ニール | `knight` → `general` | ch0 | **killed in ch5**, scripted |
| `p_campbell` | キャンベル | `cavalier` → `paladin` | ch0 | survives; marries Robert's sister Mary |
| `p_fraser` | フレイザー | `fighter` → `warrior` | ch0 | **taken in ch4**, executed September 1306 |
| `p_kirkpatrick` | カークパトリック | `fighter` → `warrior` | ch1 | survives |
| `p_seton_c` | セトン | `cavalier` → `paladin` | ch1 | Christopher Seton, Robert's brother-in-law; **taken and executed, 1306** |
| `p_wishart` | ウィシャート | `bishop`, pre-promoted | **ch2** | leaves after ch2; returns blind in the epilogue |
| `p_james` | ジェイムズ | `thief` → `assassin` | **ch2** | survives; the campaign's second lead |
| `p_hay` | ヘイ | `knight` → `general` | ch2 | survives |
| `p_boyd` | ボイド | `fighter` → `warrior` | ch2 | survives |
| `p_atholl` | アソル | `cavalier` → `paladin` | ch2 | **taken in ch5**, hanged at London |
| `p_isabella` | イザベラ | `troubadour` → `valkyrie` | ch2 | **taken in ch5**; does not return |
| `p_thomas` | トマス | `cavalier` → `paladin` | ch2 | **taken in ch3**; see the branch below |

**Two men who are in ch1 and are not in ch2's list**, because the record puts
them at Dumfries and nowhere near Scone six weeks later:

- **Roger de Kirkpatrick** is the man who went back into the church. The whole
  of what he says in the record is that he would make sure.
- **Christopher Seton** killed Sir Robert Comyn outside the door. He is married
  to Robert's sister Christian, holds land in England, and loses all of it.
  Not to be confused with **Alexander Seton** (`p_seton`), who comes over the
  night before Bannockburn in ch19.

**James Douglas and Robert Wishart join at ch2, not ch1.** Douglas rides in on
the road to Scone in March; Wishart absolves the murder at Glasgow and produces
the vestments and the banner he had been keeping since 1296. Putting either of
them in Dumfries was wrong and has been corrected.

**Never playable.** Three people appear on boards and are never units:

- `n_elizabeth` エリザベス (the queen) and `n_marjorie` マージョリー (the
  daughter, a child) are `objective.guard` entries in ch5, and the chapter is
  written so that guarding them fails. See [chapters/ch5.md](chapters/ch5.md).
- `n_francis` フランシス knows the way up Castle Rock. He walks the climb ahead
  of the party in ch17, cannot be given an order, and leaves when it ends.

## Part II — the Isles and the return (ch6–ch8)

| id | name | class → promotion | joins | note |
| --- | --- | --- | --- | --- |
| `p_angus` | アンガス・オグ | `fighter` → `berserker` | ch6 | Lord of the Isles; brings the galleys |
| `p_christina` | クリスティーナ | `archer` → `sniper` | ch6 | of Garmoran; supplies the return |
| `p_keith` | キース | `cavalier` → `paladin` | ch7 | defects turn 5; commands the horse at ch20 |
| `p_lamberton` | ランバートン | `cleric` → `bishop` | ch8 | comes and goes historically; here he stays |

## Part III — the civil war (ch9–ch13)

| id | name | class → promotion | joins | note |
| --- | --- | --- | --- | --- |
| `p_maurice` | モーリス | `monk` → `bishop` | ch9 | Abbot of Inchaffray; blesses the line at ch20 |
| `p_thomas` | トマス | `cavalier` → `paladin` | ch12 | **returns** — `unless: 'e_randolph'` |
| `p_dougal` | ドゥガル | `knight` → `general` | ch12 | **invented.** A Lorn spearman who comes over after Brander |
| `p_walter` | ウォルター | `cavalier` → `paladin` | ch13 | Walter Stewart, young; marries Marjorie after the war |

## Part IV–V — the castles and the field (ch14–ch20)

| id | name | class → promotion | joins | note |
| --- | --- | --- | --- | --- |
| `p_bunnock` | バノック | `fighter` | ch15 only | the carter; a guest unit, leaves after the gate |
| `p_ettrick` | エトリック | `archer` → `ranger` | ch16 | **invented.** The forest bowmen need a face |
| `p_seton` | セトン | `knight` → `general` | ch19 | **`unlessSlain`** — dead in ch14/ch16, never arrives |
| `p_neil_fleming` | フレミング | `knight` | ch18 | one-chapter guest at Stirling |

## The Randolph branch

`p_thomas` is on the player's side in ch2–ch3, is removed by script at Methven,
and comes back as `e_randolph` on the ch7 board. The engine needs
`ChapterEvent.withdraw` for the ch7 exit (see [reskin.md](reskin.md#engine-asks));
without it, a scripted `kill` would wrongly record him in `Campaign.slain`.

- **let him go** → ch12 recruits him, ch17 is his chapter
- **kill him at Loudoun Hill** → ch12 skips the recruitment, ch17 is Douglas's

## Deployment

Deploy counts rise with the army: 4 in ch0, 6 through Part I, 8 in Part II,
10–12 in Part III, back down to **6 in ch16 and 8 in ch17** because those are
infiltrations, and 12 in ch19–ch20. Full table in
[chapter-scale.md](chapter-scale.md).

**Robert is forced in every chapter except ch10**, where he is undeployable
until turn 5 and then walks on as a reinforcement. That is the whole point of
that chapter and it needs `forced` to be absent rather than special-cased.
