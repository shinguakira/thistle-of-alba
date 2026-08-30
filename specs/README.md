# Game Specs

## Structure

- **systems/** — how the game actually works. Written from the code, kept true
  to it.

## systems/ describes the code

The game is a port of a Fire Emblem: The Sacred Stones PoC — TypeScript and
Canvas 2D, no framework, no state library. `systems/` documents that: combat
arithmetic, the unit model, supports, terrain and the turn, and the
presentation layer. It is the reference, not a wish list — if the code and a
spec disagree, the code is right and the spec is stale.

Everything that documented the deleted React implementation was removed with it.
Git history has it.

## Conventions

- Keep files under 150 lines to stay context-friendly
- One topic per file — split if it grows too large
- Use tables for stat blocks
- Reference code paths where relevant (e.g. `src/battle/combat.ts`)
