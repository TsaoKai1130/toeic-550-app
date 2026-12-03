// 執行期的自動更新：啟動時套用已下載的題庫包，再上網檢查新題庫與新版 APK
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import { useSyncExternalStore } from 'react';
import { Linking, Platform } from 'react-native';

import { GRAMMAR_DRILLS, DRILL_MAP, type GrammarDrill } from './data/grammarDrills';
import { DIALOGUES, DIALOGUE_Q_MAP, type Dialogue } from './data/listeningDialogues';
import { PART1, type Part1Question } from './data/listeningPart1';
import { PART2, type Part2Question } from './data/part2';
import type { Part5Question } from './data/part5';
import { PART6, P6_Q_MAP, type Part6Passage } from './data/part6';
import { PART7, type Part7Passage } from './data/part7';
import { PART5_ALL } from './data/reading';
import { VOCAB } from './data/vocab';
import { P1_MAP, P2_MAP, P5_MAP, P7_Q_MAP } from './store';
import {
  compareSemver,
  fetchJson,
  isContentPack,
  isNewer,
  mergeContentPack,
  META_STORAGE_KEY,
  PACK_STORAGE_KEY,
  packUrl,
  parseRelease,
  RELEASE_API_URL,
  totalAdded,
  type BankKey,
  type ContentPack,
  type ReleaseInfo,
} from './utils/updater';

export const APP_VERSION: string = Constants.expoConfig?.version ?? '1.2.0';

export interface SyncState {
  /** 已套用的題庫包版本 */
  packVersion: string | null;
  /** 題庫包總共加了幾題 */
  packAdded: number;
  lastChecked: number | null;
  checking: boolean;
  /** 最近一次檢查的結果 */
  result: 'none' | 'latest' | 'newPack' | 'newApp' | 'offline';
  release: ReleaseInfo | null;
  /** 題庫變動時 +1，讓畫面重新整理清單 */
  rev: number;
}

let state: SyncState = {
  packVersion: null,
  packAdded: 0,
  lastChecked: null,
  checking: false,
  result: 'none',
  release: null,
  rev: 0,
};
const listeners = new Set<() => void>();
function set(patch: Partial<SyncState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
export function useContentSync(): SyncState {
  return useSyncExternalStore(subscribe, () => state, () => state);
}
/** 題庫有新增時會變，放進 useMemo 的相依清單 */
export function useContentRev(): number {
  return useSyncExternalStore(subscribe, () => state.rev, () => state.rev);
}

const BANKS: Record<BankKey, { id: string }[]> = {
  part1: PART1,
  part2: PART2,
  part5: PART5_ALL,
  part6: PART6,
  part7: PART7,
  dialogues: DIALOGUES,
  grammarDrills: GRAMMAR_DRILLS,
  vocab: VOCAB,
};

function refreshMaps() {
  PART1.forEach((q: Part1Question) => P1_MAP.set(q.id, q));
  PART2.forEach((q: Part2Question) => P2_MAP.set(q.id, q));
  PART5_ALL.forEach((q: Part5Question) => P5_MAP.set(q.id, q));
  PART6.forEach((p: Part6Passage) => p.blanks.forEach((b) => P6_Q_MAP.set(b.id, { passage: p, blank: b })));
  PART7.forEach((p: Part7Passage) => p.questions.forEach((q) => P7_Q_MAP.set(q.id, { passage: p, question: q })));
  DIALOGUES.forEach((d: Dialogue) => d.questions.forEach((q) => DIALOGUE_Q_MAP.set(q.id, { dialogue: d, question: q })));
  GRAMMAR_DRILLS.forEach((d: GrammarDrill) => DRILL_MAP.set(d.id, d));
}

function applyPack(pack: ContentPack): number {
  const added = totalAdded(mergeContentPack(pack, BANKS));
  if (added > 0) refreshMaps();
  set({ packVersion: pack.packVersion, packAdded: state.packAdded + added, rev: state.rev + (added > 0 ? 1 : 0) });
  return added;
}

let started = false;
/** App 啟動時呼叫一次：先套用手機裡存的題庫包，再上網檢查 */
export async function initContentSync(): Promise<void> {
  if (started) return;
  started = true;
  try {
    const [rawPack, rawMeta] = await Promise.all([AsyncStorage.getItem(PACK_STORAGE_KEY), AsyncStorage.getItem(META_STORAGE_KEY)]);
    if (rawMeta) {
      const meta = JSON.parse(rawMeta) as { lastChecked?: number };
      if (typeof meta.lastChecked === 'number') set({ lastChecked: meta.lastChecked });
    }
    if (rawPack) {
      const pack = JSON.parse(rawPack) as unknown;
      if (isContentPack(pack)) applyPack(pack);
    }
  } catch {
    // 存的資料壞掉就略過
  }
  await checkForUpdates();
}

/** 同時檢查題庫包與 APK；按「檢查更新」也是呼叫這個 */
export async function checkForUpdates(): Promise<SyncState['result']> {
  if (state.checking) return state.result;
  set({ checking: true });
  const f = globalThis.fetch as unknown as Parameters<typeof fetchJson>[0];
  const [packJson, releaseJson] = await Promise.all([
    fetchJson(f, packUrl(), 5000),
    fetchJson(f, RELEASE_API_URL, 5000, { Accept: 'application/vnd.github+json' }),
  ]);
  let newPack = false;
  if (isContentPack(packJson) && (state.packVersion === null || isNewer(packJson.packVersion, state.packVersion))) {
    applyPack(packJson);
    newPack = true;
    AsyncStorage.setItem(PACK_STORAGE_KEY, JSON.stringify(packJson)).catch(() => undefined);
  }
  const release = parseRelease(releaseJson);
  const now = Date.now();
  const online = packJson !== null || releaseJson !== null;
  const newApp = !!release && compareSemver(release.version, APP_VERSION) > 0;
  const result: SyncState['result'] = newApp ? 'newApp' : newPack ? 'newPack' : online ? 'latest' : 'offline';
  set({ checking: false, lastChecked: online ? now : state.lastChecked, release: release ?? state.release, result });
  if (online) AsyncStorage.setItem(META_STORAGE_KEY, JSON.stringify({ lastChecked: now })).catch(() => undefined);
  return result;
}

export function hasNewApp(s: SyncState): boolean {
  return !!s.release && compareSemver(s.release.version, APP_VERSION) > 0;
}

/** 下載新版：Android 開 APK 連結；網頁版重新整理 */
export function openUpdate(s: SyncState): void {
  if (Platform.OS === 'web') {
    const g = globalThis as unknown as { location?: { reload: () => void } };
    g.location?.reload();
    return;
  }
  if (s.release) Linking.openURL(s.release.url).catch(() => undefined);
}
