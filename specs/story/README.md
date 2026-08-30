# Story Specs — *Thistle of Alba*

The campaign is the **Scottish Wars of Independence, 1306–1314**, told from
Robert Bruce's side. Real people, real places, real dates. No magic, no
monsters, no invented kingdom.

## Why this war and not an invented one

The pitch is the first hour. A tactical RPG usually opens with a dispossessed
heir who is right, and gathers people who agree. This one opens with a claimant
who **stabs his rival to death in a church**, is crowned six weeks later because
there is no other way to survive it, and is then beaten twice in one summer ——
once by the occupying army, once by his own countrymen. He ends 1306 with a
crown, no capital, no army, his wife and daughter in enemy hands and two
brothers dead.

Everything a tactical RPG wants is already in the record:

- **The enemy is not one nation.** For the first half the board is four-sided ——
  Bruce, the Comyn/Balliol party, the MacDougalls of Lorn, and the English
  crown. Most of the people trying to kill the protagonist are Scots.
- **The protagonist is not clean.** He wins the civil war by breaking the Comyn
  country so thoroughly it cannot rise again. That chapter is in here.
- **The victories are gimmicks.** A hay-wain jammed in a gate, men crawling
  under cattle-hides, thirty men climbing a cliff at night. Those are victory
  conditions, not cutscenes.
- **The last battle is a terrain puzzle.** Bannockburn is won because a much
  larger army is funnelled into ground it cannot deploy on.

## Reading order

| | |
| --- | --- |
| [world.md](world.md) | 1286–1306. What the war was before the game starts |
| [arc-structure.md](arc-structure.md) | Three parts, twenty-one chapters, what carries between them |
| [geography.md](geography.md) | Scotland as a campaign map; what the real country hands us |
| [factions.md](factions.md) | The four powers and the troops each fields |
| [roster.md](roster.md) | Playable units — id, class, join chapter, what happens to them |
| [characters.md](characters.md) | Writing briefs for the people who carry scenes |
| [bosses.md](bosses.md) | Antagonists, chapter by chapter |
| [schiltron.md](schiltron.md) | The pike-wall mechanic the campaign is built around |
| [reskin.md](reskin.md) | Class/terrain re-skin, what is retired, and the engine asks |
| [chapter-scale.md](chapter-scale.md) | Board size, turn count and deploy count per chapter |
| [chapters/](chapters/) | ch0 (序章) — ch20 (終章), one file each |

## This is intent, not a description of the code

`specs/systems/` is written from the code and is the reference for how the game
behaves. **This directory is the opposite: it describes a campaign that is not
built yet.** The engine currently holds a different twenty-five-chapter
campaign. Where the two disagree, this directory is the target and the code is
the present tense.

The three things the engine does not have yet are named in
[reskin.md](reskin.md#engine-asks) rather than assumed.

## Names

Every person and place is real and keeps its real name. `id` is the Latin or
English form used in code (`p_robert`, `e_valence`); `name` is the katakana the
game prints (ロバート, ヴァレンス). Where a unit is invented — there are two,
both filler — the roster says so in its own row.
