# Re-skin — what stays, what goes, what the engine still needs

The engine was built for a fantasy island. This campaign is 1306 and has no
magic in it. Almost all of the change is `name` strings in `src/data/classes.ts`
and `src/data/terrain.ts`; the arithmetic in `specs/systems/` is untouched.

## Classes kept, renamed

| id | was | is | note |
| --- | --- | --- | --- |
| `lord` / `masterLord` | ロード / マスターロード | 伯 / 国王 | Robert only; promotes at ch14 |
| `cavalier` / `paladin` | ソシアルナイト / パラディン | 従騎士 / 騎士 | both sides |
| `greatKnight` | グレートナイト | 重装騎士 | English only |
| `knight` / `general` | アーマーナイト / ジェネラル | **槍兵 / 槍隊長** | the schiltron line — see below |
| `fighter` / `warrior` / `berserker` | 戦士 / 勇者 / バーサーカー | 戦士 / 勇士 / 斧兵 | Carrick, the Isles, Lorn |
| `archer` / `sniper` / `ranger` | — | 弓兵 / 射手 / 弓騎兵 | England has more and better |
| `thief` / `rogue` / `assassin` | 盗賊 / — / アサシン | **斥候 / 遊撃兵 / 刺客** | Douglas's line; carries Part IV |
| `cleric` / `bishop` | 僧侶 / 司教 | unchanged | Wishart, Lamberton, Maurice |
| `monk` | 修道士 | unchanged | staff only — see the weapons note |
| `troubadour` / `valkyrie` | トルバドール / ヴァルキュリア | 従軍医 / 医師長 | Isabella |
| `dancer` | 踊り子 | 楽士 | a harper; refreshes, does not fight |
| `soldier` / `mercenary` / `brigand` / `eArcher` | — | unchanged | enemy rank and file |

### `knight` becomes a player class

It currently has no `promotion` entry because it was enemy-only. It needs one —
`{ item: 'masterSeal', options: ['general'] }` — and `general` needs player
stats. This is the campaign's most-used class and four named units take it.

## Retired

| | why |
| --- | --- |
| `mage`, `sage`, `mageKnight`, `shaman` | there is no magic in 1306 |
| `pegasus`, `falcoknight`, `wyvernKnight` | no fliers; `moveType: 'flier'` goes unused |
| `revenant`, `bael`, `mogall`, `gargoyle`, `colossus` | no monsters |
| weapon kinds `anima`, `light`, `dark`, `monster` | with the classes |
| terrain `#` 灰, `x` 裂け目, `R` 岩の面, `H` 聖域 | `#` is **kept and re-used**; see below |

**Cost of retiring magic:** `res` becomes nearly dead, the magic half of the
weapon triangle goes unused, and `bishop`/`sage` lose their attack role. The
staff stays because a game without healers is a different game; the fiction is
medicine and prayer and no line of dialogue may call it anything else.

`#` 灰 keeps its stats (`def -1`, `avo -10`) and becomes **burnt ground**. Ch11
writes nine village tiles to it. `blight: 0.1` is dropped — burnt fields do not
poison the people standing on them.

## New terrain — the carse

Bannockburn does not work without wet ground that stops horses.

```
m  カース   def 0  avo 0  cost [2, 6, 1]   ── flat, soaked, cut by burns
```

Foot crosses it slowly. Mounted effectively cannot — 6 exceeds every mounted
move in the game, so a `paladin` entering a carse tile ends its turn there. That
is exactly what the ground did to Edward's cavalry, and it is the whole of ch20's
board design.

Also wanted, and smaller: `k` 堀 (moat) for ch14, identical to `~` 水辺 but
crossable on foot at cost 4, because Perth was taken by wading.

## Engine asks

Three, and they are the only code the campaign needs beyond data.

1. **`ChapterEvent.withdraw?: string`** — remove a unit from the board without
   recording it in `Campaign.slain` and without granting experience. Four bosses
   leave alive (see [bosses.md](bosses.md#bosses-who-are-not-killed)) and a
   scripted `kill` would poison every flag that reads `slain`.

2. **The schiltron bonus** in the combat forecast and resolution — the rule is
   in [schiltron.md](schiltron.md#the-rule). It has to appear in the forecast
   window or the player cannot plan around it.

3. **A village that can be burned.** `Village` currently gives a weapon, a
   potion or a line. Ch11 needs a second choice on the same tile that rewrites
   the tile to `#` and increments a campaign counter. The counter is the only
   new field on `Campaign`.

Everything else — `objective.guard`, `ChapterEvent.terrain`, `unless`,
`Seed.unlessSlain`, triggered reinforcements — already exists and the campaign
was designed to the shape the engine already has.
