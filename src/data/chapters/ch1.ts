import { CH1_SCRIPTS } from '../../story/chapters/ch1';
import type { ChapterDef } from '../chapters';
import type { Seed } from '../roster';
import { MOOK, mooks, st } from './common';

/**
 * 教会の外に居た者と、南の城に詰めていた者。**別々の敵で、指揮も別。**
 *
 * コミンの手の者は教会の precinct とその南の通りに居て、こちらを殺しに来る。
 * 城の守備隊は門の内で動かない —— 判事の護衛であって、町へ出て戦う仕事では
 * ないから。町の守備隊だけが東の縁から出てくる。
 */
const PRECINCT: Seed[] = [
  ...mooks('c1_m', MOOK.mercenary(3), [
    { x: 7, y: 3 },
    { x: 11, y: 3 },
  ]),
  ...mooks('c1_n', MOOK.mercenary(2), [
    { x: 5, y: 4 },
    { x: 15, y: 4 },
  ]),
  ...mooks('c1_a', MOOK.archer(3, 'guard'), [{ x: 10, y: 5 }]),
  ...mooks('c1_g', MOOK.soldier(3, 'guard'), [
    { x: 6, y: 12 },
    { x: 7, y: 12 },
    { x: 10, y: 12 },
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
    y: 4,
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
    x: 8,
    y: 12,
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
 * 第1章 ダンフリーズ。**ニス川の東岸の町。教会は町なか、城は町の南。**
 *
 * 西の二列はニス川で、渡らない —— 対岸へ逃げる話ではないから。町は川に沿って
 * 南北に伸び、灰色僧の教会は北寄りの precinct にある。**城（キャッスルダイクス）は
 * 町の南**で、そこでイングランドの判事が法廷を開いている。
 *
 * 教会から出て、町を南へ抜けて、城の門をくぐる。**逃げる章ではない。**
 * 逃げれば追われる側になる、というのがロバートがその場で選んだことで、
 * 目標が制圧なのはそのため。設計は `specs/story/chapters/ch1.md`。
 */
export const CH1: ChapterDef = {
  title: '第1章  「灰色僧の教会」',
  map: [
    'wwwwwwwwwwwwwwwwwwww',
    '~~..,,ww____ww,,...w',
    '~~..,,w______w,,...w',
    '~~..,,,,,,,,,,,,...w',
    '~~._______________.w',
    '~~.www_www_www_ww..w',
    '~~.wwV_wwV_www_ww..w',
    '~~.www_www_www_ww..w',
    '~~._______________.w',
    '~~..,,,,,,,,,,,,...w',
    '~~...,,,,,,,,,,....w',
    '~~..wwwwGwwwww.....w',
    '~~..ww__T__wwww....w',
    'wwwwwwwwwwwwwwwwwwww',
  ],
  objective: { kind: 'seize', x: 8, y: 12, label: '城を制圧せよ' },
  deploy: 7,
  forced: ['p_robert'],
  // 教会の中。刺したところから始まる
  starts: [
    { x: 9, y: 2 },
    { x: 10, y: 2 },
    { x: 8, y: 2 },
    { x: 11, y: 2 },
    { x: 7, y: 2 },
    { x: 12, y: 2 },
    { x: 9, y: 1 },
    { x: 10, y: 1 },
  ],
  enemies: PRECINCT,
  villages: [
    { x: 5, y: 6, weapon: 'handAxe', text: '鍛冶場のものだ。持って行け。……何があったかは訊かん。' },
    // **取れるものが無い村を一つ置く。** 町がこちらの側だとは限らない
    { x: 9, y: 6, text: '（戸は開かない。中で人の動く音がして、それきり静かになった）' },
  ],
  chests: [],
  shop: [],
  reinforcements: [
    ...mooks('c1_t', MOOK.soldier(3), [
      { x: 17, y: 4 },
      { x: 17, y: 8 },
    ]).map((seed) => ({ turn: 3, at: { x: seed.x, y: seed.y }, seed })),
    ...mooks('c1_h', MOOK.cavalier(4), [
      { x: 17, y: 4 },
      { x: 17, y: 8 },
    ]).map((seed) => ({ turn: 5, at: { x: seed.x, y: seed.y }, seed })),
    // 八ターン目。**後ろは教会** —— 出てきた場所から追ってくる
    ...mooks('c1_r', MOOK.soldier(3), [
      { x: 9, y: 2 },
      { x: 11, y: 2 },
    ]).map((seed) => ({ turn: 8, at: { x: seed.x, y: seed.y }, seed })),
  ],
  scripts: CH1_SCRIPTS,
};
