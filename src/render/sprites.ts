import { classOf } from '../data/classes';
import { battleWeapon, equippedWeapon } from '../battle/combat';
import type { Unit, WeaponType } from '../types';
import robertPortraitUrl from '../assets/portraits/robert.png';
import edwardPortraitUrl from '../assets/portraits/edward.png';
import nigelPortraitUrl from '../assets/portraits/nigel.png';
import campbellPortraitUrl from '../assets/portraits/campbell.png';
import fraserPortraitUrl from '../assets/portraits/fraser.png';
import wishartPortraitUrl from '../assets/portraits/wishart.png';
import jamesPortraitUrl from '../assets/portraits/james.png';
import hazelrigPortraitUrl from '../assets/portraits/hazelrig.png';
import comynRPortraitUrl from '../assets/portraits/comyn_r.png';
import comynJohnPortraitUrl from '../assets/portraits/comyn_john.png';

const SKIN = '#f0c9a0';
/**
 * コード描画の顔に使う髪の色。**クラスごとに一色。**
 *
 * 一三〇六年のスコットランドなので、**人の髪にある色しか置かない。** 青や紫は
 * 退役したクラスに残っているだけで、この編成では引かれない。
 */
const HAIR: Record<string, string> = {
  lord: '#3a2a20',
  masterLord: '#3a2a20',
  cavalier: '#5a4030',
  paladin: '#5a4030',
  greatKnight: '#6a6258',
  fighter: '#7a3a24',
  warrior: '#7a3a24',
  berserker: '#8a4028',
  archer: '#8a6a40',
  sniper: '#8a6a40',
  ranger: '#7a6038',
  thief: '#241c1a',
  rogue: '#241c1a',
  assassin: '#1c1614',
  cleric: '#a89880',
  bishop: '#b0a488',
  monk: '#9a8c70',
  troubadour: '#6a3826',
  valkyrie: '#6a3826',
  dancer: '#9a7a4a',

  brigand: '#3a2a22',
  mercenary: '#c8c2b4',
  soldier: '#4a3a52',
  eArcher: '#6a4a30',
  knight: '#3a3f5a',
  general: '#2a1c26',

  // ---- 退役。この編成では引かれない（`specs/story/reskin.md`）
  mage: '#5f4a9c',
  sage: '#5f4a9c',
  mageKnight: '#7a68c0',
  shaman: '#2c2036',
  pegasus: '#7ec8e0',
  falcoknight: '#7ec8e0',
  wyvernKnight: '#4a8f7a',
  revenant: '#7f8f72',
  bael: '#3a2418',
  mogall: '#2a1a38',
  gargoyle: '#39424c',
};

function roundedPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawWeaponGlyph(ctx: CanvasRenderingContext2D, type: WeaponType, x: number, y: number, s: number, facing: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing, 1);
  ctx.lineCap = 'round';
  const steel = '#dfe6f5';
  const wood = '#8a5a35';

  switch (type) {
    case 'sword':
      ctx.strokeStyle = steel;
      ctx.lineWidth = s * 0.07;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.12);
      ctx.lineTo(s * 0.06, -s * 0.42);
      ctx.stroke();
      ctx.strokeStyle = '#c8a24a';
      ctx.lineWidth = s * 0.05;
      ctx.beginPath();
      ctx.moveTo(-s * 0.07, s * 0.06);
      ctx.lineTo(s * 0.1, s * 0.02);
      ctx.stroke();
      break;
    case 'lance':
      ctx.strokeStyle = wood;
      ctx.lineWidth = s * 0.06;
      ctx.beginPath();
      ctx.moveTo(-s * 0.02, s * 0.3);
      ctx.lineTo(s * 0.08, -s * 0.5);
      ctx.stroke();
      ctx.fillStyle = steel;
      ctx.beginPath();
      ctx.moveTo(s * 0.08, -s * 0.62);
      ctx.lineTo(s * 0.16, -s * 0.4);
      ctx.lineTo(0, -s * 0.4);
      ctx.closePath();
      ctx.fill();
      break;
    case 'axe':
      ctx.strokeStyle = wood;
      ctx.lineWidth = s * 0.07;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.25);
      ctx.lineTo(s * 0.05, -s * 0.45);
      ctx.stroke();
      ctx.fillStyle = steel;
      ctx.beginPath();
      ctx.moveTo(s * 0.05, -s * 0.5);
      ctx.quadraticCurveTo(s * 0.34, -s * 0.36, s * 0.05, -s * 0.16);
      ctx.closePath();
      ctx.fill();
      break;
    case 'bow':
      ctx.strokeStyle = wood;
      ctx.lineWidth = s * 0.06;
      ctx.beginPath();
      ctx.arc(0, -s * 0.16, s * 0.28, -Math.PI * 0.45, Math.PI * 0.45);
      ctx.stroke();
      ctx.strokeStyle = '#e8e8e8';
      ctx.lineWidth = s * 0.02;
      ctx.beginPath();
      ctx.moveTo(s * 0.03, -s * 0.4);
      ctx.lineTo(s * 0.03, s * 0.08);
      ctx.stroke();
      break;
    case 'anima':
    case 'light':
    case 'dark': {
      const cover = type === 'anima' ? '#7a3fb0' : type === 'light' ? '#d8c56a' : '#2c2038';
      const page = type === 'dark' ? '#c0a8d8' : '#f2e6ff';
      ctx.fillStyle = cover;
      roundedPath(ctx, -s * 0.02, -s * 0.28, s * 0.22, s * 0.28, s * 0.03);
      ctx.fill();
      ctx.fillStyle = page;
      ctx.fillRect(s * 0.02, -s * 0.24, s * 0.14, s * 0.2);
      break;
    }
    case 'monster':
      ctx.strokeStyle = '#e8e0d0';
      ctx.lineWidth = s * 0.05;
      ctx.lineCap = 'round';
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(s * 0.02, -s * 0.05 + i * s * 0.08);
        ctx.quadraticCurveTo(s * 0.16, -s * 0.1 + i * s * 0.09, s * 0.24, -s * 0.24 + i * s * 0.1);
        ctx.stroke();
      }
      break;
    case 'staff':
      ctx.strokeStyle = '#c9b27a';
      ctx.lineWidth = s * 0.06;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.28);
      ctx.lineTo(s * 0.05, -s * 0.4);
      ctx.stroke();
      ctx.fillStyle = '#8fe6ff';
      ctx.beginPath();
      ctx.arc(s * 0.05, -s * 0.5, s * 0.1, 0, Math.PI * 2);
      ctx.fill();
      break;
  }
  ctx.restore();
}

/** バエル（蜘蛛）とモーグル（眼球）は人型で描かない */
function drawMonsterShape(ctx: CanvasRenderingContext2D, classId: string, cx: number, base: number, s: number, facing: number) {
  if (classId === 'bael') {
    const bodyY = base - s * 0.26;
    ctx.strokeStyle = '#241408';
    ctx.lineWidth = s * 0.045;
    ctx.lineCap = 'round';
    for (const dir of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const spread = 0.22 + i * 0.13;
        ctx.beginPath();
        ctx.moveTo(cx + dir * s * 0.1, bodyY);
        ctx.quadraticCurveTo(cx + dir * s * spread * 1.9, bodyY - s * 0.2, cx + dir * s * (spread + 0.16), base);
        ctx.stroke();
      }
    }
    ctx.fillStyle = '#4a2c18';
    ctx.beginPath();
    ctx.ellipse(cx, bodyY, s * 0.26, s * 0.19, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5f3a20';
    ctx.beginPath();
    ctx.ellipse(cx + facing * s * 0.22, bodyY - s * 0.06, s * 0.13, s * 0.11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff5a4a';
    for (const d of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(cx + facing * s * 0.26, bodyY - s * 0.1 + d * s * 0.05, s * 0.025, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  // モーグル
  const eyeY = base - s * 0.42;
  const r = s * 0.27;
  ctx.fillStyle = '#3a2450';
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(cx, eyeY);
    ctx.quadraticCurveTo(cx + dir * s * 0.55, eyeY - s * 0.32, cx + dir * s * 0.2, eyeY + s * 0.3);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#f2e8f8';
  ctx.beginPath();
  ctx.arc(cx, eyeY, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a3fc0';
  ctx.beginPath();
  ctx.arc(cx + facing * r * 0.24, eyeY, r * 0.52, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#160a20';
  ctx.beginPath();
  ctx.arc(cx + facing * r * 0.28, eyeY, r * 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.beginPath();
  ctx.arc(cx + facing * r * 0.1, eyeY - r * 0.34, r * 0.12, 0, Math.PI * 2);
  ctx.fill();
}

/** シート持ちのユニットが再生できるアニメーション */
export type Clip = 'idle' | 'walk' | 'attack' | 'crit' | 'dodge' | 'hit' | 'die';

export interface SpriteOpts {
  /** 1 = 右向き, -1 = 左向き */
  facing?: number;
  acted?: boolean;
  bob?: number;
  showWeapon?: boolean;
  /** 足元の影とチームリングを描くか（戦闘画面では自前で描く） */
  ground?: boolean;
  /** 再生するアニメーション。シートを持たないユニットでは無視される */
  clip?: Clip;
  /**
   * クリップ内の進行度 0..1。攻撃や被弾のように「戦闘演出の進み方に合わせて
   * コマを送りたい」ものは、時計ではなく演出側から位置を渡す。省略すると時計で
   * 回るので、待機と歩行はこちらでよい。
   */
  clipT?: number;
}

/**
 * シートの一コマ。**84px 四方**で、一枚に全クリップが横に並ぶ。
 *
 * PixelLab に登録したキャラクターから生成すると、クリップをまたいでも同じ絵の
 * ままになる（`AGENTS.md`）。いま登録は無いので、盤の上の絵は全員このファイルが
 * コードで描いている。
 */
const SHEET_FRAME = 84;

interface SheetClip {
  /** 開始コマとコマ数 */
  at: [number, number];
  fps: number;
  loop: boolean;
}

/**
 * シートを持つユニット。**いまは誰も持っていない。**
 *
 * アマギ編のシゲルとアキラの二枚があったが、あれはこの編成の誰でもないので
 * 消した。仮に当てておくと「絵がある」ように見えてしまい、いつまでも発注されない。
 *
 * ブルース一党の絵は `tools/sprites/` で登録から起こす —— `char` で立ち絵を
 * 登録し、`anim` をクリップごとに叩き、`job` で回収する。出来たらここへ、
 * 足元の行（全コマを走査した最下端の一つ下）と一緒に載せる。
 */
const SHEET_UNITS: Record<string, { url: string; bottom: number; clips: Record<Clip, SheetClip> }> = {};

/**
 * 会話パートの立ち絵。マップのスプライトとは別物で、こちらは顔が顔として描ける
 * 大きさで一枚絵になっている（FE も分けている）。
 *
 * **寸法は絵ごとに実測して持つ。** `cx` は頭の中心の列、`bottom` は絵の中身の
 * 下端の行、`height` は中身の高さ（髪の先から下端まで）。三つとも
 * `tools` の計測に頼らず、アルファの通っている範囲を走査して出した値。
 * これが無いと、絵ごとに顔の位置と大きさがずれる。
 *
 * 十枚とも 1254px 前後の透過 PNG。コミン（叔父）だけ 1312x1199 と縦横比が違う。
 */
const PORTRAIT_UNITS: Record<string, { url: string; cx: number; bottom: number; height: number }> = {
  p_robert: { url: robertPortraitUrl, cx: 588, bottom: 1237, height: 1210 },
  p_edward: { url: edwardPortraitUrl, cx: 593, bottom: 1243, height: 1233 },
  p_nigel: { url: nigelPortraitUrl, cx: 595, bottom: 1245, height: 1210 },
  p_campbell: { url: campbellPortraitUrl, cx: 571, bottom: 1231, height: 1201 },
  p_fraser: { url: fraserPortraitUrl, cx: 590, bottom: 1237, height: 1193 },
  p_wishart: { url: wishartPortraitUrl, cx: 619, bottom: 1231, height: 1187 },
  p_james: { url: jamesPortraitUrl, cx: 597, bottom: 1238, height: 1216 },
  e_hazelrig: { url: hazelrigPortraitUrl, cx: 593, bottom: 1231, height: 1203 },
  e_comyn_r: { url: comynRPortraitUrl, cx: 630, bottom: 1197, height: 1180 },
  // 盤には一度も立たない。第1章の前口上で刺されて終わる（`story/cameo.ts`）
  c1_comyn: { url: comynJohnPortraitUrl, cx: 634, bottom: 1248, height: 1226 },
};

const sheetImages = new Map<string, HTMLImageElement>();

function sheetImage(url: string): HTMLImageElement | undefined {
  let img = sheetImages.get(url);
  if (!img) {
    img = new Image();
    img.src = url;
    sheetImages.set(url, img);
  }
  return img.complete && img.naturalWidth > 0 ? img : undefined;
}

/** シート持ちのユニットを描く。まだ読み込めていなければ false を返す */
function drawFromSheet(
  ctx: CanvasRenderingContext2D,
  u: Unit,
  cx: number,
  cy: number,
  s: number,
  facing: number,
  opts: SpriteOpts,
): boolean {
  const def = SHEET_UNITS[u.id];
  if (!def) return false;
  const img = sheetImage(def.url);
  if (!img) return false;

  const clip = def.clips[opts.clip ?? 'idle'];
  const [from, count] = clip.at;
  let step: number;
  if (opts.clipT === undefined) {
    step = Math.floor(performance.now() / (1000 / clip.fps));
  } else {
    step = Math.floor(opts.clipT * count);
  }
  // ループしないクリップは最後のコマで止める。死亡が待機に戻ってしまうのが
  // 一番目につく。
  const frame = from + (clip.loop ? step % count : Math.min(count - 1, Math.max(0, step)));
  // 84px の枠に 57px の絵。枠ではなく絵の高さで合わせないと、他のユニットと
  // 背丈が揃わない。
  const scale = (s * 1.35) / SHEET_FRAME;
  const w = SHEET_FRAME * scale;

  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.translate(cx, cy);
  if (facing < 0) ctx.scale(-1, 1);
  ctx.drawImage(img, frame * SHEET_FRAME, 0, SHEET_FRAME, SHEET_FRAME, -w / 2, -(def.bottom / SHEET_FRAME) * w, w, w);
  ctx.restore();
  return true;
}

/** cx, cy は足元中心。s は全高の目安 */
export function drawUnitSprite(ctx: CanvasRenderingContext2D, u: Unit, cx: number, cy: number, s: number, opts: SpriteOpts = {}) {
  const cls = classOf(u.classId);
  const facing = opts.facing ?? (u.team === 'player' ? 1 : -1);
  const bob = opts.bob ?? 0;

  ctx.save();
  if (opts.acted) ctx.filter = 'grayscale(0.85) brightness(0.7)';

  if (opts.ground !== false) {
    // 影
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(cx, cy, s * 0.3, s * 0.11, 0, 0, Math.PI * 2);
    ctx.fill();

    // チーム識別のフットリング
    ctx.strokeStyle = u.team === 'player' ? 'rgba(110,180,255,0.9)' : 'rgba(255,110,110,0.9)';
    ctx.lineWidth = Math.max(1.5, s * 0.045);
    ctx.beginPath();
    ctx.ellipse(cx, cy, s * 0.3, s * 0.11, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  const top = cy - bob;

  if (drawFromSheet(ctx, u, cx, top, s, facing, opts)) {
    ctx.restore();
    return;
  }

  // 魔物は専用シルエット
  if (u.classId === 'bael' || u.classId === 'mogall') {
    drawMonsterShape(ctx, u.classId, cx, top, s, facing);
    ctx.restore();
    return;
  }

  if (cls.moveType === 'flier') {
    // 翼
    ctx.fillStyle = 'rgba(235,245,255,0.92)';
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx, top - s * 0.5);
      ctx.quadraticCurveTo(cx + dir * s * 0.5, top - s * 0.95, cx + dir * s * 0.16, top - s * 0.28);
      ctx.closePath();
      ctx.fill();
    }
  }

  if (cls.moveType === 'mounted') {
    // 馬体
    ctx.fillStyle = '#6b4a34';
    roundedPath(ctx, cx - s * 0.32, top - s * 0.4, s * 0.64, s * 0.3, s * 0.1);
    ctx.fill();
    ctx.fillStyle = '#563a28';
    ctx.fillRect(cx - s * 0.26, top - s * 0.14, s * 0.09, s * 0.14);
    ctx.fillRect(cx + s * 0.17, top - s * 0.14, s * 0.09, s * 0.14);
    ctx.fillStyle = '#6b4a34';
    ctx.beginPath();
    ctx.ellipse(cx + facing * s * 0.34, top - s * 0.5, s * 0.11, s * 0.08, facing * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // GBA 系 FE のマップスプライトに寄せて、頭を大きく・暗色のアウトラインを入れる
  const outline = '#20172a';
  const lw = Math.max(1.2, s * 0.045);
  const bodyBase = cls.moveType === 'mounted' ? top - s * 0.32 : top;
  const bodyH = s * 0.4;
  const headR = s * 0.2;
  const headY = bodyBase - bodyH - headR * 0.8;

  ctx.lineJoin = 'round';
  ctx.strokeStyle = outline;
  ctx.lineWidth = lw;

  // マント・胴
  ctx.fillStyle = cls.color;
  ctx.beginPath();
  ctx.moveTo(cx - s * 0.3, bodyBase);
  ctx.quadraticCurveTo(cx - s * 0.26, bodyBase - bodyH * 0.85, cx - s * 0.19, bodyBase - bodyH);
  ctx.lineTo(cx + s * 0.19, bodyBase - bodyH);
  ctx.quadraticCurveTo(cx + s * 0.26, bodyBase - bodyH * 0.85, cx + s * 0.3, bodyBase);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 明るい面（左上からの光）
  ctx.fillStyle = shade(cls.color, 1.22);
  ctx.beginPath();
  ctx.moveTo(cx - s * 0.3, bodyBase);
  ctx.quadraticCurveTo(cx - s * 0.26, bodyBase - bodyH * 0.85, cx - s * 0.19, bodyBase - bodyH);
  ctx.lineTo(cx - s * 0.05, bodyBase - bodyH);
  ctx.lineTo(cx - s * 0.12, bodyBase);
  ctx.closePath();
  ctx.fill();

  // 差し色（胸当て）
  ctx.fillStyle = cls.accent;
  ctx.beginPath();
  ctx.moveTo(cx - s * 0.085, bodyBase - bodyH);
  ctx.lineTo(cx + s * 0.085, bodyBase - bodyH);
  ctx.lineTo(cx + s * 0.05, bodyBase - bodyH * 0.28);
  ctx.lineTo(cx - s * 0.05, bodyBase - bodyH * 0.28);
  ctx.closePath();
  ctx.fill();

  // 武器を持つ腕
  ctx.strokeStyle = outline;
  ctx.lineWidth = lw * 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + facing * s * 0.16, bodyBase - bodyH * 0.78);
  ctx.lineTo(cx + facing * s * 0.28, bodyBase - bodyH * 0.5);
  ctx.stroke();
  ctx.strokeStyle = SKIN;
  ctx.lineWidth = lw * 1.4;
  ctx.beginPath();
  ctx.moveTo(cx + facing * s * 0.16, bodyBase - bodyH * 0.78);
  ctx.lineTo(cx + facing * s * 0.28, bodyBase - bodyH * 0.5);
  ctx.stroke();
  ctx.strokeStyle = outline;
  ctx.lineWidth = lw;

  // 頭
  ctx.fillStyle = SKIN;
  ctx.beginPath();
  ctx.arc(cx, headY, headR, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // 髪（頭の上半分を覆い、後ろに少し垂らす）
  const hair = HAIR[u.classId] ?? '#4a3a30';
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.arc(cx, headY - headR * 0.06, headR * 1.0, Math.PI * 1.0, Math.PI * 2.0);
  ctx.quadraticCurveTo(cx + headR * 0.5, headY - headR * 0.12, cx, headY - headR * 0.2);
  ctx.quadraticCurveTo(cx - headR * 0.5, headY - headR * 0.12, cx - headR, headY - headR * 0.06);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // 後ろ髪
  ctx.beginPath();
  ctx.ellipse(cx - facing * headR * 0.86, headY + headR * 0.18, headR * 0.26, headR * 0.44, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = shade(hair, 1.35);
  ctx.beginPath();
  ctx.ellipse(cx + facing * headR * 0.1, headY - headR * 0.52, headR * 0.42, headR * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();

  // 目（2 ドット）
  ctx.fillStyle = '#2a2430';
  for (const d of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(cx + facing * headR * 0.12 + d * headR * 0.3, headY + headR * 0.22, headR * 0.1, headR * 0.15, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  if (u.isBoss) {
    ctx.fillStyle = '#ffd45c';
    ctx.strokeStyle = '#8a6410';
    ctx.lineWidth = Math.max(1, lw * 0.8);
    ctx.beginPath();
    ctx.moveTo(cx - headR * 0.85, headY - headR * 0.72);
    ctx.lineTo(cx - headR * 0.42, headY - headR * 1.4);
    ctx.lineTo(cx, headY - headR * 0.8);
    ctx.lineTo(cx + headR * 0.42, headY - headR * 1.4);
    ctx.lineTo(cx + headR * 0.85, headY - headR * 0.72);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = outline;
    ctx.lineWidth = lw;
  }

  if (opts.showWeapon !== false) {
    const w = equippedWeapon(u) ?? battleWeapon(u);
    if (w) drawWeaponGlyph(ctx, w.type, cx + facing * s * 0.28, bodyBase - bodyH * 0.5, s * 0.72, facing);
  }

  ctx.restore();
}

const clampByte = (v: number) => Math.max(0, Math.min(255, Math.round(v)));

/** 色を明るく／暗くする（髪の 3 階調用） */
export function shade(hex: string, f: number): string {
  const n = parseInt(hex.slice(1), 16);
  const r = clampByte(((n >> 16) & 255) * f);
  const g = clampByte(((n >> 8) & 255) * f);
  const b = clampByte((n & 255) * f);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

/**

/** 立ち絵を持つユニットを描く。まだ読み込めていなければ false を返す */
/**
 * その id に一枚絵があるか。**「口をきく者は全員 顔を持つ」の検算に使う。**
 * 無ければ `drawFacePortrait` がクラス色から顔を組み立てるので、遊んでいて
 * 気づけない —— 気づけないものは点検のほうから言わせる。
 */
export const hasPortrait = (id: string) => id in PORTRAIT_UNITS;

function drawPortraitImage(
  ctx: CanvasRenderingContext2D,
  u: Unit,
  cx: number,
  baseY: number,
  h: number,
  facing: number,
  dim: boolean,
): boolean {
  const def = PORTRAIT_UNITS[u.id];
  if (!def) return false;
  const img = sheetImage(def.url);
  if (!img) return false;

  // 枠ではなく絵の高さを h に合わせる。コードで描く立ち絵と背丈を揃えるため。
  const scale = h / def.height;

  ctx.save();
  if (dim) ctx.filter = 'brightness(0.42) saturate(0.65)';
  ctx.imageSmoothingEnabled = false;
  ctx.translate(cx, baseY - def.bottom * scale);
  if (facing < 0) ctx.scale(-1, 1);
  ctx.drawImage(img, -def.cx * scale, 0, img.naturalWidth * scale, img.naturalHeight * scale);
  ctx.restore();
  return true;
}

/**
 * 会話パートの立ち絵。cx は顔の中心 X、baseY は胸の切れる位置、h はバスト全体
 * の高さ。
 *
 * **顔が無ければ、何も描かない。**
 *
 * ここには以前、クラスの色から顔を組み立てるコードがあった。目も鼻も口も頬も
 * 描くのに髪型は一種類しかなく、誰を出しても同じ人形が別の色で出てくる ——
 * 気味が悪いだけで、誰が喋っているのかも分からない。**中途半端に人の顔をした
 * ものは、顔が無いことより悪い。**
 *
 * 話し手は吹き出しの名札としっぽが指す（`story/dialogue.ts`）。絵が要るなら
 * `PORTRAIT_UNITS` に本物を載せる。それまでは空白でよい。
 */
export function drawFacePortrait(
  ctx: CanvasRenderingContext2D,
  u: Unit,
  cx: number,
  baseY: number,
  h: number,
  facing: number,
  dim = false,
) {
  drawPortraitImage(ctx, u, cx, baseY, h, facing, dim);
}

export function drawHpBar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  hp: number,
  max: number,
  color = '#57d16a',
) {
  ctx.fillStyle = 'rgba(0,0,0,0.7)';
  ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
  ctx.fillStyle = '#2b2f3d';
  ctx.fillRect(x, y, w, h);
  const ratio = Math.max(0, Math.min(1, hp / max));
  ctx.fillStyle = ratio > 0.5 ? color : ratio > 0.25 ? '#e0c34a' : '#e05a5a';
  ctx.fillRect(x, y, w * ratio, h);
}
