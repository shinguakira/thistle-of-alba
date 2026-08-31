import type { Script } from './dialogue';
import { L } from './chapters/common';

/**
 * 支援会話。**キーは "idA|idB" で ID の辞書順**、配列は C / B / A。
 *
 * 設計は `specs/story/characters.md`。
 * 章に紐付いてはいない —— FE の支援は好きなときに上がるもので、章の台本とは
 * 別の時計で動く。だから `story/chapters/` ではなくここに置く。
 *
 * 組み合わせは `SUPPORT_PAIRS` として roster.ts が読み、支援の枠を作る。
 * **ここに無い二人は、隣に立っても友好度が溜まらない。**
 */
const T: Record<string, Script[]> = {
  // ── 兄弟。この編成の言い争いは、ほとんどこの二人のもの
  'p_edward|p_robert': [
    {
      id: 'sup_robert_edward_C',
      lines: [
        L('エドワード', 'p_edward', 'right', '兄上。今日も後ろに下がって見ていたな。'),
        L('ロバート', 'p_robert', 'left', '見ていた。'),
        L('エドワード', 'p_edward', 'right', '前に出れば、もっと早く終わった。'),
        L('ロバート', 'p_robert', 'left', '早く終わったところへ、次が来る。'),
        L('エドワード', 'p_edward', 'right', '……次のことばかりだ、兄上は。'),
      ],
    },
    {
      id: 'sup_robert_edward_B',
      lines: [
        L('エドワード', 'p_edward', 'right', '訊いていいか。教会で刺したとき、決めていたのか。'),
        L('ロバート', 'p_robert', 'left', 'いや。'),
        L('エドワード', 'p_edward', 'right', 'では、なぜ。'),
        L('ロバート', 'p_robert', 'left', '……手が先に動いた。それだけだ。'),
        L('エドワード', 'p_edward', 'right', 'それを言うな。誰にも言うな。俺にも、もう言うな。'),
      ],
    },
    {
      id: 'sup_robert_edward_A',
      lines: [
        L('ロバート', 'p_robert', 'left', 'エドワード。お前は約束をするな。'),
        L('エドワード', 'p_edward', 'right', '何の話だ。'),
        L('ロバート', 'p_robert', 'left', '相手のある約束だ。日を切って、何かを渡すというような。'),
        L('エドワード', 'p_edward', 'right', 'そんなものはしない。'),
        L('ロバート', 'p_robert', 'left', 'ならいい。覚えておけ。'),
      ],
    },
  ],

  // ── 失うものが無い男と、失いすぎた男
  'p_james|p_robert': [
    {
      id: 'sup_robert_james_C',
      lines: [
        L('ジェイムズ', 'p_james', 'right', '陛下。ひとつ伺っても。'),
        L('ロバート', 'p_robert', 'left', '陛下はやめろ。まだ誰にもそう呼ばれていない。'),
        L('ジェイムズ', 'p_james', 'right', 'では訊きます。俺には何が返ってくるんです。'),
        L('ロバート', 'p_robert', 'left', 'ダグラスの城だ。取り返せたらだが。'),
        L('ジェイムズ', 'p_james', 'right', '……取り返したら、焼いてもいいですか。'),
      ],
    },
    {
      id: 'sup_robert_james_B',
      lines: [
        L('ロバート', 'p_robert', 'left', '本当に焼いたのか。自分の城を。'),
        L('ジェイムズ', 'p_james', 'right', '焼きました。井戸に塩と、死んだ馬を入れて。'),
        L('ロバート', 'p_robert', 'left', '……父君の家だぞ。'),
        L('ジェイムズ', 'p_james', 'right', '父は牢で死にました。家のほうは、俺が決めていいはずだ。'),
        L('ロバート', 'p_robert', 'left', '……そうだな。'),
      ],
    },
    {
      id: 'sup_robert_james_A',
      lines: [
        L('ジェイムズ', 'p_james', 'right', '陛下。俺が容赦しないのは建物にだけです。人は別だ。'),
        L('ロバート', 'p_robert', 'left', '知っている。'),
        L('ジェイムズ', 'p_james', 'right', 'その線は引いておきます。引かないと、どこまでも行く。'),
        L('ロバート', 'p_robert', 'left', '……引いておけ。私のぶんも、お前が引け。'),
        L('ジェイムズ', 'p_james', 'right', '重い頼みだな、それは。'),
      ],
    },
  ],

  // ── 教えるほうと、教わるほう。ニールは第5章までしか居ない
  'p_nigel|p_robert': [
    {
      id: 'sup_robert_nigel_C',
      lines: [
        L('ニール', 'p_nigel', 'right', '兄上。槍は一人では立ちません。'),
        L('ロバート', 'p_robert', 'left', '知っている。'),
        L('ニール', 'p_nigel', 'right', 'いえ。頭では知っておられる。並べたことが無い。'),
        L('ロバート', 'p_robert', 'left', '……並べてみせろ。'),
      ],
    },
    {
      id: 'sup_robert_nigel_B',
      lines: [
        L('ニール', 'p_nigel', 'right', '肩が触れる間隔で。離れた瞬間、ただの人です。'),
        L('ロバート', 'p_robert', 'left', '馬はそれで止まるのか。'),
        L('ニール', 'p_nigel', 'right', '馬は止まります。乗っている者は止まりません。そこは兄上のお仕事です。'),
        L('ロバート', 'p_robert', 'left', '……よく分かった。'),
      ],
    },
    {
      id: 'sup_robert_nigel_A',
      lines: [
        L('ロバート', 'p_robert', 'left', 'ニール。お前を北へやることになるかもしれん。'),
        L('ニール', 'p_nigel', 'right', '女たちと。'),
        L('ロバート', 'p_robert', 'left', 'そうだ。'),
        L('ニール', 'p_nigel', 'right', '承知しました。……兄上、槍は並べておきます。私が居なくても並ぶように。'),
      ],
    },
  ],

  // ── 楽しんでいる二人
  'p_edward|p_james': [
    {
      id: 'sup_edward_james_C',
      lines: [
        L('エドワード', 'p_edward', 'left', 'ダグラス。お前、笑いすぎだ。'),
        L('ジェイムズ', 'p_james', 'right', '楽しいので。'),
        L('エドワード', 'p_edward', 'left', 'どこがだ。'),
        L('ジェイムズ', 'p_james', 'right', 'こちらが少ないところが。多いほうは、負けると格好がつかない。'),
      ],
    },
    {
      id: 'sup_edward_james_B',
      lines: [
        L('ジェイムズ', 'p_james', 'right', '正面から行くのが好きですね、あなたは。'),
        L('エドワード', 'p_edward', 'left', '早い。'),
        L('ジェイムズ', 'p_james', 'right', '早いのと、片が付くのは違う。'),
        L('エドワード', 'p_edward', 'left', '……兄上と同じことを言うな。'),
        L('ジェイムズ', 'p_james', 'right', 'あの人の言うことは、たいてい合ってるので。'),
      ],
    },
    {
      id: 'sup_edward_james_A',
      lines: [
        L('エドワード', 'p_edward', 'left', 'ダグラス。俺が何かをしくじったら、兄上に先に言え。'),
        L('ジェイムズ', 'p_james', 'right', 'おや。'),
        L('エドワード', 'p_edward', 'left', '俺の口から言うと、言い訳になる。'),
        L('ジェイムズ', 'p_james', 'right', '……承知した。だが、しくじる前提で頼むな。'),
      ],
    },
  ],

  // ── 馬と槍。どちらも相手の使い道を知らない
  'p_campbell|p_nigel': [
    {
      id: 'sup_campbell_nigel_C',
      lines: [
        L('キャンベル', 'p_campbell', 'left', '槍の列の前に出るなと言われた。'),
        L('ニール', 'p_nigel', 'right', '出られると、列に穴が開きます。'),
        L('キャンベル', 'p_campbell', 'left', 'では俺は何をする。'),
        L('ニール', 'p_nigel', 'right', '弓を潰してください。こちらを崩すのは、いつも弓です。'),
      ],
    },
    {
      id: 'sup_campbell_nigel_B',
      lines: [
        L('キャンベル', 'p_campbell', 'left', '山では馬は荷物だな。'),
        L('ニール', 'p_nigel', 'right', 'ええ。'),
        L('キャンベル', 'p_campbell', 'left', '否定くらいしろ。'),
        L('ニール', 'p_nigel', 'right', '……平らなところでは、こちらが荷物です。'),
      ],
    },
    {
      id: 'sup_campbell_nigel_A',
      lines: [
        L('ニール', 'p_nigel', 'right', 'キャンベル殿。私が居なくなったら、列を数える者が要ります。'),
        L('キャンベル', 'p_campbell', 'left', '縁起でもない。'),
        L('ニール', 'p_nigel', 'right', '数えるだけです。四人並んでいるか、三人になったか。'),
        L('キャンベル', 'p_campbell', 'left', '……数えるよ。あんたが戻るまでだ。'),
      ],
    },
  ],

  // ── 焼く男と、赦す男
  'p_james|p_wishart': [
    {
      id: 'sup_james_wishart_C',
      lines: [
        L('ジェイムズ', 'p_james', 'left', '司教。あの赦しは効いたんですか。'),
        L('ウィシャート', 'p_wishart', 'right', '効いておらん。'),
        L('ジェイムズ', 'p_james', 'left', '正直だ。'),
        L('ウィシャート', 'p_wishart', 'right', 'ローマが決めることでな。わしが決めたのは、順番だけだ。'),
      ],
    },
    {
      id: 'sup_james_wishart_B',
      lines: [
        L('ウィシャート', 'p_wishart', 'right', 'ダグラスの倅。お前は建物を焼くのが好きだそうだな。'),
        L('ジェイムズ', 'p_james', 'left', '好きです。'),
        L('ウィシャート', 'p_wishart', 'right', '教会は焼くな。'),
        L('ジェイムズ', 'p_james', 'left', '……焼きません。そこは焼かない。'),
      ],
    },
    {
      id: 'sup_james_wishart_A',
      lines: [
        L('ウィシャート', 'p_wishart', 'right', 'わしはそう長く一緒には居られん。'),
        L('ジェイムズ', 'p_james', 'left', '弱気だな、司教。'),
        L('ウィシャート', 'p_wishart', 'right', '勘定しただけだ。負けている側の年寄りは、たいてい先に連れて行かれる。'),
        L('ジェイムズ', 'p_james', 'left', '……取り返しに行きますよ。何年かかっても。'),
        L('ウィシャート', 'p_wishart', 'right', 'そのときは、目が見えんかもしれんな。'),
      ],
    },
  ],
};

function pairKey(a: string, b: string): string {
  return [a, b].sort().join('|');
}

export const SUPPORT_PAIRS: string[][] = Object.keys(T).map((k) => k.split('|'));

/** rank は 1(C) / 2(B) / 3(A) */
export function supportScript(a: string, b: string, rank: number): Script | undefined {
  return T[pairKey(a, b)]?.[rank - 1];
}
