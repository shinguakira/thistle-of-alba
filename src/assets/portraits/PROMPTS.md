# 立ち絵の発注書

会話パートの立ち絵を外部（ChatGPT / DALL·E / GPT Image 等）で作るための指示書。
**ここに書いてある仕様どおりの PNG が `src/assets/portraits/` に置かれれば、
`src/render/sprites.ts` の `PORTRAIT_UNITS` に配線して即座に出る。**

---

## 1. 技術仕様（これは絶対）

| | |
| --- | --- |
| 形式 | **PNG、アルファ付き（背景完全透過）** |
| 寸法 | **1024 × 1024 px**（正方形。こちらで縮小する） |
| 背景 | **透過。** 枠・縁取り・地面・影・装飾を背景に描かない |
| 構図 | **バストアップ**（頭頂〜胸まで）。腰から下は入れない |
| 頭の位置 | 頭頂が上端から **約 10%**、顎が上から **約 55%**、顔の中心が **横のちょうど中央** |
| 向き | **全員が向かって左を向いた四分の三**（顔がやや左、肩は正面寄り）。右側の話者はコード側で左右反転するので、**右向きは作らない** |
| 切れ方 | 下端で胸が切れる。切り口はまっすぐ。フェードやぼかしをかけない |
| 画角 | 顔が画面の高さの半分弱を占める。**バストの引き** —— 顔アップにしない |

**透過を守れないモデルの場合**は、**単色の真緑 `#00FF00` 背景**で出してもらう。
こちらで抜く。灰色や白の背景は髪や鎖帷子と混ざるので不可。

---

## 2. 共通スタイル（毎回そのまま貼る）

英語で指示すること。日本語だと絵柄が安定しない。

```
A painted character portrait for a tactical RPG set in Scotland in 1306.

STYLE: hand-painted digital oil illustration. Visible brushwork, matte finish,
muted historical palette -- wool browns, mail greys, dried-blood reds, peat and
slate. Strong single light source from the upper left, deep shadow on the right
side of the face. Painterly edges, not vector shapes, not line art.
Think of a portrait panel in a serious historical strategy game, or a
16th-century oil sketch, NOT a modern character illustration.

FRAMING: bust portrait, head and shoulders, cut off at the chest. Three-quarter
view, the head turned slightly to the viewer's LEFT. Head centred horizontally.
Top of the head about 10% down from the top edge, chin about 55% down.

BACKGROUND: fully transparent. No frame, no border, no vignette, no ground,
no cast shadow, no decorative elements. Only the figure.

MOOD: exhausted, hard, unglamorous. These are people who have been outdoors and
losing. Nobody is posing. Nobody is smiling.
```

### 禁止（ネガティブ指定）

```
anime, manga, cel shading, big glossy eyes, visible eye highlights, sparkles,
cute, chibi, smooth airbrushed skin, plastic skin, 3D render, CGI, Pixar,
flat vector art, clip art, icon, avatar, logo, sticker, outline stroke,
symmetrical face, front-facing, mugshot, modern clothing, plate armour,
full plate, gothic armour, horned helmet, viking, fantasy armour, pauldrons,
glowing eyes, magic, text, watermark, signature, border, frame, background
```

**特に効かせたい 4 つ** —— 過去にここで失敗した：

1. **`anime` と `big glossy eyes` は必ず入れる。** 目に大きなハイライトが入った瞬間に人形になる。
2. **`symmetrical face, front-facing` を切る。** 正面・左右対称はアイコンになる。
3. **`flat vector art, clip art, icon, outline stroke` を切る。** 輪郭線を引かれると安いクリップアートになる。
4. **`plate armour, full plate, fantasy armour` を切る。** 1306 年に板金鎧は無い。**鎖帷子（chainmail hauberk）と鎖頭巾（mail coif）とキルトのない毛織の外套（surcoat / cloak）**が正しい。タータンもキルトも 500 年早いので出さない。

---

## 3. 絵柄を揃える手順

1. **まず `robert` を作る。** 納得がいくまでここで粘る。これが基準になる。
2. 気に入った 1 枚が出たら、**それを参照画像として毎回一緒に渡す**
   （「Use this image as the style reference. Same painter, same palette,
   same lighting, same framing. Different person.」）。
3. 参照無しで 10 枚出すと、必ず 10 人の別々の絵描きの絵になる。**同じ人物を
   二度描かせない** —— 二枚目は必ず別人になるので、一人一枚で確定させる。

---

## 4. キャラクター別プロンプト

共通スタイルの後ろに、この一段落を足す。**年齢と髪と服だけを言う。体型を
説明しない**（体型を書くと画面に二人出てくることがある）。

### `robert.png` —— ロバート・ブルース（主人公）

```
A man of 31. Scottish nobleman, Earl of Carrick, claimant to the throne.
Dark brown hair cut short at the jaw, a short dark beard. Heavy brow, deep-set
eyes, a face that gives nothing away. He wears a mail hauberk with a mail coif
pushed back off the head, and a plain dark red wool surcoat. No crown.
He has just done something he cannot take back and is not going to explain it.
```

### `edward.png` —— エドワード・ブルース（弟）

```
A man of 28. Robert's younger brother. Red-brown hair, longer and untidy, a
thin beard. Higher colour in the face, quicker eyes, the beginnings of a smile
that is not friendly. Mail hauberk, no coif, a stained buff-coloured surcoat.
He thinks the argument is already over and he won it.
```

### `nigel.png` —— ニール・ブルース（弟・第5章で死ぬ）

```
A man of 25. The youngest and steadiest of the Bruce brothers. Light brown hair,
clean-shaven, an open unguarded face. Mail hauberk and a mail coif still up over
the head. He is looking slightly past the viewer, listening rather than talking.
```

### `campbell.png` —— ニール・キャンベル（騎士）

```
A man of 35 from Argyll in the west highlands. Black hair, heavy black beard,
weather-burnt skin. Mail hauberk, a mail coif up, a grey-green wool cloak
pinned at the shoulder with a plain iron brooch. Watchful, patient, unimpressed.
```

### `fraser.png` —— サイモン・フレイザー（古参・第4章で捕まる）

```
A man of 45. A veteran who has fought in this war for ten years and expects to
die in it. Grey-streaked brown hair, a full grey beard, a scar through the left
eyebrow. Mail hauberk, a plain dark cloak. Tired, dry, entirely calm.
```

### `wishart.png` —— ロバート・ウィシャート司教

```
A man of 66. Bishop of Glasgow. Bald on top with white hair at the sides, clean
shaven, heavy folds around the mouth, small shrewd eyes. He wears a bishop's
white linen alb with a dark stole, no mitre. He is a politician in a churchman's
clothes and is doing arithmetic while he looks at you.
```

### `james.png` —— ジェイムズ・ダグラス

```
A young man of 20, called the Black Douglas. Black hair to the shoulders,
clean-shaven, pale, lean-faced, with a slight lift at one corner of the mouth.
He wears a worn leather jack over a mail shirt, no coif, no colours -- his
family's lands were taken and he has nothing to display. He is enjoying this.
```

### `hazelrig.png` —— ヘイゼルリグ（序章の敵将）

```
An Englishman of 45. A royal sheriff and an administrator, not a warrior.
Thinning sandy hair, clean-shaven, a fleshy careful face. Mail hauberk under a
red-and-gold English royal surcoat, worn as a uniform rather than as armour.
He is bored and he is used to being obeyed.
```

### `comyn_r.png` —— ロバート・コミン（第1章の敵将）

```
A man of 50. A Scottish lord of the Comyn family, uncle to the man who has just
been killed. Iron-grey hair, a full grey beard, a broad ruined nose.
Mail hauberk and a blue surcoat with three gold wheat sheaves. He does not yet
know what has happened inside the church and he is about to.
```

### `comyn_john.png` —— ジョン・"レッド"・コミン（前口上で刺される）

```
A man of 32. The most powerful noble in Scotland and the protagonist's rival for
the crown. Dark red hair, close-trimmed red beard, a handsome cold face, very
composed. A blue surcoat with three gold wheat sheaves over a mail shirt.
He is certain he is the one in the right, and he is not entirely wrong.
```

---

## 5. 納品後

`src/assets/portraits/` に上の名前で置いてもらえれば、こちらで

- `PORTRAIT_UNITS` に `id → { url, cx, bottom, height }` を配線する
- `cx`（顔の中心の列）と `bottom`（絵の下端の行）は画像を読んで実測する
- 会話パートの立ち絵描画を戻す（いまは名札だけ出している）
- `/story.html` の「顔グラが無い」警告が消えることで検算する

配線に要る id の対応：

| ファイル | id |
| --- | --- |
| `robert.png` | `p_robert` |
| `edward.png` | `p_edward` |
| `nigel.png` | `p_nigel` |
| `campbell.png` | `p_campbell` |
| `fraser.png` | `p_fraser` |
| `wishart.png` | `p_wishart` |
| `james.png` | `p_james` |
| `hazelrig.png` | `e_hazelrig` |
| `comyn_r.png` | `e_comyn_r` |
| `comyn_john.png` | `c1_comyn` |
