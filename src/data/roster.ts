import type { Affinity, Stats, Unit } from '../types';
import { SUPPORT_PAIRS } from '../story/supports';
import { cloneWeapon, WEXP_THRESHOLD } from './weapons';

/** 能力値をまとめて書くための省略。順番は Stats のとおり */
function st(
  hp: number,
  str: number,
  mag: number,
  skl: number,
  spd: number,
  lck: number,
  def: number,
  res: number,
  con: number,
  mov: number,
): Stats {
  return { hp, str, mag, skl, spd, lck, def, res, con, mov };
}

export interface Seed {
  id: string;
  name: string;
  classId: string;
  level: number;
  stats: Stats;
  growth: Stats;
  x: number;
  y: number;
  weapons: string[];
  affinity: Affinity;
  wexp?: Partial<Record<string, number>>;
  potion?: number;
  keys?: number;
  seals?: number;
  ai?: Unit['ai'];
  isLord?: boolean;
  isBoss?: boolean;
  recruitableBy?: string;
  /** 加入する章（0 起点）。無ければ最初から居る */
  joinsAt?: number;
  /**
   * この id を討ち取っていたら、そもそも仲間にならない。
   *
   * ランドルフは第7章に敵として出る。討てば第12章で仲間にならない。ならないのに準備画面へ
   * 並んでいたら同じ矛盾を一段下でやることになる（`Campaign.available`）。
   */
  unlessSlain?: string;
  /** 味方 NPC。自軍だが操作できず、行動済みで始まる */
  npc?: boolean;
}

/**
 * 自軍の顔ぶれ。章をまたいで持ち越すので、章のデータからは切り離してある。
 *
 * **id は設計名（ラテン綴り）、`name` は劇中の表記（カタカナ）。** 全員が実在の
 * 人物で、設計は `specs/story/roster.md`。
 *
 * **加入章は `joinsAt` に入っている**（0 起点。序章が 0、第1章が 1）。campaign が
 * それを見て、まだ加入していない者を出撃名簿から外す。章の途中で入る者は
 * 章の `events` が盤に置く —— ジェイムズは第1章の二ターン目に教会の塀を越えてくる。
 *
 * いまコードに載っているのは第一部の顔ぶれだけ。第2章から先は未実装。
 */
export const ROSTER: Seed[] = [
  /**
   * ロバート・ブルース、キャリック伯。**good man ではない。**
   *
   * 序章の時点で彼はエドワード1世に二度誓って二度破っており、第1章では政敵を
   * 教会で刺す。台本はそれを弁解しない。剣は祖父から受け継いだ「カーリックの剣」で、
   * rapier ではなく、騎馬に強いのは槍衾と同じ理屈から。
   */
  {
    id: 'p_robert',
    name: 'ロバート',
    classId: 'lord',
    level: 3,
    x: 9,
    y: 12,
    affinity: 'fire',
    stats: st(21, 7, 1, 9, 10, 6, 6, 2, 6, 5),
    growth: st(75, 50, 15, 55, 55, 45, 35, 20, 0, 0),
    weapons: ['rapier', 'ironSword'],
    keys: 1,
    wexp: { sword: 45 },
    potion: 2,
    isLord: true,
    seals: 1,
  },
  /** エドワード・ブルース。弟。攻めることについてはだいたい正しく、他は全部間違える */
  {
    id: 'p_edward',
    name: 'エドワード',
    classId: 'fighter',
    level: 3,
    x: 8,
    y: 12,
    affinity: 'fire',
    stats: st(28, 9, 0, 6, 7, 3, 5, 0, 12, 5),
    growth: st(85, 60, 5, 40, 45, 25, 25, 10, 0, 0),
    weapons: ['ironAxe', 'handAxe'],
    wexp: { axe: 60 },
    potion: 1,
  },
  /**
   * ニール・ブルース。弟。**第5章キルドラミーで台本どおりに死ぬ。**
   *
   * 槍兵の見本として最初から居る —— 槍衾を教えるのは彼の役目で、居なくなるのも
   * 彼の役目。第一部は「失う」ことを教える部なので、教えた本人が最初に消える。
   */
  {
    id: 'p_nigel',
    name: 'ニール',
    classId: 'knight',
    level: 4,
    x: 10,
    y: 12,
    affinity: 'ice',
    stats: st(26, 8, 0, 6, 4, 4, 10, 2, 13, 4),
    growth: st(85, 50, 0, 40, 25, 30, 45, 15, 0, 0),
    weapons: ['ironLance'],
    wexp: { lance: 50 },
    potion: 1,
  },
  /** ニール・キャンベル。最初から最後まで居る唯一の騎馬。山では役に立たない */
  {
    id: 'p_campbell',
    name: 'キャンベル',
    classId: 'cavalier',
    level: 4,
    x: 11,
    y: 12,
    affinity: 'wind',
    stats: st(24, 8, 1, 8, 9, 5, 7, 2, 10, 7),
    growth: st(80, 50, 10, 50, 50, 35, 35, 15, 0, 0),
    weapons: ['ironLance', 'ironSword'],
    keys: 1,
    wexp: { lance: 45, sword: 30 },
  },
  /**
   * サイモン・フレイザー。**第4章ダリーで捕らえられ、九月に処刑される。**
   * 序章から居るのに支援会話が一つも無いのは、そこまで居ないから。
   */
  {
    id: 'p_fraser',
    name: 'フレイザー',
    classId: 'fighter',
    level: 5,
    x: 12,
    y: 12,
    affinity: 'thunder',
    stats: st(27, 9, 0, 9, 9, 4, 6, 1, 11, 5),
    growth: st(75, 50, 0, 55, 55, 25, 25, 10, 0, 0),
    weapons: ['ironAxe', 'handAxe'],
    wexp: { axe: 90 },
  },
  /**
   * ロバート・ウィシャート、グラスゴー司教。**二章だけ居る。**
   *
   * 殺しの赦免はグラスゴーで、法衣と旗を出したのもそこ —— **ダンフリーズには居ない。**
   * 第2章スクーンで戴冠させ、その年のうちにイングランドに捕らえられて
   * 名簿から消える。一三一四年の捕虜交換で盲いて帰ってくるが、盤には二度と立たない。
   * 上級職を最初から持っている代わりに伸びない —— FE でいう初期の上級職の位置。
   */
  {
    id: 'p_wishart',
    name: 'ウィシャート',
    classId: 'bishop',
    level: 3,
    x: 7,
    y: 12,
    affinity: 'light',
    stats: st(26, 2, 12, 10, 8, 9, 7, 14, 7, 5),
    growth: st(40, 5, 25, 25, 20, 30, 15, 30, 0, 0),
    weapons: ['heal', 'mend'],
    wexp: { staff: 180 },
    potion: 2,
    joinsAt: 2,
  },
  /**
   * ジェイムズ・ダグラス。**この編成の第二の主役。**
   *
   * 父はイングランドの牢で死に、領地は取り上げられている。**ダンフリーズには居ない** ——
   * 彼が合流するのはスクーンへ向かう道中で、三月。斥候の系統なのは鍵が要るからではなく、第四部の
   * 三つの城が全部この男の戦い方だから。
   */
  {
    id: 'p_james',
    name: 'ジェイムズ',
    classId: 'thief',
    level: 2,
    x: 6,
    y: 12,
    affinity: 'dark',
    stats: st(19, 6, 0, 11, 13, 5, 4, 1, 7, 6),
    growth: st(70, 45, 0, 65, 70, 40, 25, 20, 0, 0),
    weapons: ['ironSword'],
    keys: 2,
    wexp: { sword: 30 },
    joinsAt: 2,
  },
  /**
   * ロジャー・ド・カークパトリック。**ダンフリーズで教会へ戻った男。**
   *
   * ブルースが外へ出てきて「仕留めたかどうか分からん」と言ったのに対し、
   * 何も言わずに中へ入り、しばらくして出てきた。伝わっている台詞は
   * 「確かめてくる」の一言だけで、それがこの男の全部。
   *
   * ブルース家の隣領で、キャリックの古い付き合い。第1章から居る。
   */
  {
    id: 'p_kirkpatrick',
    name: 'カークパトリック',
    classId: 'fighter',
    level: 4,
    x: 7,
    y: 12,
    affinity: 'ice',
    stats: st(26, 9, 0, 7, 7, 3, 6, 1, 11, 5),
    growth: st(80, 55, 0, 45, 40, 20, 30, 10, 0, 0),
    weapons: ['ironAxe', 'ironSword'],
    wexp: { axe: 60 },
    joinsAt: 1,
  },
  /**
   * クリストファー・セトン。**ブルースの義弟**（妹クリスティーナの夫）。
   *
   * 教会の外でロバート・コミンが斬りかかってきたのを討ち取ったのがこの男。
   * ロージアンの家柄で、イングランドにも領地を持っている —— 失うものがある側の
   * 人間が、妻の兄のためにそれを全部捨てる、というのがこの人の筋。
   *
   * 一三〇六年に捕らえられ、ダンフリーズで処刑される。第1章から居る。
   */
  {
    id: 'p_seton_c',
    name: 'セトン',
    classId: 'cavalier',
    level: 5,
    x: 6,
    y: 12,
    affinity: 'light',
    stats: st(26, 9, 1, 9, 9, 4, 8, 2, 11, 7),
    growth: st(80, 50, 10, 50, 45, 30, 35, 15, 0, 0),
    weapons: ['ironLance', 'ironSword'],
    keys: 1,
    wexp: { lance: 60, sword: 45 },
    joinsAt: 1,
  },
];

/** その章までに加入しているか。章は 0 起点 */
export function joinedBy(id: string, chapter: number): boolean {
  const seed = ROSTER.find((s) => s.id === id);
  return !seed || (seed.joinsAt ?? 0) <= chapter;
}

export function build(seed: Seed, team: 'player' | 'enemy'): Unit {
  const items = seed.weapons.map(cloneWeapon);

  // 持たせた武器は必ず装備できるよう、必要な熟練度を最低保証する
  const wexp = { ...seed.wexp } as Unit['wexp'];
  for (const w of items) {
    const need = WEXP_THRESHOLD[w.rank];
    if ((wexp[w.type] ?? 0) < need) wexp[w.type] = need;
  }

  return {
    id: seed.id,
    name: seed.name,
    team,
    classId: seed.classId,
    level: seed.level,
    exp: 0,
    stats: { ...seed.stats },
    growth: { ...seed.growth },
    hp: seed.stats.hp,
    x: seed.x,
    y: seed.y,
    px: seed.x,
    py: seed.y,
    items,
    equipped: 0,
    potion: seed.potion ?? 0,
    keys: seed.keys ?? 0,
    acted: false,
    ai: seed.ai,
    isLord: seed.isLord,
    isBoss: seed.isBoss,
    affinity: seed.affinity,
    supports: [],
    wexp,
    seals: seed.seals ?? 0,
    recruitableBy: seed.recruitableBy,
    npc: seed.npc,
  };
}

/**
 * 支援会話が用意されているペアだけ、支援の枠を作る。
 *
 * **説得で後から加わった者にも張り直せるように、外に出してある。** 第1章の城代は
 * 第1章の敵として盤に出て、説得されて自軍になる —— ROSTER を作った時点では
 * 隊にいないので、そのままだと誰とも友好度が溜まらない。
 */
export function linkSupports(units: Unit[]) {
  for (const [a, b] of SUPPORT_PAIRS) {
    const ua = units.find((u) => u.id === a);
    const ub = units.find((u) => u.id === b);
    if (!ua || !ub) continue;
    if (!ua.supports.some((s) => s.with === b)) ua.supports.push({ with: b, points: 0, rank: 0 });
    if (!ub.supports.some((s) => s.with === a)) ub.supports.push({ with: a, points: 0, rank: 0 });
  }
}

/** 自軍を作る。章をまたいで同じ配列を使い回す */
export function createRoster(): Unit[] {
  const units = ROSTER.map((s) => build(s, 'player'));
  linkSupports(units);
  return units;
}
