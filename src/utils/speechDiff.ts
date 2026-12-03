// 逐字比對：把「目標句」和「系統聽到的句子」一個字一個字對起來。
// 純函式、沒有任何 import，所以 check-data 可以直接跑單元測試。

export interface DiffToken {
  /** 目標句裡的原字（去掉前後標點，保留大小寫），例如 "I'm" */
  text: string;
  /** 是否唸對 */
  ok: boolean;
}

export interface DiffResult {
  tokens: DiffToken[];
  correct: number;
  total: number;
  /** 系統聽到的原文 */
  heard: string;
}

const CONTRACTIONS: Record<string, string> = {
  "can't": 'cannot',
  "won't": 'will not',
  "shan't": 'shall not',
  "let's": 'let us',
  "i'm": 'i am',
  "ain't": 'is not',
  "y'all": 'you all',
  "gonna": 'going to',
  "wanna": 'want to',
  "gotta": 'got to',
};

const SMALL_NUMBERS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];

/** 單一個字（可能含縮寫）展開成一個或多個標準化小寫字 */
function expandToken(raw: string): string[] {
  let t = raw.toLowerCase().replace(/[’‘`´]/g, "'");
  t = t.replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, '').replace(/\./g, ''); // 前後標點、p.m. → pm
  if (!t) return [];
  if (CONTRACTIONS[t]) return CONTRACTIONS[t].split(' ');
  if (/^\d+$/.test(t) && Number(t) <= 20) return [SMALL_NUMBERS[Number(t)]];
  let m: RegExpMatchArray | null;
  if ((m = t.match(/^(.+)n't$/))) return [m[1], 'not']; // don't → do not, isn't → is not
  if ((m = t.match(/^(.+)'re$/))) return [m[1], 'are'];
  if ((m = t.match(/^(.+)'ve$/))) return [m[1], 'have'];
  if ((m = t.match(/^(.+)'ll$/))) return [m[1], 'will'];
  if ((m = t.match(/^(.+)'d$/))) return [m[1], 'would']; // I'd like → I would like
  if ((m = t.match(/^(it|he|she|that|there|here|what|who|where|how|when)'s$/))) return [m[1], 'is'];
  t = t.replace(/'s$/, '').replace(/'/g, ''); // Tom's → tom
  return t ? [t] : [];
}

/** 整句標準化成小寫字陣列（縮寫展開、標點移除、can not → cannot） */
export function normalizeWords(text: string): string[] {
  const out: string[] = [];
  for (const raw of text.split(/[\s]+/)) {
    // 連字號與斜線視為分開的字：follow-up → follow up
    for (const piece of raw.split(/[-–—/]+/)) out.push(...expandToken(piece));
  }
  const merged: string[] = [];
  for (let i = 0; i < out.length; i++) {
    if (out[i] === 'can' && out[i + 1] === 'not') {
      merged.push('cannot');
      i++;
    } else merged.push(out[i]);
  }
  return merged;
}

/** 最長共同子序列：回傳目標字陣列裡哪些位置有被唸到 */
function matchedFlags(target: string[], heard: string[]): boolean[] {
  const n = target.length;
  const m = heard.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = target[i] === heard[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const flags = new Array(n).fill(false);
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (target[i] === heard[j]) {
      flags[i] = true;
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  return flags;
}

export function diffSpeech(target: string, heard: string): DiffResult {
  // 每個「顯示用的字」可能對到多個標準化字（I'm → i, am）
  const display: { text: string; norm: string[] }[] = [];
  for (const raw of target.split(/\s+/)) {
    const text = raw.replace(/^[^A-Za-z0-9'’]+|[^A-Za-z0-9'’]+$/g, '');
    if (!text) continue;
    const norm = normalizeWords(text);
    if (norm.length) display.push({ text, norm });
  }
  const flat: string[] = [];
  const owner: number[] = [];
  display.forEach((d, idx) => d.norm.forEach((w) => { flat.push(w); owner.push(idx); }));
  const flags = matchedFlags(flat, normalizeWords(heard));
  const okByToken = display.map(() => true);
  flags.forEach((f, k) => { if (!f) okByToken[owner[k]] = false; });
  const tokens = display.map((d, i) => ({ text: d.text, ok: okByToken[i] }));
  return { tokens, correct: tokens.filter((t) => t.ok).length, total: tokens.length, heard: heard.trim() };
}

/** 一行鼓勵／提示 */
export function speechTip(r: DiffResult): string {
  if (r.total === 0) return '';
  if (!r.heard) return '沒有聽到聲音，靠近麥克風再試一次。';
  const miss = r.tokens.filter((t) => !t.ok);
  if (miss.length === 0) return '全部唸對了，很棒！再用正常速度唸一次。';
  if (r.correct / r.total >= 0.7) return `快好了！點紅色的字，聽 0.75x 慢速示範。`;
  return '先點紅色的字聽慢速示範，再整句重唸一次。';
}
