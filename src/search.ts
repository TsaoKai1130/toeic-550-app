import { GRAMMAR, type GrammarLesson } from './data/grammar';
import { PART2, type Part2Question } from './data/part2';
import type { Part5Question } from './data/part5';
import { PART5_ALL as PART5 } from './data/reading';
import { PHRASES, type Phrase } from './data/phrases';
import { QA_BANK, type QA } from './data/qa';
import { VOCAB, type VocabWord } from './data/vocab';

/** 文法課的搜尋關鍵字（使用者常打的說法） */
const LESSON_KEYWORDS: Record<string, string[]> = {
  g1: ['主詞', '動詞', '受詞', '句型', '句子', 'svo', 'sentence', 'subject', 'verb'],
  g2: ['詞性', '形容詞', '副詞', '名詞', '字尾', '-ly', 'ly', 'adjective', 'adverb', 'noun', '-tion', '-ment'],
  g3: ['時態', '過去式', '未來式', '進行式', '完成式', '現在式', 'will', 'since', 'tense', 'have', 'ing'],
  g4: ['被動', '被動語態', 'passive', 'p.p.', '過去分詞'],
  g5: ['介系詞', 'in', 'on', 'at', 'by', 'until', 'from', 'preposition', '時間', '地點'],
  g6: ['連接詞', 'because', 'because of', 'although', 'despite', 'during', 'while', 'conjunction'],
  g7: ['代名詞', '所有格', '受格', '主格', 'her', 'his', 'their', 'hers', 'pronoun', 'myself'],
  g8: ['比較級', '最高級', 'than', 'more', 'most', 'comparative', 'superlative', '比較'],
  g9: ['現在完成式', '完成式', 'have', 'has', 'already', 'since', 'for', 'yet', '已經', '一直', 'present perfect'],
  g10: ['不定詞', '動名詞', 'to', 'ing', 'enjoy', 'want', 'plan', 'decide', 'finish', 'avoid', 'gerund', 'infinitive'],
  g11: ['關係代名詞', '關係詞', 'who', 'which', 'that', '補充', '修飾', 'relative'],
  g12: ['禮貌', '客氣', '助動詞', 'could', 'would', 'should', 'would you like', 'could you', '請求', '建議', 'polite'],
  g13: ['條件句', '如果', 'if', 'will', '就會', 'conditional', '假設'],
  g14: ['exciting', 'excited', 'boring', 'bored', 'interesting', 'interested', 'surprising', 'surprised', '分詞形容詞', '無聊', '興奮', '令人'],
  g15: ['假設語氣', '與事實相反', 'if i were', 'were', 'would have', 'had', '如果當初', '早知道', 'third conditional', 'subjunctive'],
  g16: ['分詞構句', '分詞', '省略', '變短', '簡化', 'which was', 'who was', 'attached', 'sent', 'reduced', 'participle'],
  g17: ['not only', 'but also', 'either', 'or', 'neither', 'nor', 'both', 'and', '成對', '對等連接詞', 'correlative'],
  g18: ['as soon as', 'as long as', 'once', 'until', 'unless', '一就', '只要', '一旦', '時間連接詞'],
  g19: ['much', 'many', 'a few', 'a little', 'few', 'little', 'a lot of', '可數', '不可數', '數量詞', 'countable'],
  g20: ['should you', 'should', '倒裝', '倒裝句', '商業書信', '商務信件', '書信', 'if you', 'inversion', 'formal'],
};

const FILLERS = ['為什麼要', '為什麼', '怎麼用', '怎麼分', '怎麼', '是什麼', '什麼', '如何', '意思', '差在哪', '差別', '的用法', '用法', '要用', '請問'];

export interface SearchResults {
  qa: QA[];
  words: VocabWord[];
  phrases: Phrase[];
  lessons: GrammarLesson[];
  part5: Part5Question[];
  part2: Part2Question[];
  total: number;
}

const isAscii = (t: string) => /^[\x00-\x7F]+$/.test(t);
const esc = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function tokenize(query: string): string[] {
  let q = query.toLowerCase().trim();
  for (const f of FILLERS) q = q.split(f).join(' ');
  const tokens = q
    .split(/[\s/、,，？?。!！:：;；()（）]+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 0 && t !== '和' && t !== '跟' && t !== '用' && t !== '的');
  return Array.from(new Set(tokens));
}

/** 英文用「整個字」比對，避免 in 命中 interview；-ly 這類字尾則比對字尾 */
function matcher(token: string): (text: string) => boolean {
  if (token.startsWith('-') && token.length > 1) {
    const re = new RegExp(`[a-z]+${esc(token.slice(1))}\\b`, 'i');
    const literal = token.toLowerCase();
    return (text) => text.toLowerCase().includes(literal) || re.test(text);
  }
  if (isAscii(token)) {
    const re = new RegExp(`(^|[^a-z])${esc(token)}([^a-z]|$)`, 'i');
    return (text) => re.test(text);
  }
  return (text) => text.includes(token);
}

function scoreItem(
  tokens: string[],
  fullQuery: string,
  primary: string[],
  secondary: string[],
  keywords: string[] = [],
): number {
  let score = 0;
  const q = fullQuery.toLowerCase().trim();
  for (const token of tokens) {
    const m = matcher(token);
    const weak = isAscii(token) && token.replace('-', '').length <= 2; // in / on / at 只比對主要欄位與關鍵字
    let s = 0;
    for (const p of primary) {
      if (p.toLowerCase() === token) s = Math.max(s, 12);
      else if (m(p)) s = Math.max(s, 6);
    }
    if (keywords.some((k) => k.toLowerCase() === token)) s = Math.max(s, 9);
    else if (!weak && keywords.some((k) => m(k))) s = Math.max(s, 5);
    if (!weak && s === 0 && secondary.some((t) => m(t))) s = 2;
    score += s;
  }
  // 整句包含關鍵字（例如「because of 怎麼用」）
  // 英文關鍵字要整個字出現（避免 apply 因為結尾是 ly 就命中「-ly 副詞」）
  for (const k of keywords) {
    if (k.length < 2) continue;
    const kl = k.toLowerCase();
    const hit = isAscii(kl) ? new RegExp(`(^|[^a-z])${esc(kl)}([^a-z]|$)`, 'i').test(q) : q.includes(kl);
    if (hit) score += 3;
  }
  return score;
}

function top<T>(items: T[], score: (t: T) => number, limit: number): T[] {
  return items
    .map((t) => ({ t, s: score(t) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((x) => x.t);
}

export function quickSearch(query: string): SearchResults {
  const tokens = tokenize(query);
  if (tokens.length === 0) return { qa: [], words: [], phrases: [], lessons: [], part5: [], part2: [], total: 0 };

  const qa = top(QA_BANK, (x) => scoreItem(tokens, query, [x.q], [x.answerZh, x.answerEn], x.keywords), 4);
  const words = top(
    VOCAB,
    (w) => scoreItem(tokens, query, [w.word, w.zh], [w.memoryHook, w.tip, ...w.phrases.map((p) => `${p.en} ${p.zh}`)]),
    6,
  );
  const phrases = top(PHRASES, (p) => scoreItem(tokens, query, [p.phrase, p.zh], [p.memoryTip]), 5);
  const lessons = top(
    GRAMMAR,
    (g) =>
      scoreItem(tokens, query, [g.titleZh, g.titleEn], [g.hook, g.plain, g.summaryEn, g.textbookName, ...g.tips], LESSON_KEYWORDS[g.id]),
    4,
  );
  const part5 = top(
    PART5,
    (q) =>
      scoreItem(
        tokens,
        query,
        [q.options[q.answer], q.grammarRule],
        [q.stem, q.explanation, q.explanationEn],
      ),
    3,
  );
  const part2 = top(PART2, (q) => scoreItem(tokens, query, [q.type, q.question], [q.explanation]), 2);
  return {
    qa,
    words,
    phrases,
    lessons,
    part5,
    part2,
    total: qa.length + words.length + phrases.length + lessons.length + part5.length + part2.length,
  };
}

export const POPULAR_QUERIES = [
  'in / on / at',
  '形容詞',
  '被動',
  'confirm',
  'schedule',
  '為什麼用 -ly',
  'because of',
  '完成式',
  'by / until',
  'look forward to',
  '比較級',
  '背單字',
];
