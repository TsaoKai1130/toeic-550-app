import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, StyleProp, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';

import { speak, type Speed } from '../audio';
import { LEVELS, type Level } from '../data/levels';
import { useNav } from '../nav';
import { useStore } from '../store';
import { colors, font, radius, shadow, TONE, type ToneKey } from '../theme';

export type IconName = keyof typeof Ionicons.glyphMap;
export type Tone = 'primary' | 'success' | 'warn' | 'danger' | 'violet' | 'neutral' | 'blue' | 'green' | 'red';

const tagTone = (t: Tone): ToneKey =>
  t === 'primary' || t === 'blue' ? 'blue' : t === 'success' || t === 'green' ? 'green' : t === 'danger' || t === 'red' ? 'red' : 'neutral';

// ---------------- 版面 ----------------
export function Card({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Divider({ style }: { style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.divider, style]} />;
}

/** 圓形圖示徽章（28–36px），取代系統 emoji */
export function IconBadge({
  name,
  tone = 'neutral',
  size = 32,
  solid,
}: {
  name: IconName;
  tone?: 'neutral' | 'blue' | 'green' | 'red' | 'dark';
  size?: number;
  solid?: boolean;
}) {
  const map = {
    neutral: { bg: colors.slateSoft, fg: '#374151' },
    blue: { bg: colors.primarySoft, fg: colors.primary },
    green: { bg: colors.successSoft, fg: colors.successDark },
    red: { bg: colors.dangerSoft, fg: colors.dangerDark },
    dark: { bg: 'rgba(255,255,255,0.10)', fg: '#FFFFFF' },
  }[tone];
  const bg = solid ? (tone === 'green' ? colors.success : tone === 'red' ? colors.danger : colors.primary) : map.bg;
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
      <Ionicons name={name} size={Math.round(size * 0.5)} color={solid ? '#fff' : map.fg} />
    </View>
  );
}

/** 支援 **粗體** 的文字 */
export function RichText({
  text,
  style,
  boldStyle,
}: {
  text: string;
  style?: StyleProp<TextStyle>;
  boldStyle?: StyleProp<TextStyle>;
}) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
  return (
    <Text style={style}>
      {parts.map((p, i) =>
        p.startsWith('**') && p.endsWith('**') ? (
          <Text key={i} style={[styles.bold, boldStyle]}>
            {p.slice(2, -2)}
          </Text>
        ) : (
          <Text key={i}>{p}</Text>
        ),
      )}
    </Text>
  );
}

/** 收合區塊：預設收起，點一下展開 */
export function Collapsible({
  label,
  openLabel,
  children,
  initiallyOpen = false,
  testID,
}: {
  label: string;
  openLabel?: string;
  children: React.ReactNode;
  initiallyOpen?: boolean;
  testID?: string;
}) {
  const [open, setOpen] = useState(initiallyOpen);
  return (
    <View>
      <Pressable
        onPress={() => setOpen((o) => !o)}
        style={({ pressed }) => [styles.collapseRow, pressed && { opacity: 0.6 }]}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        testID={testID}
      >
        <Ionicons name="language-outline" size={16} color={colors.primary} />
        <Text style={styles.collapseText}>{open ? openLabel ?? label : label}</Text>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={16} color={colors.primary} />
      </Pressable>
      {open ? <View style={{ marginTop: 8 }}>{children}</View> : null}
    </View>
  );
}

// ---------------- 控制項 ----------------
/** 篩選膠囊：選取時為深色，其餘為白底髮絲線 */
export function Pill({
  label,
  active,
  onPress,
  icon,
}: {
  label: string;
  active?: boolean;
  onPress?: () => void;
  icon?: IconName;
  tone?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.pill, active && styles.pillActive, pressed && { opacity: 0.85 }]}
      accessibilityRole="button"
      accessibilityState={{ selected: !!active }}
    >
      {icon ? <Ionicons name={icon} size={14} color={active ? '#fff' : colors.textSub} style={{ marginRight: 5 }} /> : null}
      <Text style={[styles.pillText, active && { color: '#fff' }]} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}
export const Chip = Pill;

type BtnTone = 'primary' | 'dark' | 'success' | 'warn' | 'ghost' | 'danger' | 'outline';

export function Button({
  label,
  onPress,
  tone = 'primary',
  disabled,
  icon,
  style,
  small,
  testID,
}: {
  label: string;
  onPress?: () => void;
  tone?: BtnTone;
  disabled?: boolean;
  icon?: IconName;
  style?: StyleProp<ViewStyle>;
  small?: boolean;
  testID?: string;
}) {
  const t = {
    primary: { bg: colors.primary, fg: '#fff', line: colors.primary },
    dark: { bg: colors.ink, fg: '#fff', line: colors.ink },
    success: { bg: colors.ink, fg: '#fff', line: colors.ink },
    ghost: { bg: colors.slateSoft, fg: colors.text, line: colors.slateSoft },
    outline: { bg: colors.card, fg: colors.text, line: colors.border },
    warn: { bg: colors.card, fg: colors.text, line: colors.border },
    danger: { bg: colors.dangerSoft, fg: colors.dangerDark, line: colors.dangerSoft },
  }[tone];
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      testID={testID}
      style={({ pressed }) => [
        styles.btn,
        small && styles.btnSmall,
        { backgroundColor: t.bg, borderColor: t.line, opacity: disabled ? 0.4 : pressed ? 0.85 : 1 },
        style,
      ]}
    >
      {icon ? <Ionicons name={icon} size={small ? 16 : 18} color={t.fg} style={{ marginRight: 6 }} /> : null}
      <Text style={[styles.btnText, small && { fontSize: 14 }, { color: t.fg }]}>{label}</Text>
    </Pressable>
  );
}

/** 小喇叭：點一下用英文唸出來 */
export function SpeakIcon({ text, speed = 'normal', size = 34 }: { text: string; speed?: Speed; size?: number }) {
  return (
    <Pressable
      onPress={() => speak(text, speed)}
      accessibilityRole="button"
      accessibilityLabel={`播放 ${text}`}
      hitSlop={6}
      style={({ pressed }) => [
        styles.speak,
        { width: size, height: size, borderRadius: size / 2, opacity: pressed ? 0.6 : 1 },
      ]}
    >
      <Ionicons name={speed === 'slow' ? 'play-back-outline' : 'volume-medium-outline'} size={size * 0.5} color={colors.primary} />
    </Pressable>
  );
}

/** 一組「正常／慢速」發音按鈕 */
export function AudioPair({ text, style }: { text: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ flexDirection: 'row', gap: 8 }, style]}>
      <Pressable onPress={() => speak(text, 'normal')} style={({ pressed }) => [styles.audioBtn, pressed && { opacity: 0.6 }]} accessibilityRole="button">
        <Ionicons name="volume-medium-outline" size={16} color={colors.text} />
        <Text style={styles.audioText}>正常</Text>
      </Pressable>
      <Pressable onPress={() => speak(text, 'slow')} style={({ pressed }) => [styles.audioBtn, pressed && { opacity: 0.6 }]} accessibilityRole="button">
        <Ionicons name="play-back-outline" size={15} color={colors.text} />
        <Text style={styles.audioText}>慢速</Text>
      </Pressable>
    </View>
  );
}

export function ProgressBar({ value, color = colors.primary, track }: { value: number; color?: string; track?: string }) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <View style={[styles.track, track ? { backgroundColor: track } : null]}>
      <View style={[styles.fill, { width: `${pct}%`, backgroundColor: color }]} />
    </View>
  );
}

/** iOS 風格分段控制：灰色軌道＋白色滑塊 */
export function Segmented<T extends string>({
  items,
  value,
  onChange,
  style,
  compact,
}: {
  items: { key: T; label: string; icon?: IconName; testID?: string }[];
  value: T;
  onChange: (k: T) => void;
  style?: StyleProp<ViewStyle>;
  compact?: boolean;
}) {
  return (
    <View style={[styles.segWrap, style]} accessibilityRole="tablist">
      {items.map((it) => {
        const active = value === it.key;
        return (
          <Pressable
            key={it.key}
            testID={it.testID}
            onPress={() => onChange(it.key)}
            style={[styles.segItem, compact && { paddingVertical: 6 }, active && styles.segItemActive]}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
          >
            {it.icon ? (
              <Ionicons name={it.icon} size={15} color={active ? colors.text : colors.textSub} style={{ marginRight: 5 }} />
            ) : null}
            <Text style={[styles.segText, compact && { fontSize: 13 }, active && styles.segTextActive]} numberOfLines={1}>
              {it.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function SpeedToggle({ speed, onChange }: { speed: Speed; onChange: (s: Speed) => void }) {
  return (
    <Segmented
      compact
      style={{ marginBottom: 0, alignSelf: 'flex-start' }}
      items={[
        { key: 'normal', label: '正常' },
        { key: 'slow', label: '慢速' },
      ]}
      value={speed}
      onChange={onChange}
    />
  );
}

export function Tag({ label, tone = 'neutral', icon }: { label: string; tone?: Tone; icon?: IconName }) {
  const t = TONE[tagTone(tone)];
  return (
    <View style={[styles.tag, { backgroundColor: t.bg }]}>
      {icon ? <Ionicons name={icon} size={12} color={t.fg} style={{ marginRight: 4 }} /> : null}
      <Text style={[styles.tagText, { color: t.fg }]}>{label}</Text>
    </View>
  );
}

/** 等級小標籤（只在 750／900 內容上顯示，550 保持乾淨） */
export function LevelTag({ level, always }: { level: Level; always?: boolean }) {
  if (level === 550 && !always) return null;
  return (
    <View style={[styles.tag, { backgroundColor: level === 900 ? colors.ink : colors.primarySoft }]}>
      <Text style={[styles.tagText, { color: level === 900 ? '#fff' : colors.primaryDark }]}>
        {level === 550 ? '550 基礎' : level === 750 ? '750 進階' : '900 金色'}
      </Text>
    </View>
  );
}

/** 三段式目標等級切換（iOS 分段控制樣式） */
export function LevelSwitcher() {
  const { state, setLevel } = useStore();
  return (
    <Segmented
      items={LEVELS.map((l) => ({ key: String(l.key), label: l.label, testID: `level-${l.key}` }))}
      value={String(state.level)}
      onChange={(k) => setLevel(Number(k) as Level)}
    />
  );
}

/** 頁面標題；showSearch 會在右上角放圓形「快查」按鈕 */
export function ScreenTitle({ title, subtitle, showSearch }: { title: string; subtitle?: string; showSearch?: boolean }) {
  const { openSearch } = useNav();
  return (
    <View style={styles.titleRow}>
      <View style={{ flex: 1, paddingRight: 8 }}>
        <Text style={font.h1}>{title}</Text>
        {subtitle ? <Text style={[font.sub, { marginTop: 4 }]}>{subtitle}</Text> : null}
      </View>
      {showSearch ? (
        <Pressable
          onPress={() => openSearch()}
          accessibilityRole="button"
          accessibilityLabel="快查解答"
          style={({ pressed }) => [styles.searchBtn, pressed && { opacity: 0.7 }]}
        >
          <Ionicons name="search-outline" size={19} color={colors.text} />
        </Pressable>
      ) : null}
    </View>
  );
}

export function SectionLabel({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <View style={styles.sectionRow}>
      <Text style={styles.sectionLabel}>{children}</Text>
      {right}
    </View>
  );
}

/** 說明段落：不再用彩色框，改用細分隔線＋小標題 */
export function ExplainBox({
  title = '解析',
  children,
  icon = 'bulb-outline',
}: {
  title?: string;
  children: React.ReactNode;
  tone?: string;
  icon?: IconName;
}) {
  return (
    <View style={styles.explain}>
      <View style={styles.explainHead}>
        <Ionicons name={icon} size={15} color={colors.textSub} />
        <Text style={styles.explainTitle}>{title}</Text>
      </View>
      {typeof children === 'string' ? <RichText text={children} style={styles.explainBody} /> : <Text style={styles.explainBody}>{children}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: 20,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  divider: { height: 1, backgroundColor: colors.divider, marginVertical: 16 },
  bold: { fontWeight: '700', color: colors.text },
  collapseRow: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 6, alignSelf: 'flex-start' },
  collapseText: { fontSize: 14, fontWeight: '600', color: colors.primary },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    height: 34,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },
  pillActive: { backgroundColor: colors.ink, borderColor: colors.ink },
  pillText: { fontSize: 13.5, fontWeight: '600', color: colors.textSub },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 50,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  btnSmall: { minHeight: 40, paddingVertical: 8, paddingHorizontal: 14, borderRadius: 12 },
  btnText: { fontSize: 16, fontWeight: '600' },
  speak: { backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  audioBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 34,
    paddingHorizontal: 12,
    borderRadius: radius.pill,
    backgroundColor: colors.slateSoft,
  },
  audioText: { fontSize: 13.5, fontWeight: '600', color: colors.text },
  track: { height: 6, borderRadius: 3, backgroundColor: colors.border, overflow: 'hidden' },
  fill: { height: 6, borderRadius: 3 },
  segWrap: {
    flexDirection: 'row',
    backgroundColor: colors.track,
    borderRadius: 12,
    padding: 3,
    marginBottom: 14,
  },
  segItem: { flex: 1, flexDirection: 'row', justifyContent: 'center', paddingVertical: 8, paddingHorizontal: 6, borderRadius: 9, alignItems: 'center' },
  segItemActive: {
    backgroundColor: colors.card,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  segText: { fontSize: 14, fontWeight: '500', color: colors.textSub },
  segTextActive: { color: colors.text, fontWeight: '600' },
  tag: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', paddingHorizontal: 9, paddingVertical: 3, borderRadius: radius.pill },
  tagText: { fontSize: 12, fontWeight: '600' },
  titleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, marginTop: 4 },
  searchBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10, marginTop: 6 },
  sectionLabel: { fontSize: 13, fontWeight: '600', color: colors.textSub, letterSpacing: 0.3 },
  explain: { borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 14, marginTop: 14 },
  explainHead: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  explainTitle: { fontSize: 13, fontWeight: '600', color: colors.textSub },
  explainBody: { fontSize: 15.5, lineHeight: 24, color: colors.text },
});
