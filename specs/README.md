# Game Specs

## Structure

- **systems/** — how the game actually works. Written from the code, kept true
  to it.
- **story/** — the campaign: the Scottish Wars of Independence, 1306–1314,
  twenty-one chapters. **This is design intent and is not built yet.**

## systems/ describes the code; story/ describes the target

The engine is a port of a Fire Emblem: The Sacred Stones PoC — TypeScript and
Canvas 2D, no framework, no state library. `systems/` documents it: combat
arithmetic, the unit model, supports, terrain and the turn, and the presentation
layer. It is the reference — if the code and a systems spec disagree, the code is
right and the spec is stale.

`story/` is the opposite. It describes *Thistle of Alba*: Robert Bruce from the
killing at Dumfries in February 1306 to Bannockburn in June 1314. The engine
currently holds a different twenty-five-chapter campaign, and none of the
campaign in `story/` is implemented. Read it as a target, not as an account of
what the code does.

The three engine changes the campaign needs are listed in
[story/reskin.md](story/reskin.md#engine-asks) rather than assumed.

Everything that documented the deleted React implementation was removed with it.
Git history has it.

## Conventions

- Keep files under 150 lines to stay context-friendly
- One topic per file — split if it grows too large
- Use tables for stat blocks
- Reference code paths where relevant (e.g. `src/battle/combat.ts`)
