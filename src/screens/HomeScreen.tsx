import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button, Card, IconBadge, LevelSwitcher, ScreenTitle, SectionLabel, type IconName } from '../components/ui';
import { UpdateBanner, UpdateCard } from '../components/UpdatePanel';
import { LEVELS } from '../data/levels';
import { PHRASES } from '../data/phrases';
import { CATEGORIES, VOCAB } from '../data/vocab';
import { useNav } from '../nav';
import { cancelDailyReminder, notificationsSupported, scheduleDailyReminder } from '../notifications';
import {
  checkedInToday,
  displayStreak,
  dueIds,
  todayBlocks,
  TOTAL_DAYS,
  useStore,
} from '../store';
import { colors, radius, shadow } from '../theme';

function phaseOf(day: number): 1 | 2 | 3 {
  if (day <= 21) return 1;
  if (day <= 42) return 2;
  return 3;
}

const PHASE_LABEL = {
  1: '打底期',
  2: '拉分期',
  3: '衝刺期',
} as const;

const PRESETS: [number, number][] = [
  [8, 0],
  [12, 30],
  [20, 0],
  [21, 30],
];

const pad = (n: number) => String(n).padStart(2, '0');

/** 跨平台確認視窗：網頁版 Alert.alert 不會顯示，改用 window.confirm */
function confirmAction(title: string, message: string, okText: string, onOk: () => void) {
  if (Platform.OS === 'web') {
    const g = globalThis as unknown as { confirm?: (m: string) => boolean };
    if (g.confirm?.(`${title}\n\n${message}`)) onOk();
    return;
  }
  Alert.alert(title, message, [
    { text: '取消', style: 'cancel' },
    { text: okText, style: 'destructive', onPress: onOk },
  ]);
}

export function HomeScreen() {
  const { state, toggleBlock, checkIn, masteredCount, resetAll, setReminder } = useStore();
  const { navigate } = useNav();
  const [reminderMsg, setReminderMsg] = useState<string | null>(null);

  const lv = LEVELS.find((l) => l.key === state.level) ?? LEVELS[0];
  const levelWords = VOCAB.filter((w) => w.level <= state.level);
  const levelPhraseIds = new Set(PHRASES.filter((p) => p.level <= state.level).map((p) => p.id));
  const levelWordIds = new Set(levelWords.map((w) => w.id));
  const due = dueIds(state);
  const dueWords = [...due].filter((id) => levelWordIds.has(id)).length;
  const duePhrases = [...due].filter((id) => levelPhraseIds.has(id)).length;
  const dueTotal = dueWords + duePhrases;

  const applyReminder = async (enabled: boolean, hour: number, minute: number) => {
    setReminder({ enabled, hour, minute });
    if (!notificationsSupported) {
      setReminderMsg('網頁版不會跳通知；裝到手機後就會每天準時提醒。');
      return;
    }
    if (!enabled) {
      await cancelDailyReminder();
      setReminderMsg(null);
      return;
    }
    const r = await scheduleDailyReminder(hour, minute);
    if (r === 'ok') setReminderMsg(`已設定：每天 ${pad(hour)}:${pad(minute)} 提醒你複習`);
    else if (r === 'denied') {
      setReminder({ enabled: false, hour, minute });
      setReminderMsg('沒有通知權限。請到手機「設定 → 通知」允許本 App 後再開啟。');
    } else setReminderMsg('設定提醒時發生問題，請稍後再試一次。');
  };
  const shiftTime = (delta: number) => {
    const total = (state.reminder.hour * 60 + state.reminder.minute + delta + 1440) % 1440;
    applyReminder(state.reminder.enabled, Math.floor(total / 60), total % 60);
  };

  const day = state.day;
  const finished = state.completedDays >= TOTAL_DAYS;
  const phase = phaseOf(day);
  const blocks = todayBlocks(state);
  const doneCount = blocks.filter(Boolean).length;
  const allDone = doneCount === 3;
  const doneToday = checkedInToday(state);
  const streak = displayStreak(state);
  const cat = CATEGORIES[(day - 1) % CATEGORIES.length];

  const missions: { icon: IconName; title: string; desc: string; go: () => void }[] = [
    {
      icon: 'albums-outline',
      title: '單字卡',
      desc: {
        1: `今天主題「${cat.label}」：看得懂意思就好，不用背拼法。`,
        2: `今天主題「${cat.label}」：新字 15 個＋把「再複習」的字看一輪。`,
        3: '只看「未熟記」的字，一個一個清掉。',
      }[phase],
      go: () => navigate('vocab', { vocabCategory: phase === 3 ? 'all' : cat.key, vocabMode: 'words' }),
    },
    {
      icon: 'headset-outline',
      title: '聽力 Part 2',
      desc: {
        1: '先聽、不看字，做 5 題。錯的重聽一次。',
        2: '做 5 題，練習 10 秒內決定答案。',
        3: 'Part 2 整組重做，目標答對 8 成。',
      }[phase],
      go: () => navigate('practice', { practiceSkill: 'listening', practiceMode: 'p2' }),
    },
    {
      icon: 'reader-outline',
      title: '閱讀 Part 5 / 7',
      desc: {
        1: 'Part 5 做 10 題：先看空格前後的字。',
        2: 'Part 5 做 5 題＋Part 7 讀 1 篇。',
        3: 'Part 7 讀 2 篇＋錯題重測。',
      }[phase],
      go: () => navigate('practice', { practiceSkill: 'reading', practiceMode: phase === 1 ? 'p5' : 'p7' }),
    },
  ];

  const confirmReset = () =>
    confirmAction('重設全部進度？', '單字熟記狀態、錯題本、打卡紀錄都會清除，無法復原。', '確定重設', resetAll);

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <ScreenTitle title="今日任務" subtitle={`嗨 Kai，今天的目標是 ${lv.short} 分`} showSearch />

      <UpdateBanner />

      <LevelSwitcher />

      {/* 深色主卡：天數＋進度＋三個數字 */}
      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <Text style={styles.heroDay}>
            {finished ? '完成 60 天' : `第 ${day} 天`}
            {!finished ? <Text style={styles.heroDayTotal}>  / {TOTAL_DAYS}</Text> : null}
          </Text>
          <View style={styles.heroPhase}>
            <Text style={styles.heroPhaseText}>{PHASE_LABEL[phase]}</Text>
          </View>
        </View>
        <View style={styles.heroTrack}>
          <View style={[styles.heroFill, { width: `${(state.completedDays / TOTAL_DAYS) * 100}%` }]} />
        </View>
        <View style={styles.metrics}>
          <Metric value={`${streak}`} label="連續天數" />
          <View style={styles.metricSep} />
          <Metric value={`${masteredCount}`} suffix={`/${levelWords.length}`} label="熟記單字" />
          <View style={styles.metricSep} />
          <Metric value={`${state.totalAnswered}`} label="已做題數" />
        </View>
      </View>

      {/* 今日待複習 */}
      <Pressable
        onPress={() => navigate('vocab', { vocabFilter: 'due', vocabMode: dueWords === 0 && duePhrases > 0 ? 'phrases' : 'words' })}
        accessibilityRole="button"
        style={({ pressed }) => [styles.dueRow, pressed && { opacity: 0.85 }]}
      >
        <IconBadge name="refresh-outline" tone={dueTotal > 0 ? 'blue' : 'neutral'} solid={dueTotal > 0} size={34} />
        <View style={{ flex: 1 }}>
          <Text style={styles.dueTitle}>今日待複習 {dueTotal} 個</Text>
          <Text style={styles.dueSub} numberOfLines={1}>
            {dueTotal > 0 ? `單字 ${dueWords}・片語 ${duePhrases}` : '目前沒有到期的字，記住的字會在 1、3、7、14 天後回來'}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
      </Pressable>

      <SectionLabel right={<Text style={styles.sectionMeta}>{doneCount} / 3 完成・各 20 分鐘</Text>}>今日 1 小時計畫</SectionLabel>
      <View style={styles.listCard}>
        {missions.map((m, i) => (
          <View key={m.title}>
            {i > 0 ? <View style={styles.rowDivider} /> : null}
            <View style={styles.missionRow}>
              <Pressable
                onPress={() => toggleBlock(i as 0 | 1 | 2)}
                hitSlop={10}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: blocks[i] }}
                style={[styles.check, blocks[i] && styles.checkOn]}
              >
                {blocks[i] ? <Ionicons name="checkmark" size={16} color="#fff" /> : null}
              </Pressable>
              <Pressable onPress={m.go} style={styles.missionBody} accessibilityRole="button">
                <View style={{ flex: 1 }}>
                  <Text style={[styles.missionTitle, blocks[i] && styles.missionDone]}>{m.title}</Text>
                  <Text style={styles.missionDesc}>{m.desc}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
              </Pressable>
            </View>
          </View>
        ))}
      </View>

      <Button
        label={finished ? '恭喜完成 60 天' : doneToday ? '今天已打卡' : '完成今日打卡'}
        tone="dark"
        icon={doneToday || finished ? 'checkmark-circle-outline' : 'ribbon-outline'}
        disabled={finished || doneToday || !allDone}
        onPress={checkIn}
      />
      <Text style={styles.hint}>
        {doneToday && !finished ? `做得好，明天進入第 ${day} 天。` : !finished && !allDone ? '三個任務都打勾後就能打卡。' : ' '}
      </Text>

      {/* 每日提醒 */}
      <Card style={{ marginTop: 8 }}>
        <View style={styles.remRow}>
          <IconBadge name="notifications-outline" size={34} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.remTitle}>每日複習提醒</Text>
            <Text style={styles.remSub}>
              {state.reminder.enabled ? `每天 ${pad(state.reminder.hour)}:${pad(state.reminder.minute)}` : '已關閉'}
            </Text>
          </View>
          <Pressable
            onPress={() => applyReminder(!state.reminder.enabled, state.reminder.hour, state.reminder.minute)}
            accessibilityRole="switch"
            accessibilityState={{ checked: state.reminder.enabled }}
            accessibilityLabel="每日複習提醒開關"
            style={[styles.switch, state.reminder.enabled && styles.switchOn]}
          >
            <View style={[styles.knob, state.reminder.enabled && styles.knobOn]} />
          </Pressable>
        </View>
        {state.reminder.enabled ? (
          <>
            <View style={styles.rowDividerFull} />
            <View style={styles.presetRow}>
              {PRESETS.map(([h, m]) => {
                const active = state.reminder.hour === h && state.reminder.minute === m;
                return (
                  <Pressable
                    key={`${h}:${m}`}
                    onPress={() => applyReminder(true, h, m)}
                    style={[styles.preset, active && styles.presetActive]}
                  >
                    <Text style={[styles.presetText, active && { color: colors.text, fontWeight: '700' }]}>
                      {pad(h)}:{pad(m)}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <View style={styles.stepRow}>
              <Pressable onPress={() => shiftTime(-15)} style={styles.stepBtn} accessibilityLabel="提早 15 分鐘">
                <Ionicons name="remove" size={18} color={colors.text} />
              </Pressable>
              <Text style={styles.stepTime}>
                {pad(state.reminder.hour)}:{pad(state.reminder.minute)}
              </Text>
              <Pressable onPress={() => shiftTime(15)} style={styles.stepBtn} accessibilityLabel="延後 15 分鐘">
                <Ionicons name="add" size={18} color={colors.text} />
              </Pressable>
              <Text style={styles.stepHint}>每次 15 分鐘</Text>
            </View>
          </>
        ) : null}
        {reminderMsg || (!notificationsSupported && state.reminder.enabled) ? (
          <Text style={styles.remMsg}>{reminderMsg ?? '網頁版不會跳通知；裝到手機後就會每天準時提醒。'}</Text>
        ) : null}
      </Card>

      <UpdateCard />

      <Pressable onPress={confirmReset} style={{ marginTop: 10, alignSelf: 'center', padding: 8 }}>
        <Text style={styles.reset}>重設全部進度</Text>
      </Pressable>
    </ScrollView>
  );
}

function Metric({ value, suffix, label }: { value: string; suffix?: string; label: string }) {
  return (
    <View style={styles.metric}>
      <Text style={styles.metricValue}>
        {value}
        {suffix ? <Text style={styles.metricSuffix}>{suffix}</Text> : null}
      </Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 36 },
  hero: { backgroundColor: colors.ink, borderRadius: 22, padding: 20, marginBottom: 12 },
  heroTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heroDay: { fontSize: 30, fontWeight: '700', color: '#fff', letterSpacing: -0.5 },
  heroDayTotal: { fontSize: 16, fontWeight: '500', color: '#A1A1AA' },
  heroPhase: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.10)' },
  heroPhaseText: { fontSize: 12.5, fontWeight: '600', color: '#E4E4E7' },
  heroTrack: { height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.12)', marginTop: 16, overflow: 'hidden' },
  heroFill: { height: 6, borderRadius: 3, backgroundColor: '#FFFFFF', minWidth: 6 },
  metrics: { flexDirection: 'row', alignItems: 'center', marginTop: 18 },
  metric: { flex: 1, alignItems: 'center' },
  metricSep: { width: 1, height: 28, backgroundColor: 'rgba(255,255,255,0.12)' },
  metricValue: { fontSize: 22, fontWeight: '700', color: '#fff' },
  metricSuffix: { fontSize: 13, fontWeight: '500', color: '#A1A1AA' },
  metricLabel: { fontSize: 12, color: '#A1A1AA', marginTop: 2 },
  dueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 22,
    ...shadow,
  },
  dueTitle: { fontSize: 15.5, fontWeight: '600', color: colors.text },
  dueSub: { fontSize: 12.5, color: colors.textSub, marginTop: 2 },
  sectionMeta: { fontSize: 12.5, color: colors.textMuted },
  listCard: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    marginBottom: 16,
    ...shadow,
  },
  rowDivider: { height: 1, backgroundColor: colors.divider, marginLeft: 40 },
  rowDividerFull: { height: 1, backgroundColor: colors.divider, marginVertical: 14 },
  missionRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14 },
  check: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  checkOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  missionBody: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  missionTitle: { fontSize: 16, fontWeight: '600', color: colors.text },
  missionDone: { color: colors.textMuted, textDecorationLine: 'line-through' },
  missionDesc: { fontSize: 13.5, lineHeight: 19, color: colors.textSub, marginTop: 2 },
  hint: { textAlign: 'center', fontSize: 12.5, color: colors.textMuted, marginTop: 8, marginBottom: 10 },
  remRow: { flexDirection: 'row', alignItems: 'center' },
  remTitle: { fontSize: 15.5, fontWeight: '600', color: colors.text },
  remSub: { fontSize: 13, color: colors.textSub, marginTop: 1 },
  switch: { width: 50, height: 30, borderRadius: 15, backgroundColor: '#E5E7EB', padding: 3, justifyContent: 'center' },
  switchOn: { backgroundColor: colors.primary },
  knob: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 2, shadowOffset: { width: 0, height: 1 } },
  knobOn: { alignSelf: 'flex-end' },
  presetRow: { flexDirection: 'row', gap: 6, backgroundColor: colors.track, borderRadius: 12, padding: 3 },
  preset: { flex: 1, alignItems: 'center', paddingVertical: 7, borderRadius: 9 },
  presetActive: { backgroundColor: colors.card, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, shadowOffset: { width: 0, height: 1 } },
  presetText: { fontSize: 13.5, fontWeight: '500', color: colors.textSub },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 14 },
  stepBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.slateSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepTime: { fontSize: 20, fontWeight: '700', color: colors.text, minWidth: 64, textAlign: 'center', fontVariant: ['tabular-nums'] },
  stepHint: { fontSize: 12, color: colors.textMuted },
  remMsg: { fontSize: 12.5, lineHeight: 18, color: colors.textSub, marginTop: 12 },
  reset: { fontSize: 13, color: colors.textMuted },
});
