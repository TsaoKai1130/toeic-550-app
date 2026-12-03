import React, { createContext, useContext } from 'react';

import type { CategoryKey } from './data/vocab';
import type { PartKey } from './store';

export type TabKey = 'home' | 'vocab' | 'grammar' | 'practice' | 'mistakes';
export type PracticeSkill = 'listening' | 'speaking' | 'reading' | 'writing';
export type VocabFilter = 'all' | 'unknown' | 'due';

export interface NavParams {
  vocabCategory?: CategoryKey | 'all';
  vocabFilter?: VocabFilter;
  vocabMode?: 'words' | 'phrases';
  practiceMode?: PartKey;
  practiceSkill?: PracticeSkill;
  grammarLesson?: string;
  /** 直接開刷題：課程 id，或 'weak'（弱點特訓） */
  grammarDrill?: string;
  /** 每次導航都會遞增，讓畫面知道「又被導航了一次」 */
  nonce: number;
}

interface NavValue {
  tab: TabKey;
  params: NavParams;
  navigate: (tab: TabKey, params?: Omit<NavParams, 'nonce'>) => void;
  openSearch: (query?: string) => void;
  /** 專注模式（文法 5 步驟）：隱藏底部分頁列 */
  focus: boolean;
  setFocus: (on: boolean) => void;
}

export const NavContext = createContext<NavValue>({
  tab: 'home',
  params: { nonce: 0 },
  navigate: () => undefined,
  openSearch: () => undefined,
  focus: false,
  setFocus: () => undefined,
});

export function useNav(): NavValue {
  return useContext(NavContext);
}
