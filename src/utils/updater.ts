// 自動更新的純邏輯（不依賴 React Native，可直接用 node 測試）
// 1) 題庫熱更新：下載 content-pack.json，版本比較新就把題目併進題庫（用 id 去重）
// 2) APK 新版提示：讀 GitHub 最新 Release，版本比較新就提示下載

export const CONTENT_PACK_URL = 'https://tsaokai1130.github.io/toeic-550-app/content-pack.json';
export const RELEASE_API_URL = 'https://api.github.com/repos/TsaoKai1130/toeic-550-app/releases/latest';
export const APK_FALLBACK_URL = 'https://github.com/TsaoKai1130/toeic-550-app/releases/latest/download/toeic-550-app.apk';
export const PACK_STORAGE_KEY = 'toeic_remote_pack_v1';
export const META_STORAGE_KEY = 'toeic_update_meta_v1';

export const BANK_KEYS = ['part1', 'part2', 'part5', 'part6', 'part7', 'dialogues', 'grammarDrills', 'vocab'] as const;
export type BankKey = (typeof BANK_KEYS)[number];

export interface ContentPack {
  packVersion: string;
  updatedAt?: string;
  notes?: string;
  part1?: { id: string }[];
  part2?: { id: string }[];
  part5?: { id: string }[];
  part6?: { id: string }[];
  part7?: { id: string }[];
  dialogues?: { id: string }[];
  grammarDrills?: { id: string }[];
  vocab?: { id: string }[];
}

/** 把 "v1.2.3" / "1.2" 轉成 [1,2,3]；看不懂的部分當 0 */
export function parseSemver(v: string | null | undefined): [number, number, number] {
  const core = String(v ?? '')
    .trim()
    .replace(/^v/i, '')
    .split(/[-+]/)[0];
  const parts = core.split('.').map((x) => {
    const n = parseInt(x, 10);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  });
  return [parts[0] ?? 0, parts[1] ?? 0, parts[2] ?? 0];
}

/** a > b 回傳 1，相同回傳 0，a < b 回傳 -1 */
export function compareSemver(a: string | null | undefined, b: string | null | undefined): -1 | 0 | 1 {
  const x = parseSemver(a);
  const y = parseSemver(b);
  for (let i = 0; i < 3; i++) {
    if (x[i] > y[i]) return 1;
    if (x[i] < y[i]) return -1;
  }
  return 0;
}

export function isNewer(remote: string | null | undefined, local: string | null | undefined): boolean {
  return compareSemver(remote, local) > 0;
}

/** 把 items 併進 target（原地修改），id 重複的略過；回傳新增幾筆 */
export function mergeById<T extends { id: string }>(target: T[], items: unknown): number {
  if (!Array.isArray(items)) return 0;
  const seen = new Set(target.map((t) => t.id));
  let added = 0;
  for (const it of items) {
    if (!it || typeof it !== 'object' || typeof (it as { id?: unknown }).id !== 'string') continue;
    const id = (it as { id: string }).id;
    if (seen.has(id)) continue;
    seen.add(id);
    target.push(it as T);
    added += 1;
  }
  return added;
}

/** 檢查 JSON 是不是合法的題庫包 */
export function isContentPack(x: unknown): x is ContentPack {
  if (!x || typeof x !== 'object') return false;
  const p = x as Record<string, unknown>;
  if (typeof p.packVersion !== 'string' || !/^\d+\.\d+(\.\d+)?$/.test(p.packVersion)) return false;
  return BANK_KEYS.every((k) => p[k] === undefined || Array.isArray(p[k]));
}

/** 把整包題目併進各題庫；回傳各題庫新增數量 */
export function mergeContentPack(
  pack: ContentPack,
  banks: Partial<Record<BankKey, { id: string }[]>>,
): Record<BankKey, number> {
  const added = {} as Record<BankKey, number>;
  for (const k of BANK_KEYS) {
    const target = banks[k];
    added[k] = target ? mergeById(target, pack[k]) : 0;
  }
  return added;
}

export const totalAdded = (r: Record<BankKey, number>): number => BANK_KEYS.reduce((n, k) => n + (r[k] ?? 0), 0);

export interface ReleaseInfo {
  version: string;
  url: string;
  hasApk: boolean;
}

/** 從 GitHub releases/latest 的回應取出版本與 APK 下載網址 */
export function parseRelease(json: unknown): ReleaseInfo | null {
  if (!json || typeof json !== 'object') return null;
  const r = json as { tag_name?: unknown; assets?: unknown };
  if (typeof r.tag_name !== 'string') return null;
  const version = r.tag_name.replace(/^v/i, '');
  const assets = Array.isArray(r.assets) ? (r.assets as { name?: unknown; browser_download_url?: unknown }[]) : [];
  const apk = assets.find((a) => typeof a.name === 'string' && a.name.toLowerCase().endsWith('.apk'));
  const url = apk && typeof apk.browser_download_url === 'string' ? apk.browser_download_url : APK_FALLBACK_URL;
  return { version, url, hasApk: !!apk };
}

type FetchLike = (url: string, init?: { signal?: AbortSignal; headers?: Record<string, string> }) => Promise<{
  ok: boolean;
  status: number;
  json: () => Promise<unknown>;
}>;

/** 有逾時的 fetch（預設 4 秒），失敗回傳 null，不會丟錯 */
export async function fetchJson(fetchFn: FetchLike, url: string, timeoutMs = 4000, headers?: Record<string, string>): Promise<unknown | null> {
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<null>((resolve) => {
    timer = setTimeout(() => {
      ctrl?.abort();
      resolve(null);
    }, timeoutMs);
  });
  try {
    const req = fetchFn(url, { signal: ctrl?.signal, headers })
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null);
    return await Promise.race([req, timeout]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export const packUrl = (now = Date.now()): string => `${CONTENT_PACK_URL}?t=${now}`;
