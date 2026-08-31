import type { Script } from './dialogue';

/**
 * **死に際の一言。** 章ごとの台本は `story/chapters/` にあり、章の定義に
 * ぶら下がっている。支援会話は `story/supports.ts`。ここはどの章でも同じ、
 * 倒れたときの一行だけ。
 *
 * id はラテン綴りの設計名、劇中の表記は `roster.ts` の `name`。設計は
 * `specs/story/roster.md`。
 */

/** 死亡時の一言（FE 恒例） */
const DEATH_QUOTES: Record<string, string> = {
  p_robert: '……石は、無かったな。最後まで……',
  p_edward: '兄上……早いほうが、よかっただろう……',
  // 第5章で台本どおりに死ぬ男の、盤の上での一言。どちらでも同じことを言う
  p_nigel: '……列を、詰めてください。私のぶんだけ……',
  p_campbell: '馬から……降りるのは、これが初めてだ……',
  p_fraser: '……先に行け。ここは、塞いでおく……',
  p_wishart: '順番を……間違えた。わしが、先か……',
  p_james: '城は焼いた。……人は、焼かなかった……',
  p_kirkpatrick: '……確かめて、まいります……',
  p_seton_c: 'クリスティーナに……先に行くと、伝えて……',
  e_hazelrig: '……この町には、何も来なかった。父のときも……',
  e_comyn_r: '甥の……仇は。……教会の、中で……',
  e_constable: '書類を……読みに来ただけだ。それだけ、だった……',
};

/**
 * 死に際の台詞。**持っている者だけが喋る。**
 *
 * FE で口をきくのは顔グラを持つ者だけで、雑魚は無言で消える。「兵士は倒れた」
 * のような報告は出ない。台詞が無ければ undefined を返し、呼び出し側は会話を
 * 挟まずに次へ進む。
 */
export function deathScript(unitId: string, name: string): Script | undefined {
  const quote = DEATH_QUOTES[unitId];
  if (!quote) return undefined;
  return { id: `death_${unitId}`, lines: [{ speaker: name, who: unitId, side: 'left', text: quote }] };
}
