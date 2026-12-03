// 跨平台語音辨識（免費）：
//  - 網頁：瀏覽器內建 SpeechRecognition / webkitSpeechRecognition（Chrome 可用）
//  - iOS / Android 打包版：expo-speech-recognition（原生模組）
//  - Expo Go：沒有原生模組 → 絕對不會當掉，只回傳「不支援」並顯示友善提示
import { Platform } from 'react-native';

export interface Recognizer {
  /** 這台裝置／環境能不能辨識 */
  supported: boolean;
  /** 不能辨識時，給使用者看的一行說明 */
  note?: string;
  /** 開始聽一句英文；回傳取消函式 */
  start: (cb: { onResult: (text: string) => void; onError: (msg: string) => void; onEnd: () => void }) => () => void;
}

export const EXPO_GO_NOTE = '麥克風辨識需用打包版 App 或 Chrome 網頁版，Expo Go 可先聽音跟讀';

const noop = () => () => undefined;

function webRecognizer(): Recognizer {
  const g = globalThis as unknown as Record<string, unknown>;
  const Ctor = (g.SpeechRecognition || g.webkitSpeechRecognition) as (new () => any) | undefined; // eslint-disable-line @typescript-eslint/no-explicit-any
  if (!Ctor) return { supported: false, note: '這個瀏覽器不支援麥克風辨識，請改用 Chrome', start: noop };
  return {
    supported: true,
    start: ({ onResult, onError, onEnd }) => {
      let rec: any; // eslint-disable-line @typescript-eslint/no-explicit-any
      try {
        rec = new Ctor();
        rec.lang = 'en-US';
        rec.interimResults = false;
        rec.continuous = false;
        rec.maxAlternatives = 1;
        rec.onresult = (e: any) => { // eslint-disable-line @typescript-eslint/no-explicit-any
          const r = e.results?.[e.results.length - 1];
          onResult(String(r?.[0]?.transcript ?? ''));
        };
        rec.onerror = (e: any) => onError(String(e?.error ?? 'error')); // eslint-disable-line @typescript-eslint/no-explicit-any
        rec.onend = () => onEnd();
        rec.start();
      } catch (e) {
        onError(String((e as Error)?.message ?? e));
        onEnd();
      }
      return () => {
        try {
          rec?.abort?.();
        } catch {
          /* ignore */
        }
      };
    },
  };
}

function nativeRecognizer(): Recognizer {
  let mod: any = null; // eslint-disable-line @typescript-eslint/no-explicit-any
  try {
    // 動態載入：Expo Go 沒有這個原生模組，require 會丟錯 → 被接住，不會當掉
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    mod = require('expo-speech-recognition').ExpoSpeechRecognitionModule;
  } catch {
    mod = null;
  }
  if (!mod || typeof mod.start !== 'function') return { supported: false, note: EXPO_GO_NOTE, start: noop };
  try {
    if (typeof mod.isRecognitionAvailable === 'function' && !mod.isRecognitionAvailable()) {
      return { supported: false, note: '這支手機沒有可用的語音辨識服務', start: noop };
    }
  } catch {
    return { supported: false, note: EXPO_GO_NOTE, start: noop };
  }
  return {
    supported: true,
    start: ({ onResult, onError, onEnd }) => {
      const subs: { remove: () => void }[] = [];
      let cancelled = false;
      const cleanup = () => subs.splice(0).forEach((s) => { try { s.remove(); } catch { /* ignore */ } });
      (async () => {
        try {
          const perm = await mod.requestPermissionsAsync();
          if (!perm?.granted) {
            onError('not-allowed');
            onEnd();
            return;
          }
          if (cancelled) return;
          subs.push(mod.addListener('result', (e: any) => { // eslint-disable-line @typescript-eslint/no-explicit-any
            if (e?.isFinal !== false) onResult(String(e?.results?.[0]?.transcript ?? ''));
          }));
          subs.push(mod.addListener('error', (e: any) => onError(String(e?.error ?? 'error')))); // eslint-disable-line @typescript-eslint/no-explicit-any
          subs.push(mod.addListener('end', () => { cleanup(); onEnd(); }));
          mod.start({ lang: 'en-US', interimResults: false, continuous: false });
        } catch (e) {
          onError(String((e as Error)?.message ?? e));
          cleanup();
          onEnd();
        }
      })();
      return () => {
        cancelled = true;
        try { mod.abort?.(); } catch { /* ignore */ }
        cleanup();
      };
    },
  };
}

let cached: Recognizer | null = null;
export function getRecognizer(): Recognizer {
  if (!cached) {
    try {
      cached = Platform.OS === 'web' ? webRecognizer() : nativeRecognizer();
    } catch {
      cached = { supported: false, note: EXPO_GO_NOTE, start: noop };
    }
  }
  return cached;
}

/** 把辨識錯誤代碼轉成一行中文 */
export function errorMessage(code: string): string {
  if (code === 'not-allowed' || code === 'service-not-allowed') return '沒有麥克風權限，請到設定／瀏覽器網址列允許使用。';
  if (code === 'no-speech' || code === 'nomatch') return '沒有聽到聲音，靠近麥克風再試一次。';
  if (code === 'aborted') return '';
  if (code === 'network') return '辨識需要網路，請確認連線後再試。';
  if (code === 'audio-capture') return '找不到麥克風。';
  return '這次沒辨識成功，再試一次。';
}
