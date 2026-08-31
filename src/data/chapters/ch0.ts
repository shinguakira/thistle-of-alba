import { CH0_SCRIPTS } from '../../story/chapters/ch0';
import type { ChapterDef } from '../chapters';
import type { Seed } from '../roster';
import { MOOK, mooks, st } from './common';

/**
 * ラナークの守備隊。**強くはない。** 序章の敵が難しいと、序章の主張が
 * 「勝てない」になってしまう —— この章が言いたいのは「斬り抜けても意味が無い」の
 * ほうで、だから目標は撃破ではなく橋。
 */
const TOWN: Seed[] = [
  ...mooks('c0_s', MOOK.soldier(2, 'guard'), [
    { x: 7, y: 7 },
    { x: 11, y: 7 },
  ]),
  ...mooks('c0_m', MOOK.mercenary(3), [{ x: 9, y: 6 }]),
  ...mooks('c0_a', MOOK.archer(2, 'guard'), [{ x: 4, y: 3 }]),
  ...mooks('c0_b', MOOK.brigand(2, 'guard'), [{ x: 15, y: 3 }]),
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
 * 序章 ラナーク。**一本の道と、その突き当たりの橋。**
 *
 * 町の真ん中に絞首台がある。四つ目の町で、そこに何が吊るされているのかは
 * 前口上が一度だけ言う。**盤の上には何も書かれていない** —— 地形として絞首台は
 * 存在せず、市場の石畳があるだけ。
 *
 * 目標が撃破ではなく脱出なのは、この編成の最初の一文がそれだから。斬り抜ける
 * ことは答えではない。設計は `specs/story/chapters/ch0.md`。
 */
export const CH0: ChapterDef = {
  title: '序章  「絞首台の四つの町」',
  map: [
    'wwwwwwwwwbwwwwwwwwww',
    'ww~~~~~~~b~~~~~~~~ww',
    'w..,,....b....,,...w',
    'w.f..www.b.www..f..w',
    'w....www.b.www.....w',
    'w....www.b.www.....w',
    'w..,_____b_____,...w',
    'w..,__V__b_____,...w',
    'w..,_____b_____,...w',
    'w....www.b.www.....w',
    'w.f..www.b..Vw..f..w',
    'w....www.b.www.....w',
    'w..,,....b....,,...w',
    'wwwwwwwwwwwwwwwwwwww',
  ],
  objective: { kind: 'escape', x: 9, y: 0, label: '橋まで退け' },
  deploy: 5,
  starts: [
    { x: 9, y: 12 },
    { x: 8, y: 12 },
    { x: 10, y: 12 },
    { x: 7, y: 12 },
    { x: 11, y: 12 },
    { x: 6, y: 12 },
    { x: 12, y: 12 },
    { x: 5, y: 12 },
  ],
  enemies: TOWN,
  villages: [
    { x: 6, y: 7, weapon: 'handAxe', text: '兄の斧だ。持って行け。……兄はもう、要らん。' },
    { x: 12, y: 10, potion: 2, text: '布と薬しかありません。それも、明日には取り上げられます。' },
  ],
  chests: [],
  shop: [],
  reinforcements: [
    { turn: 2, at: { x: 9, y: 12 }, seed: HAZELRIG },
    ...mooks('c0_r', MOOK.soldier(3), [
      { x: 7, y: 12 },
      { x: 11, y: 12 },
    ]).map((seed) => ({ turn: 2, at: { x: seed.x, y: seed.y }, seed })),
    // 橋の側にも蓋をする。**逃げ道が最初から空いていては、逃げたことにならない**
    ...mooks('c0_h', MOOK.cavalier(3), [
      { x: 9, y: 2 },
      { x: 10, y: 2 },
    ]).map((seed) => ({ turn: 4, at: { x: seed.x, y: seed.y }, seed })),
  ],
  scripts: CH0_SCRIPTS,
};
