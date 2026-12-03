// 貼英文自動抽多益單字（完全離線、純函式）
// 用法：const bank = buildBank(VOCAB, PHRASES); const r = extractArticle(text, bank);
// 注意：這個檔案不 import 任何「值」，方便 scripts/check-data.mjs 直接用 Node 做單元測試。
import type { Level } from '../data/levels';
import type { Phrase } from '../data/phrases';
import type { VocabWord } from '../data/vocab';

export interface BankEntry {
  id: string;
  kind: 'word' | 'phrase';
  en: string;
  zh: string;
  level: Level;
  hook: string;
  example: string;
  exampleZh: string;
  /** 小寫字串陣列，例如 ['look', 'forward', 'to'] */
  tokens: string[];
}

export interface Bank {
  entries: BankEntry[];
  byId: Map<string, BankEntry>;
  /** 單一字 → 條目 id */
  single: Map<string, string>;
  /** 多字條目（片語、tracking number 這類），長的排前面 */
  multi: BankEntry[];
}

export interface Segment {
  text: string;
  /** 有對到題庫時是條目 id */
  id?: string;
}

export interface MatchItem {
  entry: BankEntry;
  count: number;
  /** 文章裡實際出現的樣子，例如 cancelled */
  forms: string[];
}

export interface ExtraWord {
  word: string;
  count: number;
}

export interface ExtractResult {
  words: MatchItem[];
  phrases: MatchItem[];
  extra: ExtraWord[];
  segments: Segment[];
  /** 文章總字數 */
  totalTokens: number;
}

// 常見不規則變化（只要對到題庫就算數）
export const IRREGULAR: Record<string, string> = {
  sent: 'send', paid: 'pay', bought: 'buy', met: 'meet', held: 'hold', left: 'leave', made: 'make',
  took: 'take', taken: 'take', gave: 'give', given: 'give', kept: 'keep', built: 'build', spent: 'spend',
  sold: 'sell', told: 'tell', brought: 'bring', chose: 'choose', chosen: 'choose', wrote: 'write',
  written: 'write', began: 'begin', begun: 'begin', went: 'go', gone: 'go', got: 'get', gotten: 'get',
  found: 'find', thought: 'think', ran: 'run', saw: 'see', seen: 'see', flew: 'fly', flown: 'fly',
  led: 'lead', dealt: 'deal', meant: 'mean', understood: 'understand', fell: 'fall', rose: 'rise',
  risen: 'rise', drove: 'drive', driven: 'drive', came: 'come', did: 'do', done: 'do', had: 'have',
  has: 'have', knew: 'know', known: 'know', lost: 'lose', won: 'win', felt: 'feel', heard: 'hear',
  stood: 'stand', taught: 'teach', caught: 'catch', forgot: 'forget', forgotten: 'forget',
  set: 'set', put: 'put', cut: 'cut', shut: 'shut', cost: 'cost', hit: 'hit', let: 'let',
  am: 'be', is: 'be', are: 'be', was: 'be', were: 'be', been: 'be', being: 'be',
};

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);

/** 一個字可能的原形（含本身），例如 cancelled → cancel、shipping → ship、sent → send */
export function lemmaCandidates(raw: string): string[] {
  const t = raw.toLowerCase().replace(/[’']s$/, '').replace(/[’']/g, '');
  const out = new Set<string>([t]);
  if (IRREGULAR[t]) out.add(IRREGULAR[t]);
  const n = t.length;
  const undouble = (b: string) => {
    const l = b.length;
    if (l >= 3 && b[l - 1] === b[l - 2] && !VOWELS.has(b[l - 1])) out.add(b.slice(0, -1));
  };
  if (n > 4 && t.endsWith('ies')) out.add(t.slice(0, -3) + 'y');
  if (n > 3 && t.endsWith('es')) out.add(t.slice(0, -2));
  if (n > 3 && t.endsWith('s') && !t.endsWith('ss')) out.add(t.slice(0, -1));
  if (n > 4 && t.endsWith('ied')) out.add(t.slice(0, -3) + 'y');
  if (n > 3 && t.endsWith('ed')) {
    const b = t.slice(0, -2);
    out.add(b);
    out.add(t.slice(0, -1)); // arrived → arrive
    undouble(b); // cancelled → cancel、shipped → ship
  }
  if (n > 4 && t.endsWith('ing')) {
    const b = t.slice(0, -3);
    out.add(b);
    out.add(b + 'e'); // arriving → arrive
    undouble(b); // shipping → ship
  }
  return [...out];
}

export function buildBank(vocab: VocabWord[], phrases: Phrase[]): Bank {
  const entries: BankEntry[] = [
    ...vocab.map<BankEntry>((v) => ({
      id: v.id,
      kind: 'word',
      en: v.word,
      zh: v.zh,
      level: v.level,
      hook: v.memoryHook,
      example: v.example,
      exampleZh: v.exampleZh,
      tokens: v.word.toLowerCase().split(/\s+/),
    })),
    ...phrases.map<BankEntry>((p) => ({
      id: p.id,
      kind: 'phrase',
      en: p.phrase,
      zh: p.zh,
      level: p.level,
      hook: p.memoryTip,
      example: p.toeicExample,
      exampleZh: p.toeicExampleZh,
      tokens: p.phrase.toLowerCase().split(/\s+/),
    })),
  ];
  const single = new Map<string, string>();
  for (const e of entries) {
    if (e.tokens.length !== 1) continue;
    const w = e.tokens[0];
    single.set(w, e.id);
    if (w.endsWith('ies')) single.set(w.slice(0, -3) + 'y', e.id); // supplies ↔ supply
  }
  const multi = entries.filter((e) => e.tokens.length > 1).sort((a, b) => b.tokens.length - a.tokens.length);
  return { entries, byId: new Map(entries.map((e) => [e.id, e])), single, multi };
}

interface Tok {
  text: string;
  lower: string;
  start: number;
  end: number;
  cands: string[];
}

const WORD_RE = /[A-Za-z]+(?:[’'][A-Za-z]+)*/g;

function tokenize(text: string): Tok[] {
  const toks: Tok[] = [];
  for (const m of text.matchAll(WORD_RE)) {
    const start = m.index ?? 0;
    toks.push({ text: m[0], lower: m[0].toLowerCase(), start, end: start + m[0].length, cands: lemmaCandidates(m[0]) });
  }
  return toks;
}

function tokMatches(tok: Tok, target: string): boolean {
  return tok.cands.includes(target);
}

/** 不算「延伸字」的常見長字 */
export const STOPWORDS = new Set(
  (
    'about above across after again against almost already also although always among another anyone anything around ' +
    'because become before behind being below between beyond cannot could during either enough especially every everyone ' +
    'everything further however inside itself myself nothing others outside please rather really regards should since ' +
    'something sometimes still themselves therefore though through throughout toward towards unless until whether which ' +
    'while within without would yourself yourselves thanks thank sincerely dear hello people little second number first ' +
    'making having coming going getting taking looking saying giving keeping putting asking wanted needed called ' +
    'monday tuesday wednesday thursday friday saturday sunday january february march april june july august september ' +
    'october november december subject attention another whatever whenever wherever whoever yesterday tomorrow ' +
    'tonight anyway likely better latest unfortunately office company closed client period building website later ' +
    'during question questions inconvenience'
  ).split(/\s+/),
);

/** 抽字：對到的多益單字、片語、文章延伸字，以及畫面要畫底色用的分段 */
export function extractArticle(text: string, bank: Bank, extraLimit = 12): ExtractResult {
  const toks = tokenize(text);
  const owner: (string | null)[] = toks.map(() => null);
  const spans: { from: number; to: number; id: string }[] = [];

  // 1) 多字條目（片語）：長的先比對；開頭是 be 的片語也接受省略 be（例如 able to）
  for (const e of bank.multi) {
    const variants = e.tokens[0] === 'be' ? [e.tokens, e.tokens.slice(1)] : [e.tokens];
    for (const pat of variants) {
      if (pat.length < 2) continue;
      for (let i = 0; i + pat.length <= toks.length; i++) {
        let ok = true;
        for (let k = 0; k < pat.length; k++) {
          if (owner[i + k] || !tokMatches(toks[i + k], pat[k])) {
            ok = false;
            break;
          }
        }
        if (!ok) continue;
        // 片語中間不能隔著句號等標點
        const gap = text.slice(toks[i].end, toks[i + pat.length - 1].start);
        if (/[.!?;:\n]/.test(gap)) continue;
        for (let k = 0; k < pat.length; k++) owner[i + k] = e.id;
        spans.push({ from: i, to: i + pat.length - 1, id: e.id });
      }
    }
  }

  // 2) 單字
  for (let i = 0; i < toks.length; i++) {
    if (owner[i]) continue;
    const hit = toks[i].cands.find((c) => bank.single.has(c));
    if (hit) {
      const id = bank.single.get(hit)!;
      owner[i] = id;
      spans.push({ from: i, to: i, id });
    }
  }

  // 3) 統計
  const counts = new Map<string, MatchItem>();
  const order: string[] = [];
  spans.sort((a, b) => a.from - b.from);
  for (const s of spans) {
    const form = text.slice(toks[s.from].start, toks[s.to].end);
    let item = counts.get(s.id);
    if (!item) {
      item = { entry: bank.byId.get(s.id)!, count: 0, forms: [] };
      counts.set(s.id, item);
      order.push(s.id);
    }
    item.count += 1;
    if (!item.forms.includes(form)) item.forms.push(form);
  }
  const all = order.map((id) => counts.get(id)!);

  // 4) 文章延伸字：6 個字母以上、不是常見字、也不是專有名詞
  const extraMap = new Map<string, { forms: Map<string, number>; count: number; first: number; capsOnlyMid: boolean; lowerSeen: boolean }>();
  toks.forEach((t, i) => {
    if (owner[i] || t.lower.length < 6 || /[’']/.test(t.lower) || STOPWORDS.has(t.lower)) return;
    if (t.cands.some((c) => STOPWORDS.has(c))) return;
    const key = t.lower.endsWith('ies') ? t.lower.slice(0, -3) + 'y' : t.lower.endsWith('ss') ? t.lower : t.lower.replace(/s$/, '');
    let x = extraMap.get(key);
    if (!x) {
      x = { forms: new Map(), count: 0, first: i, capsOnlyMid: false, lowerSeen: false };
      extraMap.set(key, x);
    }
    x.count += 1;
    x.forms.set(t.lower, (x.forms.get(t.lower) ?? 0) + 1);
    const isCap = /^[A-Z]/.test(t.text);
    if (!isCap) x.lowerSeen = true;
    else {
      const before = text.slice(0, t.start).replace(/[\s"“(]+$/, '');
      const sentenceStart = before.length === 0 || /[.!?:\n]$/.test(before) || /\n\s*$/.test(text.slice(0, t.start));
      if (!sentenceStart) x.capsOnlyMid = true;
    }
  });
  const extra: ExtraWord[] = [...extraMap.values()]
    .filter((x) => x.lowerSeen || !x.capsOnlyMid)
    .sort((a, b) => b.count - a.count || b.forms.keys().next().value!.length - a.forms.keys().next().value!.length || a.first - b.first)
    .slice(0, extraLimit)
    .map((x) => {
      const forms = [...x.forms.entries()].sort((a, b) => b[1] - a[1] || a[0].length - b[0].length);
      return { word: forms[0][0], count: x.count };
    });

  // 5) 分段（給「看文章」畫底色）
  const segments: Segment[] = [];
  let cursor = 0;
  for (const s of spans) {
    const start = toks[s.from].start;
    const end = toks[s.to].end;
    if (start > cursor) segments.push({ text: text.slice(cursor, start) });
    segments.push({ text: text.slice(start, end), id: s.id });
    cursor = end;
  }
  if (cursor < text.length) segments.push({ text: text.slice(cursor) });

  return {
    words: all.filter((m) => m.entry.kind === 'word'),
    phrases: all.filter((m) => m.entry.kind === 'phrase'),
    extra,
    segments,
    totalTokens: toks.length,
  };
}
