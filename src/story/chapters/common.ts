import type { Line, Script } from '../dialogue';

/** 台詞。話者名・立ち絵に使う ID・左右・本文 */
export const L = (speaker: string, who: string, side: 'left' | 'right', text: string): Line => ({ speaker, who, side, text });

/** ナレーション。話者を持たない行 */
export const N = (text: string): Line => ({ text });

/**
 * 負けたときの共通台本。章が自前のものを持っていればそちらが優先される。
 *
 * **誰にも喋らせない。** ロバートが倒れれば章に関わらずそこで終わるので、
 * 書き分けるものが無い。そのうえ、生き残っている者は章によって違う ——
 * ここで名前を出すと、その場に居ない人物が喋ることになる。
 */
export const DEFEAT: Script = {
  id: 'defeat',
  lines: [N('ロバート・ブルースはここで倒れた。'), N('このあとの二十三年は、起こらなかったことになる。')],
};
