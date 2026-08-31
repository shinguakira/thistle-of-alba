# AGENTS.md

Rules that override judgement. `CLAUDE.md` describes how the project works.

## Art comes from the PixelLab API

`tools/sprites/` may call the API, arrange what comes back, and write it into
`src/assets/`. Nothing else.

Forbidden:

- rigs — joint angles, bone chains, anything that computes a pose and renders it
- cutting a character into parts and moving them
- hand-authored pixel art
- drawing any element procedurally — blade, cape, shadow, highlight

If the answer to "what draws this pixel?" is "our code", it is forbidden. When
generated art is wrong, change the request to the generator.

## Register the character before asking for more than one image

Two calls to a still endpoint return two drawings of a similar person, never the
same person, because each call is an independent diffusion sample. So a sheet
cannot be stitched from ordinary generations.

`create-character-v3` is the way around it. Register the approved standing frame
once and every later call names the character id instead of describing them
again; the service is then animating one saved drawing rather than inventing a
lookalike per clip. A forty-six-frame sheet across seven clips is seven
calls, and they agree only because of this.

So: **one still is one call. A sheet is a registration and then one call per
clip.** Stitching stills together is still forbidden.

## Nobody in the story knows they are in a game

Characters live on an island, not in a piece of software. **A line of dialogue
may never contain a word that only exists because this is a game.**

Forbidden in anything a character says, and in narration:

| never | because |
|---|---|
| 章 —— 「三章前に渡った谷」「第8章で決めた」「十九章ぶん」 | a chapter is a unit of the product, not of their lives |
| ターン —— 「十二ターン支えます」「あと何ターンで」 | so is a turn |
| 盤・マス・フェイズ・ユニット・レベル・経験値・クラスチェンジ・必殺・出撃枠 | rules vocabulary |
| プレイヤー・ゲーム・画面・セーブ | the machine |

Say it the way somebody standing there would:

| | |
|---|---|
| 「三章前に渡った谷」 | → 「私たちが渡った谷」／ name the place |
| 「第7章で私が申し上げた」 | → 「ラウドン・ヒルで私が申し上げた」 |
| 「第8章で一人で決めた」 | → 「ダンフリーズで一人で決めた」 |
| 「十二ターン、支えます」 | → 「日が落ちるまで、支えます」 |
| 「九ターン持たせた」 | → 「九度、押し返した」 |
| 「一ターン立つごとに体力の一割」 | → 「足を止めるたび、体力の一割」 |
| 「十九章ぶん、足りました」 | → 「ここまでの道ぶん、足りました」 |

**Naming the place is almost always the fix, and it is a better line anyway.**
「第5章の城から見えた丘」 carries nothing; 「キルドラミーから見えた丘」 is a
memory. When the reference is to elapsed time rather than to a place, use time
somebody would actually count in —— 半刻, 三日, ひと月, 一年, 四百年.

**The interface is exempt, and it is marked.** `［目標］…`, `（このターン、〜の
守備 −2）`, and the `log:` strings are the game speaking to the player, not a
person speaking in the world. They keep the brackets so the difference is
visible on screen, and they may say ターン.

Chapter numbers are fine in a script's `title` (it is a chapter card), in file
names, in JSDoc and in `specs/`. The rule is about `text`.

**The reading page checks it.** `/story.html` marks any line carrying one of
these words, skipping `［…］` lines and `（…）` inserts, so a new script that
breaks the rule shows up the next time anybody reads the page. It is at zero;
keep it there.

## A character may only know what they were shown

The same rule one level up from vocabulary. **Before writing a line, ask where
that person learned it.** They were not reading the design document.

An early draft of ch1 had Robert Comyn walk out of the friary door and say
「教会の中で刺したな」. He cannot know that. He arrives *after* it, sees blood on
a man's hand, and asks what it is — which is what the chapter now has, and it is
a better line because it makes the player watch him work it out.

The same draft had the ch1 ending name Bannockburn. **A thing that has not
happened yet cannot be referred to, by anybody, including the narration.** In
February 1306 there is no battle at Bannockburn, there is no plan for one, and
the ground is a wet field nobody has any reason to mention. It becomes a name in
ch18, because Edward Bruce gives it one by promising a date.

Handing a character the answer also throws away the chapter that would have
earned it.

Three questions that catch most of it:

- **Who told them?** If nobody did, the line is either a deduction — write it as
  one, out loud — or it does not belong to that character yet.
- **Does the payoff have a setup?** Ch19 has Robert kill Henry de Bohun in front
  of the whole army and give no reason but the axe. That only works because ch0
  and ch1 have already shown a man who does not explain himself — twice, at the
  gallows and outside the church door.
- **Is the number the same everywhere?** Wallace's body went to four towns and
  Lanark was not one of them, so ch0 cannot call itself the fourth. Comyn seized
  Bruce by the throat at Peebles seven years before Dumfries, so ch1 cannot play
  them as strangers. Get a fact wrong in one chapter and it is wrong in every
  chapter that leans on it.

**A chapter must not make the next one impossible.** If a named enemy can be
spared, the board has to allow sparing them, and the flag has to be real:
`Campaign.slain` records named enemies killed, `ChapterEvent.unless` skips a
later arrival, `Seed.unlessSlain` keeps them off the preparation list, and
`ChapterEvent.withdraw` takes a commander off the board **without** recording a
kill. Both halves are needed —— one alone leaves a dead man on the roster.

The live case is Randolph: taken at ch3, an enemy at ch7, recruited at ch12 if
he was let go, and ch17 is his chapter or Douglas's depending. **The board of
ch17 is identical either way.**

## Never delete

- `src/assets/sprites/*.png` and `tools/sprites/reference/`. They were
  commissioned and approved, and several cannot be regenerated.

**The previous campaign's art is the one exception, and it was taken on
purpose.** Every sheet, portrait and reference still drawn for the cast that
used to live here was removed when the campaign became Robert Bruce's — first
the two that were being borrowed for Robert and Campbell, then the rest, because
art for people who are not in the story is not a resource, it is a reason not to
commission the art that is needed.

That was the owner's call, made twice, for that cast. **It is not a precedent:
do not delete art on your own judgement, ever** — say what you think should go
and let it be decided.

Git has the removed files if they are wanted back.
