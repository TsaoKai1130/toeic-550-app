// 三段式目標等級：預設 550（基礎打底），切換到更高等級會「累加」解鎖進階內容。

export type Level = 550 | 750 | 900;

export const LEVELS: { key: Level; label: string; short: string; desc: string; emoji: string }[] = [
  { key: 550, label: '550 基礎', short: '550', desc: '基礎打底：高頻字、基本文法、生活與職場短句', emoji: '🌱' },
  { key: 750, label: '750 進階', short: '750', desc: '進階：商務字彙、間接回答、較長的文章', emoji: '🚀' },
  { key: 900, label: '900 金色', short: '900', desc: '金色：高階商務、倒裝與假設語氣、精準書信', emoji: '🏆' },
];

/** 是否在目前選擇的等級裡顯示（低等級內容永遠保留） */
export function inLevel(itemLevel: Level, selected: Level): boolean {
  return itemLevel <= selected;
}

export const LEVEL_TONE: Record<Level, 'success' | 'primary' | 'warn'> = {
  550: 'success',
  750: 'primary',
  900: 'warn',
};

/** 依目前等級篩選，並把「新解鎖」的高等級內容排在前面（同等級維持原順序） */
export function forLevel<T extends { level: Level }>(items: T[], selected: Level): T[] {
  return items.filter((x) => x.level <= selected).sort((a, b) => b.level - a.level);
}
