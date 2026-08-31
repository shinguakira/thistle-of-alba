import { CH0_SCRIPTS } from '../../story/chapters/ch0';
import type { ChapterDef } from '../chapters';
import type { Seed } from '../roster';
import { MOOK, mooks, st } from './common';

/**
 * ラナークの守備隊。**強くはない。** 序章の敵が難しいと、序章の主張が
 * 「勝てない」になってしまう —— この章が言いたいのは「斬り抜けても意味が無い」の
 * ほうで、だから目標は撃破ではなく北の街道。
 *
 * 配置は市場とその南北。**西へは誰も置かない** —— 谷なので、そちらへ行く者は
 * 居ないし、行けない。
 */
const TOWN: Seed[] = [
  ...mooks('c0_s', MOOK.soldier(2, 'guard'), [
    { x: 5, y: 6 },
    { x: 9, y: 6 },
  ]),
  ...mooks('c0_m', MOOK.mercenary(3), [{ x: 7, y: 5 }]),
  ...mooks('c0_a', MOOK.archer(2, 'guard'), [{ x: 12, y: 6 }]),
  ...mooks('c0_b', MOOK.brigand(2, 'guard'), [{ x: 10, y: 2 }]),
];

/**
 * ヘイゼルリグ。**二ターン目に南から蓋をしに来る。**
 *
 * 一二九七年にウォレスがラナークで殺した代官と同じ姓で、同じ役目に座っている。
 * **この跡目だけは記録に無い** —— 父を殺された町の代官として置いたほうが、
 * この盤の言いたいことに合うので、そう作った。ここに出てくる人物で唯一の創作。
 *
 * 討てる。討っても何も終わらない —— 目標は橋で、彼を倒しても章は続く。
 * ラナークの代官がまた一人死んだところで、吊るされているものは下ろされない。
 */
const HAZELRIG: Seed = {
  id: 'e_hazelrig',
  name: 'ヘイゼルリグ',
  classId: 'general',
  level: 5,
  x: 9,
  y: 12,
  affinity: 'thunder',
  stats: st(30, 10, 0, 7, 4, 3, 10, 3, 14, 4),
  growth: st(85, 50, 0, 35, 20, 20, 40, 15, 0, 0),
  weapons: ['steelLance', 'ironLance'],
  ai: 'aggressive',
  isBoss: true,
};

/**
 * 序章 ラナーク。**高台の町。西は谷へ落ちる。**
 *
 * 実際のラナークはクライド川の岸ではなく、川から一マイルほど離れた尾根の上に
 * ある。町の西と南で地面が谷へ落ち、その底をクライドが流れる —— だから盤の
 * 西の列は川ではなく**崖**で、川はその向こうに見えているだけ。騎馬は山を
 * 越えられないので、西へは誰も逃げられない。
 *
 * 通りは南北の街道が一本（`b`）。真ん中の広い石畳が市場で、**絞首台はそこに
 * 立っている** —— 地形としては存在せず、前口上が一度言うだけ。南の端に古い
 * 砦（`F`）、その東に教会。
 *
 * 出口は北の街道だけ。囲まれた町から抜けるという形が、そのまま地形になっている。
 * 設計は `specs/story/chapters/ch0.md`。
 */
export const CH0: ChapterDef = {
  title: '序章  「絞首台の四つの町」',
  map: [
    'wwwwwwwbwwwwwwwwwwww',
    '~~^h...b......,V...w',
    '~~^h..fb...www.....w',
    '~^hh...b...www.....w',
    '~^h.wwwb.www...f...w',
    '~^h.___b___.www....w',
    '~^h.___b___.,,,....w',
    '~^h.___b___..www...w',
    '~^hh...b....www....w',
    '~~^h..fb...........w',
    '~~^hFw.b..,,V,,....w',
    '~~^h..fb..,www,....w',
    '~~^hh..b...,,,,....w',
    'wwwwwwwwwwwwwwwwwwww',
  ],
  objective: { kind: 'escape', x: 7, y: 0, label: '北の街道まで退け' },
  deploy: 5,
  starts: [
    { x: 7, y: 12 },
    { x: 6, y: 12 },
    { x: 8, y: 12 },
    { x: 5, y: 12 },
    { x: 9, y: 12 },
    { x: 10, y: 12 },
    { x: 7, y: 11 },
    { x: 8, y: 11 },
  ],
  enemies: TOWN,
  villages: [
    { x: 12, y: 10, weapon: 'handAxe', text: '兄の斧だ。持って行け。……兄はもう、要らん。' },
    { x: 15, y: 1, potion: 2, text: '布と薬しかありません。それも、明日には取り上げられます。' },
  ],
  chests: [],
  shop: [],
  reinforcements: [
    { turn: 2, at: { x: 7, y: 12 }, seed: HAZELRIG },
    ...mooks('c0_r', MOOK.soldier(3), [
      { x: 5, y: 12 },
      { x: 9, y: 12 },
    ]).map((seed) => ({ turn: 2, at: { x: seed.x, y: seed.y }, seed })),
    // 北の街道にも蓋をする。**逃げ道が最初から空いていては、逃げたことにならない**
    ...mooks('c0_h', MOOK.cavalier(3), [
      { x: 7, y: 1 },
      { x: 8, y: 1 },
    ]).map((seed) => ({ turn: 4, at: { x: seed.x, y: seed.y }, seed })),
  ],
  scripts: CH0_SCRIPTS,
};
