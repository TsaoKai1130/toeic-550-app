// 單字快測與 7 秒 PK 共用的純函式（不 import 任何值，可用 Node 單元測試）
import type { Level } from '../data/levels';

export interface QuizItem {
  id: string;
  kind: 'word' | 'phrase';
  en: string;
  zh: string;
  level: Level;
}

export type QuizMode = 'en2zh' | 'zh2en' | 'listen' | 'spell';

export function shuffle<T>(arr: T[], rnd: () => number = Math.random): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** 4 個選項（含正解），干擾選項優先挑同類型（單字配單字、片語配片語），中文或英文不重複 */
export function makeChoices(answer: QuizItem, pool: QuizItem[], by: 'zh' | 'en', rnd: () => number = Math.random): QuizItem[] {
  const seen = new Set([answer[by]]);
  const picks: QuizItem[] = [];
  const same = shuffle(pool.filter((p) => p.kind === answer.kind && p.id !== answer.id), rnd);
  const other = shuffle(pool.filter((p) => p.kind !== answer.kind && p.id !== answer.id), rnd);
  for (const p of [...same, ...other]) {
    if (picks.length >= 3) break;
    if (seen.has(p[by])) continue;
    seen.add(p[by]);
    picks.push(p);
  }
  return shuffle([answer, ...picks], rnd);
}

/** 拼字只考「單一英文字」 */
export function canSpell(it: QuizItem): boolean {
  return /^[a-z]{3,12}$/i.test(it.en);
}

export interface Tile {
  key: string;
  ch: string;
}

/** 字母塊：第一個字母直接給，其餘字母打亂成字母塊 */
export function makeTiles(word: string, rnd: () => number = Math.random): Tile[] {
  const rest = word.toLowerCase().slice(1).split('');
  let tiles = rest.map((ch, i) => ({ key: `${i}-${ch}`, ch }));
  // 盡量不要打亂後剛好跟答案一樣
  for (let t = 0; t < 5; t++) {
    tiles = shuffle(tiles, rnd);
    if (tiles.map((x) => x.ch).join('') !== rest.join('') || rest.length < 2) break;
  }
  return tiles;
}

/** 回合出題：先放這個等級的字，不夠再用較低等級的字補滿 */
export function pickRound(pool: QuizItem[], level: Level, n: number, rnd: () => number = Math.random): QuizItem[] {
  const exact = shuffle(pool.filter((p) => p.level === level), rnd);
  const lower = shuffle(pool.filter((p) => p.level < level), rnd);
  return [...exact, ...lower].slice(0, n);
}

// ---------- 7 秒 PK ----------
export const PK_SECONDS = 7;
export const PK_ROUNDS = 10;

/** 越快答對分數越高：40 + 剩餘時間比例 × 60（最高 +100） */
export function pkPoints(timeLeftMs: number): number {
  const left = Math.max(0, Math.min(PK_SECONDS * 1000, timeLeftMs));
  return 40 + Math.round((left / (PK_SECONDS * 1000)) * 60);
}

export interface AiProfile {
  level: Level;
  name: string;
  minMs: number;
  maxMs: number;
  accuracy: number;
}

export const AI_PROFILES: AiProfile[] = [
  { level: 550, name: '550 陪練員', minMs: 3000, maxMs: 5800, accuracy: 0.65 },
  { level: 750, name: '750 挑戰者', minMs: 2200, maxMs: 4500, accuracy: 0.8 },
  { level: 900, name: '900 魔王', minMs: 1400, maxMs: 3300, accuracy: 0.92 },
];

/** 電腦對手這一題：幾毫秒後作答、答對沒 */
export function aiTurn(p: AiProfile, rnd: () => number = Math.random): { delayMs: number; correct: boolean } {
  return { delayMs: Math.round(p.minMs + rnd() * (p.maxMs - p.minMs)), correct: rnd() < p.accuracy };
}
