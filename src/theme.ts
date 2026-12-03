// 設計系統：安靜、乾淨、一個強調色。
// 背景暖灰 #F5F6F8、白色卡片＋髮絲線、深色只用在首頁主卡與主要按鈕、藍色只用在「目前選取」與主要動作。
export const colors = {
  // 強調色（少量使用）
  primary: '#2563EB',
  primaryDark: '#1D4ED8',
  primarySoft: '#EFF6FF',
  primaryLine: '#DBEAFE',
  // 深色表面（首頁主卡、主要膠囊）
  ink: '#18181B',
  inkSoft: '#27272A',
  // 對錯（只在答對／答錯時出現）
  success: '#059669',
  successSoft: '#ECFDF5',
  successDark: '#047857',
  successLine: '#A7F3D0',
  danger: '#DC2626',
  dangerSoft: '#FEF2F2',
  dangerDark: '#B91C1C',
  dangerLine: '#FECACA',
  // 舊名稱相容：warn／violet 一律改成中性色，不再出現黃色、紫色大色塊
  warn: '#374151',
  warnSoft: '#F9FAFB',
  warnDark: '#374151',
  warnLine: '#E5E7EB',
  violet: '#4B5563',
  violetSoft: '#F9FAFB',
  // 中性色
  bg: '#F5F6F8',
  card: '#FFFFFF',
  text: '#111827',
  textSub: '#6B7280',
  textMuted: '#9CA3AF',
  border: '#E5E7EB',
  divider: '#F3F4F6',
  slateSoft: '#F3F4F6',
  neutralTint: '#F9FAFB',
  track: '#ECEEF2',
};

export const radius = { sm: 10, md: 14, lg: 20, pill: 999 };

export const shadow = {
  shadowColor: '#111827',
  shadowOpacity: 0.04,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 4 },
  elevation: 1,
} as const;

export const font = {
  h1: { fontSize: 28, fontWeight: '700' as const, color: colors.text, letterSpacing: -0.4 },
  h2: { fontSize: 19, fontWeight: '700' as const, color: colors.text, letterSpacing: -0.2 },
  h3: { fontSize: 16.5, fontWeight: '600' as const, color: colors.text },
  body: { fontSize: 16, lineHeight: 24, color: colors.text },
  sub: { fontSize: 14, lineHeight: 21, color: colors.textSub },
  label: { fontSize: 13, fontWeight: '600' as const, color: colors.textSub, letterSpacing: 0.2 },
};

export type ToneKey = 'blue' | 'green' | 'red' | 'neutral' | 'amber' | 'violet' | 'slate';
export const TONE: Record<ToneKey, { bg: string; fg: string; line: string }> = {
  blue: { bg: colors.primarySoft, fg: colors.primaryDark, line: colors.primaryLine },
  green: { bg: colors.successSoft, fg: colors.successDark, line: colors.successLine },
  red: { bg: colors.dangerSoft, fg: colors.dangerDark, line: colors.dangerLine },
  neutral: { bg: colors.neutralTint, fg: '#374151', line: colors.border },
  // 相容舊名稱
  amber: { bg: colors.neutralTint, fg: '#374151', line: colors.border },
  violet: { bg: colors.neutralTint, fg: '#374151', line: colors.border },
  slate: { bg: colors.neutralTint, fg: '#374151', line: colors.border },
};
