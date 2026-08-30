import { CH1_SCRIPTS } from '../../story/chapters/ch1';
import type { ChapterDef } from '../chapters';
import type { Seed } from '../roster';
import { MOOK, mooks, st } from './common';

/**
 * 教会の外に居た者と、東の城から出てくる者。**別々の敵で、指揮も別。**
 *
 * コミンの手の者は最初から盤に居て、こちらを殺しに来る。城の守備隊は起きるのに
 * 三ターンかかり、東の縁から出てくる —— 東の通りは門まで最短だが、そこを通る。
 */
const PRECINCT: Seed[] = [
  ...mooks('c1_m', MOOK.mercenary(3), [
    { x: 7, y: 10 },
    { x: 11, y: 10 },
  ]),
  ...mooks('c1_n', MOOK.mercenary(2), [
    { x: 4, y: 9 },
    { x: 14, y: 9 },
  ]),
  ...mooks('c1_a', MOOK.archer(3, 'guard'), [{ x: 15, y: 5 }]),
  /**
   * ロバート・コミン。**刺された男の叔父で、先に剣を抜いたのはこちら。**
   *
   * 章の敵将だが、目標は撃破ではない。討たなくても門を抜ければ章は終わる ——
   * 教会でもう一人殺したあとで、盤の上でまた殺すかどうかは預ける。
   */
  {
    id: 'e_comyn_r',
    name: 'ロバート・コミン',
    classId: 'paladin',
    level: 3,
    x: 9,
    y: 9,
    affinity: 'thunder',
    stats: st(31, 11, 0, 9, 8, 4, 10, 4, 12, 7),
    growth: st(85, 50, 0, 40, 35, 25, 40, 15, 0, 0),
    weapons: ['steelLance', 'ironSword'],
    ai: 'aggressive',
    isBoss: true,
  },
];

/**
 * 第1章 ダンフリーズ。**灰色僧の教会と、そこから北西の門までの四本の通り。**
 *
 * 殺しは前口上で終わっている。盤の仕事はそのあとの四十分 —— 町が敵になり、
 * 城の守備隊が起き出してくるなかを、門まで抜けること。
 *
 * 東の縁の外にダンフリーズ城がある。三ターン目に守備隊がそこから出てくるので、
 * 東の通りは門まで近いぶん高くつく。設計は `specs/story/chapters/ch1.md`。
 */
export const CH1: ChapterDef = {
  title: '第1章  「灰色僧の教会」',
  map: [
    'wwGwwwwwwwwwwwwwwwww',
    'w._..._..._..._....w',
    'w._www_www_www_ww..w',
    'w._Vww_www_www_ww..w',
    'w._www_www_www_ww..w',
    'w.________________.w',
    'w._www_www_www_ww..w',
    'w._www_Vww_www_ww..w',
    'w._www_www_www_ww..w',
    'w.________________.w',
    'w.,,,,,,,,,,,,,,,,.w',
    'w.,,ww______ww,,,,.w',
    'w.,,w________w,,,,.w',
    'wwwwwwwwwwwwwwwwwwww',
  ],
  objective: { kind: 'escape', x: 2, y: 0, label: '町の門まで抜けろ' },
  deploy: 5,
  forced: ['p_robert'],
  // 教会の中。刺したところから始まる
  starts: [
    { x: 8, y: 12 },
    { x: 9, y: 12 },
    { x: 7, y: 12 },
    { x: 10, y: 12 },
    { x: 6, y: 12 },
    { x: 11, y: 12 },
    { x: 8, y: 11 },
    { x: 9, y: 11 },
  ],
  enemies: PRECINCT,
  villages: [
    { x: 3, y: 3, weapon: 'handAxe', text: '鍛冶場のものだ。持って行け。……あんたらが何をしたかは訊かん。' },
    // **取れるものが無い村を一つ置く。** 町がこちらの側だとは限らない
    { x: 7, y: 7, text: '（戸は開かない。中で人の動く音がして、それきり静かになった）' },
  ],
  chests: [],
  shop: [],
  reinforcements: [
    ...mooks('c1_g', MOOK.soldier(3), [
      { x: 18, y: 5 },
      { x: 18, y: 9 },
      { x: 18, y: 1 },
    ]).map((seed) => ({ turn: 3, at: { x: seed.x, y: seed.y }, seed })),
    ...mooks('c1_h', MOOK.cavalier(4), [
      { x: 18, y: 5 },
      { x: 18, y: 9 },
    ]).map((seed) => ({ turn: 4, at: { x: seed.x, y: seed.y }, seed })),
    // 八ターン目。**後ろは教会** —— 出てきた場所から追ってくる
    ...mooks('c1_r', MOOK.soldier(3), [
      { x: 9, y: 12 },
      { x: 7, y: 12 },
    ]).map((seed) => ({ turn: 8, at: { x: seed.x, y: seed.y }, seed })),
  ],
  events: [
    {
      turn: 2,
      script: CH1_SCRIPTS.recruit?.p_james,
      spawn: [
        {
          team: 'player',
          seed: {
            id: 'p_james',
            name: 'ジェイムズ',
            classId: 'thief',
            level: 2,
            x: 5,
            y: 10,
            affinity: 'dark',
            stats: st(19, 6, 0, 11, 13, 5, 4, 1, 7, 6),
            growth: st(70, 45, 0, 65, 70, 40, 25, 20, 0, 0),
            weapons: ['ironSword'],
            keys: 2,
            wexp: { sword: 30 },
          },
        },
      ],
      log: 'ジェイムズ が仲間になった',
    },
    {
      turn: 6,
      script: CH1_SCRIPTS.recruit?.p_wishart,
      spawn: [
        {
          team: 'player',
          seed: {
            id: 'p_wishart',
            name: 'ウィシャート',
            classId: 'bishop',
            level: 3,
            x: 2,
            y: 5,
            affinity: 'light',
            stats: st(26, 2, 12, 10, 8, 9, 7, 14, 7, 5),
            growth: st(40, 5, 25, 25, 20, 30, 15, 30, 0, 0),
            weapons: ['heal', 'mend'],
            wexp: { staff: 180 },
            potion: 2,
          },
        },
      ],
      log: 'ウィシャート が仲間になった',
    },
  ],
  scripts: CH1_SCRIPTS,
};
