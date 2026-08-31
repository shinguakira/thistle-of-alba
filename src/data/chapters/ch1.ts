import { CH1_SCRIPTS } from '../../story/chapters/ch1';
import type { ChapterDef } from '../chapters';
import type { Seed } from '../roster';
import { MOOK, mooks, st } from './common';

/**
 * 教会の外に居た者と、町の城に詰めていた者。**別々の敵で、指揮も別。**
 *
 * コミンの手の者は最初から盤に居て、こちらを殺しに来る。城の守備隊は門の内で
 * 動かない —— 判事の護衛であって、町へ出て戦う仕事ではないから。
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
  ...mooks('c1_a', MOOK.archer(3, 'guard'), [{ x: 13, y: 5 }]),
  ...mooks('c1_g', MOOK.soldier(3, 'guard'), [
    { x: 3, y: 2 },
    { x: 5, y: 2 },
    { x: 6, y: 2 },
  ]),
  /**
   * ロバート・コミン。**刺された男の叔父で、先に剣を抜いたのはこちら。**
   *
   * 教会の外で斬りかかってセトンに討たれた、というのが記録。盤の上では
   * 討たなくても城さえ取れば章は終わるので、二人目を殺すかどうかは預ける。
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
  /**
   * 城代。**玉座から動かない。** 判事たちを守るのが仕事で、町へ出る理由が無い。
   *
   * 説得できる（`recruit`）。降ろせば戦わずに門が開き、討ち取っても城は取れる ——
   * 史実では囲まれて降り、判事は解放されている。
   */
  {
    id: 'e_constable',
    name: '城代',
    classId: 'general',
    level: 5,
    x: 4,
    y: 1,
    affinity: 'ice',
    stats: st(30, 10, 0, 8, 5, 3, 11, 4, 13, 4),
    growth: st(85, 50, 0, 40, 25, 20, 45, 15, 0, 0),
    weapons: ['steelLance', 'ironLance'],
    ai: 'boss',
    isBoss: true,
    recruitableBy: 'p_robert',
  },
];

/**
 * 第1章 ダンフリーズ。**灰色僧の教会から、町の城まで。**
 *
 * 殺しは前口上で終わっている。盤の仕事はそのあと —— 教会を出て、町を抜けて、
 * 判事たちが座っている城を日のあるうちに取ること。**逃げる章ではない。**
 * 逃げれば追われる側になる、というのがロバートがその場で選んだことで、
 * 目標が制圧なのはそのため。
 *
 * 城は北の隅にあり、門は一つしかない。手前の通りにコミンの手の者が居て、
 * 東の縁からは町の守備隊が出てくる。設計は `specs/story/chapters/ch1.md`。
 */
export const CH1: ChapterDef = {
  title: '第1章  「灰色僧の教会」',
  map: [
    'wwwwwwwwwwwwwwwwwwww',
    'ww__T__ww..........w',
    'ww_____ww..........w',
    'wwwwGwwww..........w',
    'w.________________.w',
    'w.www_www_www_www..w',
    'w.wwV_wwV_www_www..w',
    'w.www_www_www_www..w',
    'w.________________.w',
    'w.,,,,,,,,,,,,,,,,.w',
    'w.,,ww______ww,,,,.w',
    'w.,,w________w,,,,.w',
    'w.,,,,,,,,,,,,,,,,.w',
    'wwwwwwwwwwwwwwwwwwww',
  ],
  objective: { kind: 'seize', x: 4, y: 1, label: '城を制圧せよ' },
  deploy: 7,
  forced: ['p_robert'],
  // 教会の中。刺したところから始まる
  starts: [
    { x: 8, y: 11 },
    { x: 9, y: 11 },
    { x: 7, y: 11 },
    { x: 10, y: 11 },
    { x: 6, y: 11 },
    { x: 11, y: 11 },
    { x: 8, y: 10 },
    { x: 9, y: 10 },
  ],
  enemies: PRECINCT,
  villages: [
    { x: 4, y: 6, weapon: 'handAxe', text: '鍛冶場のものだ。持って行け。……何があったかは訊かん。' },
    // **取れるものが無い村を一つ置く。** 町がこちらの側だとは限らない
    { x: 8, y: 6, text: '（戸は開かない。中で人の動く音がして、それきり静かになった）' },
  ],
  chests: [],
  shop: [],
  reinforcements: [
    ...mooks('c1_t', MOOK.soldier(3), [
      { x: 18, y: 4 },
      { x: 18, y: 8 },
    ]).map((seed) => ({ turn: 3, at: { x: seed.x, y: seed.y }, seed })),
    ...mooks('c1_h', MOOK.cavalier(4), [
      { x: 18, y: 4 },
      { x: 18, y: 8 },
    ]).map((seed) => ({ turn: 5, at: { x: seed.x, y: seed.y }, seed })),
    // 八ターン目。**後ろは教会** —— 出てきた場所から追ってくる
    ...mooks('c1_r', MOOK.soldier(3), [
      { x: 9, y: 11 },
      { x: 7, y: 11 },
    ]).map((seed) => ({ turn: 8, at: { x: seed.x, y: seed.y }, seed })),
  ],
  scripts: CH1_SCRIPTS,
};
