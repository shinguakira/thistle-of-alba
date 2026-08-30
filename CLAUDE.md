# CLAUDE.md — AI Agent Guide

> **Read `AGENTS.md` first.** It lists the rules that override judgement.

The game system is a port of `E:\workspace\PoC\2d-poc-srpg`, adopted wholesale:
TypeScript + Canvas 2D, no framework, no state library, no build step beyond
Vite. The React/Zustand/DOM version that used to live here is in git history up
to `740e833` and is not coming back.

## Quick Start

```bash
npm run dev      # Vite dev server
npm run check    # tsc --noEmit → oxlint → oxfmt --check → knip
npm run build    # type-check + production build
```

Config lives in `.oxlintrc.json` / `.oxfmtrc.json` / `knip.json`. oxfmt skips
Markdown, because its table alignment counts a full-width character as one
column and mangles Japanese tables.

## Directory Structure

```
src/
  main.ts            Entry point: canvas, input, the frame loop
  storyPage.ts       /story.html — the whole script as a readable page (dev only)
  types.ts           Unit, Weapon, Stats, UnitClass, TerrainDef

  core/
    rng.ts           xorshift32. `hitCheck` is 2RN — the average of two rolls
    grid.ts          Dijkstra movement range, path reconstruction, occupancy

  audio/
    sfx.ts           Every waveform generated on the fly; there are no sound files

  battle/
    combat.ts        Forecast and resolution. Formulas: specs/systems/combat.md
    battleScene.ts   The battle animation scene
    support.ts       Support ranks, affinity bonuses, adjacency accumulation

  data/
    chapters.ts      The live chapter: map, objective, villages, chests, shop
    chapters/        ch1..ch25.ts — one per chapter; common.ts is the mook table; extra.ts is the tower and skirmishes
    roster.ts        The player units, which outlive any one chapter
    classes.ts       Class table: weapon ranks, move type, promotion branches
    weapons.ts       Weapon table, weapon-rank thresholds, the triangle
    terrain.ts       Terrain by map character
    guide.ts         The guide table, read by both the title screen and the map menu

  game/
    game.ts          One chapter: turn flow, selection, commands, victory
    campaign.ts      What survives a chapter — roster, gold, convoy, options, save
    options.ts       The ten option rows and the window palettes
    suspend.ts       Suspend and resume, mid-chapter
    ai.ts            Enemy decision-making

  render/
    ground.ts        The board baked to one canvas — no grid, no per-tile fills
    text.ts          The only font stack; every drawing routine goes through it
    mapRender.ts     Map, units, cursor, ranges, windows, full-screen panels
    screens.ts       Title, world map, preparations and its sub-screens, shop, guide
    devBrowse.ts     ?dev=story and ?dev=maps — play any script, see every board
    sprites.ts       Characters — Shigeru and Akira from sheets, the rest in code
    layout.ts        Tile size, the viewport, and the camera
    touch.ts         On-screen buttons for phones, and their hit tests
    viewport.ts      Fitting the canvas to the window; portrait rotation

  story/
    browse.ts        Every script in reading order. Knows nothing about canvas
    script.ts        Death quotes —— what crosses chapters
    supports.ts      Support conversations, C/B/A, keyed by the pair
    cameo.ts         Faces for people who speak but never stand on a board
    chapters/        ch1..ch25.ts —— one chapter's dialogue each
    dialogue.ts      Dialogue box rendering and advance

  assets/
    sprites/         Battle/map sheets — shigeru-sheet.png, akira-sheet.png
    portraits/       Dialogue portraits — shigeru.png, akira.png
```

## Art

**Nobody has a sprite sheet, and nobody has a portrait.** Everything on the map,
in battle and in conversation is drawn in code by `sprites.ts` — the PoC's way,
inherited whole.

That is the honest state, not a temporary hack. Shigeru's and Akira's registered
sheets were being borrowed for Robert and Campbell, and they were **deleted
rather than re-pointed** — art that is only nearly right reads as art that is
already done, and then it never gets commissioned. The rest of the Amagi
portraits are still on disk under `assets/portraits/`, unreferenced by any id
and belonging to a cast that no longer exists; they are next.

`SHEET_UNITS` and `PORTRAIT_UNITS` in `sprites.ts` are the two tables that take
the real thing when it exists, and both are empty with a note saying so.
`/story.html` marks every speaking line whose id has no portrait, so the size of
the gap is countable rather than vague: it is currently every line.

**The way to make more is `tools/sprites/`** — the PixelLab client: `char` to
register a character, `anim` per clip, `job` to collect. `reference/` holds the
standing frames registrations are built from. A sheet is *one registration and
then one call per clip*; two calls to a still endpoint give two similar
strangers. See `AGENTS.md`, which is the rule, not the advice.

## Specs

**`specs/systems/`** documents how the game actually works, written from the
code — combat arithmetic, the unit model, supports, terrain and the turn, and
the presentation layer. Keep it true to the code; it is the reference, not a
wish list.

**`specs/story/`** is *Thistle of Alba* —— the Scottish Wars of Independence
from the killing of John Comyn in February 1306 to Bannockburn in June 1314.
Twenty-one chapters, real people, real places, no magic and no monsters.
**None of it is built.** The engine still holds the old twenty-five-chapter
Amagi campaign; the story specs are the target and the code is the present
tense. `specs/story/reskin.md` lists the three engine changes the campaign
needs and every class, terrain and weapon kind it retires.

Everything that documented the deleted React implementation was removed with it.
Git history has it.
