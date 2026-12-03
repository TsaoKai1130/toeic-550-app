// App 內共用的單字題庫索引（貼文抽字、快測、PK、錯題本都用這一份）
import { PHRASES } from './data/phrases';
import { VOCAB } from './data/vocab';
import { VOCAB_IMAGES } from './data/vocabImages';
import { buildBank, type BankEntry } from './utils/articleExtractor';
import type { QuizItem } from './utils/vocabQuiz';

export const BANK = buildBank(VOCAB, PHRASES);

export function toQuizItem(e: BankEntry): QuizItem {
  return { id: e.id, kind: e.kind, en: e.en, zh: e.zh, level: e.level };
}

/** 全部單字＋片語（當干擾選項用） */
export const ALL_QUIZ_ITEMS: QuizItem[] = BANK.entries.map(toQuizItem);
/** 只有單字（等級出題、PK 用） */
export const WORD_QUIZ_ITEMS: QuizItem[] = ALL_QUIZ_ITEMS.filter((q) => q.kind === 'word');

export function imageFor(id: string): number | undefined {
  return VOCAB_IMAGES[id];
}
