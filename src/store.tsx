import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';

import type { Level } from './data/levels';
import { PART2 } from './data/part2';
import { DIALOGUE_Q_MAP } from './data/listeningDialogues';
import { P6_Q_MAP } from './data/part6';
import { PART1 } from './data/listeningPart1';
import { PART5_ALL } from './data/reading';
import { PART7 } from './data/part7';
import { VOCAB } from './data/vocab';

export const TOTAL_DAYS = 60;
const STORAGE_KEY = 'toeic550:v1';

export type PartKey = 'p2' | 'p5' | 'p7';
/** 錯題本的分類：Part 2／5／7、單字（vw）、文法刷題（gd）、Part 6 短文（p6）、Part 3/4 短對話（p3） */
export type MistakePart = PartKey | 'vw' | 'gd' | 'p6' | 'p3' | 'p1';

/** 文法刷題營：每課的最佳成績 */
export interface DrillStat {
  /** 最佳一次「第一次就答對」的題數 */
  best: number;
  /** 題數（目前每課 10 題） */
  total: number;
  /** 刷完幾輪 */
  runs: number;
  /** 最近一次刷完的日期 */
  last: string;
}

/** 貼文抽字存下來的「我的單字本」 */
export interface Notebook {
  id: string;
  title: string;
  /** 建立日期 YYYY-MM-DD */
  date: string;
  /** 對到的題庫單字／片語 id */
  itemIds: string[];
  /** 文章延伸字 */
  extra: string[];
  /** 原文（最多 6000 字元） */
  text: string;
}
export type VocabStatus = 'known' | 'review';

/** 遺忘曲線：level 1→1 天、2→3 天、3→7 天、4→14 天後再複習 */
export const SRS_INTERVALS = [0, 1, 3, 7, 14];
export interface SrsItem {
  level: number;
  /** 下次複習日期 YYYY-MM-DD */
  nextReviewAt: string;
}
export interface Reminder {
  enabled: boolean;
  hour: number;
  minute: number;
}

export interface Mistake {
  /** 例如 p2:p2-03 */
  key: string;
  part: MistakePart;
  qid: string;
  wrongCount: number;
  addedAt: number;
  /** 對應的文法課（g1–g20），用來算弱點 */
  grammarLessonId?: string;
}

export interface AppState {
  /** 目前是第幾天（1–60） */
  day: number;
  /** 已完成打卡的天數 */
  completedDays: number;
  streak: number;
  /** 最後一次打卡的日期（YYYY-MM-DD） */
  lastCheckIn: string | null;
  /** 今日勾選狀態屬於哪一天 */
  blocksDate: string | null;
  blocks: [boolean, boolean, boolean];
  /** 單字與片語的熟記狀態（key 為單字 id 或片語 id） */
  vocab: Record<string, VocabStatus>;
  /** 單字與片語的遺忘曲線複習排程 */
  srs: Record<string, SrsItem>;
  /** 已讀懂的文法課 */
  grammarRead: Record<string, boolean>;
  reminder: Reminder;
  /** 目標等級（預設 550） */
  level: Level;
  /** 口說跟讀打卡：id → 最後一次唸完的日期 */
  spoken: Record<string, string>;
  /** 寫作完成紀錄 */
  writingDone: Record<string, boolean>;
  /** 換字練語感：句型 id → 最後練習的日期 */
  patternDone: Record<string, string>;
  totalAnswered: number;
  totalCorrect: number;
  mistakes: Mistake[];
  /** 各練習模式目前做到第幾題（p2/p5/p7/sp/wr） */
  progress: Record<string, number>;
  /** 我的單字本（貼文抽字） */
  notebooks: Notebook[];
  /** 文法刷題營：課程 id → 成績 */
  drill: Record<string, DrillStat>;
  /** 答對過的題目（例如 p5:p5x-001），給「只刷未答對」用 */
  solved: Record<string, true>;
}

export const initialState: AppState = {
  day: 1,
  completedDays: 0,
  streak: 0,
  lastCheckIn: null,
  blocksDate: null,
  blocks: [false, false, false],
  vocab: {},
  srs: {},
  grammarRead: {},
  reminder: { enabled: false, hour: 20, minute: 0 },
  level: 550,
  spoken: {},
  writingDone: {},
  patternDone: {},
  totalAnswered: 0,
  totalCorrect: 0,
  mistakes: [],
  progress: { p2: 0, p5: 0, p7: 0, sp: 0, wr: 0 },
  notebooks: [],
  drill: {},
  solved: {},
};

// ---------- 日期工具 ----------
export function dateStr(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDays(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return dateStr(d);
}

/** 今天（含以前）到期要複習的 id */
export function dueIds(s: AppState): Set<string> {
  const today = dateStr();
  return new Set(Object.entries(s.srs).filter(([, v]) => v.nextReviewAt <= today).map(([k]) => k));
}

export function yesterdayStr(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return dateStr(d);
}

/** 顯示用連續天數：如果昨天和今天都沒打卡，連續天數歸零。 */
export function displayStreak(s: AppState): number {
  if (!s.lastCheckIn) return 0;
  if (s.lastCheckIn === dateStr() || s.lastCheckIn === yesterdayStr()) return s.streak;
  return 0;
}

/** 今天的勾選狀態（如果勾選紀錄是舊的日期，就視為全部未完成）。 */
export function todayBlocks(s: AppState): [boolean, boolean, boolean] {
  return s.blocksDate === dateStr() ? s.blocks : [false, false, false];
}

export function checkedInToday(s: AppState): boolean {
  return s.lastCheckIn === dateStr();
}

// ---------- Reducer ----------
type Action =
  | { type: 'load'; state: AppState }
  | { type: 'toggleBlock'; index: 0 | 1 | 2 }
  | { type: 'checkIn' }
  | { type: 'setVocab'; id: string; status: VocabStatus | null }
  | { type: 'toggleGrammar'; id: string }
  | { type: 'markGrammar'; id: string }
  | { type: 'setReminder'; reminder: Reminder }
  | { type: 'setLevel'; level: Level }
  | { type: 'markSpoken'; id: string }
  | { type: 'markPattern'; id: string }
  | { type: 'markWriting'; id: string }
  | { type: 'saveNotebook'; notebook: Notebook }
  | { type: 'deleteNotebook'; id: string }
  | { type: 'answer'; part: MistakePart; qid: string; correct: boolean; fromRetest?: boolean; lessonId?: string }
  | { type: 'addMistakes'; items: { part: MistakePart; qid: string; lessonId?: string }[] }
  | { type: 'drillDone'; lessonId: string; firstTry: number; total: number }
  | { type: 'removeMistake'; key: string }
  | { type: 'setProgress'; part: string; index: number }
  | { type: 'reset' };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'load':
      return action.state;
    case 'toggleBlock': {
      const base = todayBlocks(state);
      const blocks = [...base] as [boolean, boolean, boolean];
      blocks[action.index] = !blocks[action.index];
      return { ...state, blocks, blocksDate: dateStr() };
    }
    case 'checkIn': {
      const today = dateStr();
      if (state.lastCheckIn === today) return state;
      const streak = state.lastCheckIn === yesterdayStr() ? state.streak + 1 : 1;
      return {
        ...state,
        streak,
        lastCheckIn: today,
        completedDays: Math.min(state.completedDays + 1, TOTAL_DAYS),
        day: Math.min(state.day + 1, TOTAL_DAYS),
        blocks: todayBlocks(state),
        blocksDate: today,
      };
    }
    case 'setVocab': {
      const vocab = { ...state.vocab };
      const srs = { ...state.srs };
      if (action.status === 'known') {
        const level = Math.min((srs[action.id]?.level ?? 0) + 1, SRS_INTERVALS.length - 1);
        srs[action.id] = { level, nextReviewAt: addDays(SRS_INTERVALS[level]) };
        vocab[action.id] = 'known';
      } else if (action.status === 'review') {
        srs[action.id] = { level: 0, nextReviewAt: dateStr() };
        vocab[action.id] = 'review';
      } else {
        delete vocab[action.id];
        delete srs[action.id];
      }
      return { ...state, vocab, srs };
    }
    case 'toggleGrammar': {
      const grammarRead = { ...state.grammarRead };
      if (grammarRead[action.id]) delete grammarRead[action.id];
      else grammarRead[action.id] = true;
      return { ...state, grammarRead };
    }
    case 'markGrammar':
      if (state.grammarRead[action.id]) return state;
      return { ...state, grammarRead: { ...state.grammarRead, [action.id]: true } };
    case 'setReminder':
      return { ...state, reminder: action.reminder };
    case 'setLevel':
      return { ...state, level: action.level };
    case 'markPattern':
      if (state.patternDone[action.id] === dateStr()) return state;
      return { ...state, patternDone: { ...state.patternDone, [action.id]: dateStr() } };
    case 'markSpoken':
      return { ...state, spoken: { ...state.spoken, [action.id]: dateStr() } };
    case 'markWriting':
      return { ...state, writingDone: { ...state.writingDone, [action.id]: true } };
    case 'answer': {
      const key = `${action.part}:${action.qid}`;
      let mistakes = state.mistakes;
      if (!action.correct) {
        const found = mistakes.find((m) => m.key === key);
        mistakes = found
          ? mistakes.map((m) => (m.key === key ? { ...m, wrongCount: m.wrongCount + 1 } : m))
          : [
              ...mistakes,
              { key, part: action.part, qid: action.qid, wrongCount: 1, addedAt: Date.now(), ...(action.lessonId ? { grammarLessonId: action.lessonId } : {}) },
            ];
      } else if (action.fromRetest) {
        mistakes = mistakes.filter((m) => m.key !== key);
      }
      return {
        ...state,
        mistakes,
        solved: action.correct && !state.solved[key] ? { ...state.solved, [key]: true } : state.solved,
        totalAnswered: state.totalAnswered + 1,
        totalCorrect: state.totalCorrect + (action.correct ? 1 : 0),
      };
    }
    case 'addMistakes': {
      let mistakes = state.mistakes;
      for (const it of action.items) {
        const key = `${it.part}:${it.qid}`;
        const found = mistakes.find((m) => m.key === key);
        mistakes = found
          ? mistakes.map((m) => (m.key === key ? { ...m, wrongCount: m.wrongCount + 1 } : m))
          : [...mistakes, { key, part: it.part, qid: it.qid, wrongCount: 1, addedAt: Date.now(), ...(it.lessonId ? { grammarLessonId: it.lessonId } : {}) }];
      }
      return { ...state, mistakes };
    }
    case 'drillDone': {
      const prev = state.drill[action.lessonId];
      const stat: DrillStat = {
        best: Math.max(prev?.best ?? 0, action.firstTry),
        total: action.total,
        runs: (prev?.runs ?? 0) + 1,
        last: dateStr(),
      };
      return { ...state, drill: { ...state.drill, [action.lessonId]: stat } };
    }
    case 'saveNotebook':
      return { ...state, notebooks: [action.notebook, ...state.notebooks.filter((n) => n.id !== action.notebook.id)] };
    case 'deleteNotebook':
      return { ...state, notebooks: state.notebooks.filter((n) => n.id !== action.id) };
    case 'removeMistake':
      return { ...state, mistakes: state.mistakes.filter((m) => m.key !== action.key) };
    case 'setProgress':
      return { ...state, progress: { ...state.progress, [action.part]: action.index } };
    case 'reset':
      return initialState;
    default:
      return state;
  }
}

/** 讀取舊資料時補齊欄位，避免之後新增欄位造成錯誤。 */
function sanitize(raw: unknown): AppState {
  if (!raw || typeof raw !== 'object') return initialState;
  const r = raw as Partial<AppState>;
  const blocks = Array.isArray(r.blocks) && r.blocks.length === 3 ? r.blocks.map(Boolean) : [false, false, false];
  return {
    ...initialState,
    ...r,
    blocks: blocks as [boolean, boolean, boolean],
    vocab: r.vocab && typeof r.vocab === 'object' ? r.vocab : {},
    srs: r.srs && typeof r.srs === 'object' ? r.srs : {},
    grammarRead: r.grammarRead && typeof r.grammarRead === 'object' ? r.grammarRead : {},
    reminder: { ...initialState.reminder, ...(r.reminder ?? {}) },
    level: r.level === 750 || r.level === 900 ? r.level : 550,
    spoken: r.spoken && typeof r.spoken === 'object' ? r.spoken : {},
    writingDone: r.writingDone && typeof r.writingDone === 'object' ? r.writingDone : {},
    patternDone: r.patternDone && typeof r.patternDone === 'object' ? r.patternDone : {},
    mistakes: Array.isArray(r.mistakes) ? r.mistakes : [],
    progress: { ...initialState.progress, ...(r.progress ?? {}) },
    notebooks: Array.isArray(r.notebooks) ? r.notebooks.filter((n) => n && typeof n.id === 'string' && Array.isArray(n.itemIds)) : [],
    drill: r.drill && typeof r.drill === 'object' ? r.drill : {},
    solved: r.solved && typeof r.solved === 'object' ? r.solved : {},
  };
}

// ---------- Context ----------
interface StoreValue {
  state: AppState;
  ready: boolean;
  toggleBlock: (index: 0 | 1 | 2) => void;
  checkIn: () => void;
  setVocab: (id: string, status: VocabStatus | null) => void;
  toggleGrammar: (id: string) => void;
  /** 學完 5 步驟：標成「已學會」 */
  markGrammar: (id: string) => void;
  setReminder: (r: Reminder) => void;
  setLevel: (l: Level) => void;
  markSpoken: (id: string) => void;
  markPattern: (id: string) => void;
  markWriting: (id: string) => void;
  recordAnswer: (part: MistakePart, qid: string, correct: boolean, fromRetest?: boolean, lessonId?: string) => void;
  /** 模考交卷後「一鍵收錄所有錯題」 */
  addMistakes: (items: { part: MistakePart; qid: string; lessonId?: string }[]) => void;
  /** 刷完一課：記下成績 */
  finishDrill: (lessonId: string, firstTry: number, total: number) => void;
  /** 單字快測／PK 答錯：收進錯題本，並排進今天的遺忘曲線複習 */
  missWord: (id: string) => void;
  saveNotebook: (n: Notebook) => void;
  deleteNotebook: (id: string) => void;
  removeMistake: (key: string) => void;
  setProgress: (part: string, index: number) => void;
  resetAll: () => void;
  masteredCount: number;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [ready, setReady] = React.useState(false);

  useEffect(() => {
    let alive = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((json) => {
        if (!alive) return;
        if (json) {
          try {
            dispatch({ type: 'load', state: sanitize(JSON.parse(json)) });
          } catch {
            // 資料壞掉就用預設值重新開始
          }
        }
      })
      .catch(() => undefined)
      .finally(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => undefined);
  }, [state, ready]);

  const toggleBlock = useCallback((index: 0 | 1 | 2) => dispatch({ type: 'toggleBlock', index }), []);
  const checkIn = useCallback(() => dispatch({ type: 'checkIn' }), []);
  const setVocab = useCallback(
    (id: string, status: VocabStatus | null) => dispatch({ type: 'setVocab', id, status }),
    [],
  );
  const toggleGrammar = useCallback((id: string) => dispatch({ type: 'toggleGrammar', id }), []);
  const markGrammar = useCallback((id: string) => dispatch({ type: 'markGrammar', id }), []);
  const setReminder = useCallback((reminder: Reminder) => dispatch({ type: 'setReminder', reminder }), []);
  const setLevel = useCallback((level: Level) => dispatch({ type: 'setLevel', level }), []);
  const markSpoken = useCallback((id: string) => dispatch({ type: 'markSpoken', id }), []);
  const markPattern = useCallback((id: string) => dispatch({ type: 'markPattern', id }), []);
  const markWriting = useCallback((id: string) => dispatch({ type: 'markWriting', id }), []);
  const recordAnswer = useCallback(
    (part: MistakePart, qid: string, correct: boolean, fromRetest?: boolean, lessonId?: string) =>
      dispatch({ type: 'answer', part, qid, correct, fromRetest, lessonId }),
    [],
  );
  const addMistakes = useCallback(
    (items: { part: MistakePart; qid: string; lessonId?: string }[]) => dispatch({ type: 'addMistakes', items }),
    [],
  );
  const finishDrill = useCallback(
    (lessonId: string, firstTry: number, total: number) => dispatch({ type: 'drillDone', lessonId, firstTry, total }),
    [],
  );
  const missWord = useCallback((id: string) => {
    dispatch({ type: 'answer', part: 'vw', qid: id, correct: false });
    dispatch({ type: 'setVocab', id, status: 'review' });
  }, []);
  const saveNotebook = useCallback((notebook: Notebook) => dispatch({ type: 'saveNotebook', notebook }), []);
  const deleteNotebook = useCallback((id: string) => dispatch({ type: 'deleteNotebook', id }), []);
  const removeMistake = useCallback((key: string) => dispatch({ type: 'removeMistake', key }), []);
  const setProgress = useCallback(
    (part: string, index: number) => dispatch({ type: 'setProgress', part, index }),
    [],
  );
  const resetAll = useCallback(() => dispatch({ type: 'reset' }), []);

  const masteredCount = useMemo(
    () => VOCAB.filter((w) => w.level <= state.level && state.vocab[w.id] === 'known').length,
    [state.vocab, state.level],
  );

  const value = useMemo<StoreValue>(
    () => ({
      state,
      ready,
      toggleBlock,
      checkIn,
      setVocab,
      toggleGrammar,
      markGrammar,
      setReminder,
      setLevel,
      markSpoken,
      markPattern,
      markWriting,
      recordAnswer,
      addMistakes,
      finishDrill,
      missWord,
      saveNotebook,
      deleteNotebook,
      removeMistake,
      setProgress,
      resetAll,
      masteredCount,
    }),
    [state, ready, toggleBlock, checkIn, setVocab, toggleGrammar, markGrammar, setReminder, setLevel, markSpoken, markPattern, markWriting, recordAnswer, addMistakes, finishDrill, missWord, saveNotebook, deleteNotebook, removeMistake, setProgress, resetAll, masteredCount],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

// ---------- 題庫查詢 ----------
export const P2_MAP = new Map(PART2.map((q) => [q.id, q]));
export const P1_MAP = new Map(PART1.map((q) => [q.id, q]));
export const P5_MAP = new Map(PART5_ALL.map((q) => [q.id, q]));
export { DIALOGUE_Q_MAP, P6_Q_MAP };
export const P7_Q_MAP = new Map(
  PART7.flatMap((p) => p.questions.map((q) => [q.id, { passage: p, question: q }] as const)),
);
