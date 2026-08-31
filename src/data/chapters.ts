import type { ChapterScripts, Script } from '../story/dialogue';
import type { Pos, Unit } from '../types';
import type { Seed } from './roster';
import { CH0 } from './chapters/ch0';
import { CH1 } from './chapters/ch1';
import { SKIRMISH, TOWER } from './chapters/extra';

export interface Village {
  x: number;
  y: number;
  weapon?: string;
  potion?: number;
  text: string;
}

export interface Chest {
  x: number;
  y: number;
  weapon?: string;
  gold?: number;
}

/**
 * 増援。FE は「そのターンの敵軍フェイズの頭に、盤の縁や砦から湧く」ので、
 * 湧く場所と湧くターンだけ持たせる。turn は自軍フェイズのターン数で数える。
 */
export interface Reinforcement {
  turn: number;
  at: Pos;
  seed: Seed;
  /**
   * 引き金。**自軍がここへ踏み込んだ最初の自軍フェイズに湧く。**
   *
   * ターンで湧く増援は遅く進む者を罰し、引き金で湧く増援は不用意に進む者を罰する。
   * 後半の章はほとんど後者で組む。`turn` は
   * 「これより前には湧かない」下限として残る。
   */
  when?: { x: number; y: number; r: number };
}

/**
 * ターンで起きること。**自軍フェイズの頭に、そのターンぶんがまとめて起きる。**
 *
 * 第1章のジェイムズとウィシャート、第3章のランドルフの捕縛、終章の圧縮 ——
 * 序章のほかは、どの章もこれ抜きには書けない。
 */
export interface ChapterEvent {
  /** 自軍フェイズのターン数 */
  turn: number;
  /** 流す会話 */
  script?: Script;
  /** 敵から自軍へ寝返らせる */
  defect?: string;
  /** 自軍から外して敵の AI に預ける（味方が命令を破って突出する章のため） */
  toNpc?: string;
  /** 盤に置く */
  spawn?: { seed: Seed; team: 'player' | 'enemy' }[];
  /**
   * 盤から外す。**討ち取ったことにはしない。**
   *
   * `kill` は台本どおりに倒すので `Campaign.slain` に載る。載ってしまうと
   * 「見逃した者だけが後で来る」の判定が全部狂う —— 第3章でランドルフは
   * 捕らえられるのであって死ぬのではないし、第7章で退く彼を殺したかどうかは
   * 第12章と第17章が読む。**生きたまま盤から消える者にはこちらを使う。**
   *
   * 経験値も出ない。第3章から使う。
   */
  withdraw?: string;
  /** 台本どおりに倒す。戦闘ではないので経験値も出ない */
  kill?: string;
  /**
   * この id を討ち取っていたら、この事件は起きない。
   *
   * **見逃した者だけが後で来る。** 第7章でランドルフを討てば第12章に彼は戻らない ——
   * 台本を書き分けるのではなく、盤で起きたことを `Campaign.slain` から読む。
   */
  unless?: string;
  /**
   * 地形の書き換え。**盤そのものが締まってくる章のためのもの。**
   *
   * 終章のカースは後ろから水に変わり、そこに立っていた敵は盤から落ちる。
   * HUD の残りターン表示ではなく、床の減りかたで見せる。
   */
  terrain?: { x: number; y: number; ch: string }[];
  /** ログに一行出す */
  log?: string;
}

export interface ChapterDef {
  title: string;
  map: string[];
  /**
   * FE の章目標。
   *
   * `seize` は玉座の座標を持つ。`boss` はボスを倒せば残りは要らない。
   * `survive` は `turns` ターン耐えれば勝ちで、敵を殺し切っても終わらない。
   */
  objective: {
    kind: 'seize' | 'rout' | 'boss' | 'survive' | 'escape' | 'breach';
    x?: number;
    y?: number;
    /** survive: 耐えるターン数 */
    turns?: number;
    /** breach: 石の目を読むのに要る連続ターン数（既定 3） */
    seamTurns?: number;
    /** breach: 岩が抜ける破石値（既定 60） */
    breakTotal?: number;
    /**
     * breach: 抜けた先の一マス。**岩が抜けても、まだ勝ちではない。**
     *
     * 岩に穴が開いた時点で面からここまでが石床に書き換わり、章が終わるのは
     * ロードがそこに立ったとき。目標は「壊すこと」ではなく「通り抜けること」。
     * 省けば抜けた時点で勝ちになる。
     */
    exit?: Pos;
    /**
     * 倒れたら即座に負けになるユニット。**勝ち方とは独立**していて、どの kind
     * にも足せる —— FE の「〜を守れ」は目標ではなく敗北条件のほう。
     */
    guard?: string[];
    label: string;
  };
  /** 出撃できる人数。準備画面がこれを見る */
  deploy: number;
  /**
   * 強制出撃。**外せない者。** ロードは常に強制なので書かない。
   *
   * 第10章のインヴァルーリがこれの裏で、あそこはロバートを **書かない** ことで
   * 章が成立する。
   */
  forced?: string[];
  /** 出撃位置。先頭から順に配る */
  starts: Pos[];
  enemies: Seed[];
  villages: Village[];
  chests: Chest[];
  shop: { weapon: string; price: number }[];
  /** 途中で湧く敵。無い章は空 */
  reinforcements?: Reinforcement[];
  /** 闘技場の相手の強さ。地形 A を置いた章だけ使う */
  arenaLevel?: number;
  /** その章の会話。無い章（塔・魔物の群れ）は台詞なしで進む */
  scripts?: ChapterScripts;
  /**
   * 味方 NPC。自軍として盤に置くが出撃枠は食わない。動かせないよう mov 0 と
   * 武器なしで作るのが基本で、FE の「守れ」の対象がこれ。
   */
  allies?: Seed[];
  /** ターンで起きること。第1章から要る */
  events?: ChapterEvent[];
  /**
   * 戦場の霧。**視界の半径（マス）。** 0 か未指定なら霧なし。
   *
   * 自軍から見えていないマスは暗く沈み、そこにいる敵は描かれない。第14章の
   * パースと第17章のエディンバラがこれで、盤の広さではなく「見えない」ことが敵になる。
   */
  fog?: number;
}

/** 本編。ワールドマップに並ぶのはこれだけで、cleared もこれを数える */
export const CHAPTERS: ChapterDef[] = [CH0, CH1];

/**
 * 本編の外の戦い。塔と、彷徨く魔物の群れ。章番号の続きに置いて、
 * loadChapter からは同じ番号で引けるようにする。
 */
export const TOWER_INDEX = CHAPTERS.length;
export const SKIRMISH_INDEX = CHAPTERS.length + 1;
const ALL_CHAPTERS: ChapterDef[] = [...CHAPTERS, TOWER, SKIRMISH];

export function chapterDef(index: number): ChapterDef {
  return ALL_CHAPTERS[Math.max(0, Math.min(ALL_CHAPTERS.length - 1, index))];
}

/** 本編の章か。塔と群れは進行に数えない */
export function isStoryChapter(index: number) {
  return index < CHAPTERS.length;
}

/**
 * いま読み込んでいる章。
 *
 * `MAP` などを `let` で公開しているのは、章を切り替えたときに読み手側へそのまま
 * 伝わるようにするため（ES モジュールの束縛は生きている）。扉を開けると地形が
 * 書き換わるので、章を読み直すたびに定義から作り直す。
 */
let CHAPTER = 0;
export let TITLE = CH0.title;
export let MAP: string[] = CH0.map.slice();
export let MAP_W = MAP[0].length;
export let MAP_H = MAP.length;
export let OBJECTIVE = CH0.objective;
export let VILLAGES: Village[] = CH0.villages;
export let CHESTS: Chest[] = CH0.chests;
export let SHOP = CH0.shop;
export let REINFORCEMENTS: Reinforcement[] = CH0.reinforcements ?? [];
export let ARENA_LEVEL = CH0.arenaLevel ?? 0;
export let FOG = CH0.fog ?? 0;
export let EVENTS: ChapterEvent[] = CH0.events ?? [];

export const START_GOLD = 3000;

export function loadChapter(index: number) {
  const c = chapterDef(index);
  CHAPTER = index;
  TITLE = c.title;
  MAP = c.map.slice();
  MAP_W = MAP[0].length;
  MAP_H = MAP.length;
  OBJECTIVE = c.objective;
  VILLAGES = c.villages;
  CHESTS = c.chests;
  SHOP = c.shop;
  REINFORCEMENTS = c.reinforcements ?? [];
  ARENA_LEVEL = c.arenaLevel ?? 0;
  FOG = c.fog ?? 0;
  EVENTS = c.events ?? [];
}

/** 扉を開けた後の地形を書き戻す。中断から再開するときに使う */
export function setMap(rows: string[]) {
  MAP = rows.slice();
  MAP_W = MAP[0].length;
  MAP_H = MAP.length;
}

function chapter(): ChapterDef {
  return chapterDef(CHAPTER);
}

/** その章の敵。自軍は campaign 側が持ち回る */
export function createEnemies(build: (s: Seed, team: 'player' | 'enemy') => Unit): Unit[] {
  return chapter().enemies.map((s) => build(s, 'enemy'));
}

/** その章の味方 NPC。出撃枠は食わないので campaign を通さない */
export function createAllies(build: (s: Seed, team: 'player' | 'enemy') => Unit): Unit[] {
  return (chapter().allies ?? []).map((s) => build(s, 'player'));
}
