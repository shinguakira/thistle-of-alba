import type { ChapterDef } from '../chapters';
import type { Seed } from '../roster';
import type { Stats } from '../../types';

/**
 * 本編の外にある戦い。取り残された守備隊の詰所と、国境を荒らして回る一団に
 * 当たる。章の進行には数えないので、勝っても cleared は進まない。
 *
 * どちらも目標は全滅で、話も無い。経験値と所持金のためだけにある。魔物は出ない ——
 * この編成に魔物は居ない（`specs/story/reskin.md`）。
 */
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

function foe(id: string, name: string, classId: string, level: number, x: number, y: number, weapon: string): Seed {
  const s = level;
  return {
    id,
    name,
    classId,
    level,
    x,
    y,
    affinity: 'dark',
    stats: st(18 + s * 2, 5 + s, 0, 3 + s, 3 + s, 0, 3 + Math.floor(s / 2), Math.floor(s / 3), 10, 4),
    growth: st(0, 0, 0, 0, 0, 0, 0, 0, 0, 0),
    weapons: [weapon],
    ai: 'aggressive',
  };
}

/** 詰所。狭い縦長の階で、四方から寄ってくる */
export const TOWER: ChapterDef = {
  title: '守備隊の詰所',
  map: [
    'wwwwwwwwwwwwwwwwwwww',
    'wwwww..F...F..wwwwww',
    'wwwww.........wwwwww',
    'wwww...b...b...wwwww',
    'wwww...........wwwww',
    'www.....,,,.....wwww',
    'www..b..,,,..b..wwww',
    'www.....,,,.....wwww',
    'wwww...........wwwww',
    'wwww...b...b...wwwww',
    'wwwww.........wwwwww',
    'wwwww.........wwwwww',
    'wwwww.........wwwwww',
    'wwwwwwwwwwwwwwwwwwww',
  ],
  objective: { kind: 'rout', label: '敵の全滅' },
  deploy: 6,
  starts: [
    { x: 8, y: 12 },
    { x: 9, y: 12 },
    { x: 10, y: 12 },
    { x: 11, y: 12 },
    { x: 8, y: 11 },
    { x: 9, y: 11 },
    { x: 10, y: 11 },
    { x: 11, y: 11 },
  ],
  enemies: [
    foe('tw1', '兵士', 'soldier', 6, 6, 2, 'ironLance'),
    foe('tw2', '兵士', 'soldier', 6, 13, 2, 'ironLance'),
    foe('tw3', '傭兵', 'mercenary', 7, 5, 6, 'ironSword'),
    foe('tw4', '傭兵', 'mercenary', 7, 14, 6, 'ironSword'),
    foe('tw5', '狩人', 'eArcher', 8, 9, 1, 'ironBow'),
    foe('tw6', '狩人', 'eArcher', 8, 10, 1, 'ironBow'),
    foe('tw7', '山賊', 'brigand', 8, 7, 4, 'ironAxe'),
    foe('tw8', '山賊', 'brigand', 8, 12, 4, 'ironAxe'),
  ],
  villages: [],
  chests: [],
  shop: [],
  reinforcements: [
    { turn: 3, at: { x: 9, y: 1 }, seed: foe('tw9', '兵士', 'soldier', 7, 9, 1, 'ironLance') },
    { turn: 3, at: { x: 10, y: 1 }, seed: foe('tw10', '兵士', 'soldier', 7, 10, 1, 'ironLance') },
    { turn: 6, at: { x: 9, y: 1 }, seed: foe('tw11', '傭兵', 'mercenary', 9, 9, 1, 'ironSword') },
  ],
};

/** ワールドマップを流れていく一団。小さく、短く終わる */
export const SKIRMISH: ChapterDef = {
  title: '国境の荒らし',
  map: [
    'wwwwwwwwwwwwwwwwwwww',
    'w,,..f.....f....,,,w',
    'w..,,....b....,,...w',
    'w.f..,,,...,,,..f..w',
    'w....b..,,,..b.....w',
    'w,,....,,,,,....,,,w',
    'w..f...,,.,,...f...w',
    'w....b.......b.....w',
    'w,,..f.......f..,,,w',
    'w....,,,...,,,.....w',
    'w..b...........b...w',
    'w,,....f...f....,,,w',
    'w..................w',
    'wwwwwwwwwwwwwwwwwwww',
  ],
  objective: { kind: 'rout', label: '敵の全滅' },
  deploy: 5,
  starts: [
    { x: 8, y: 11 },
    { x: 9, y: 11 },
    { x: 10, y: 11 },
    { x: 11, y: 11 },
    { x: 8, y: 10 },
    { x: 9, y: 10 },
    { x: 10, y: 10 },
    { x: 11, y: 10 },
  ],
  enemies: [
    foe('sk1', '兵士', 'soldier', 4, 5, 3, 'ironLance'),
    foe('sk2', '兵士', 'soldier', 4, 14, 3, 'ironLance'),
    foe('sk3', '傭兵', 'mercenary', 5, 9, 2, 'ironSword'),
    foe('sk4', '狩人', 'eArcher', 5, 10, 2, 'ironBow'),
    foe('sk5', '山賊', 'brigand', 5, 3, 6, 'ironAxe'),
  ],
  villages: [],
  chests: [],
  shop: [],
};
