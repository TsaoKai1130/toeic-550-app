import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { speak, stopSpeaking } from '../audio';
import { forLevel } from '../data/levels';
import { fillEn, fillZh, PATTERNS, type PatternFrame } from '../data/patterns';
import { dateStr, useStore } from '../store';
import { colors } from '../theme';
import { SpeechCheckPanel } from './SpeechCheckPanel';
import { Button, Card, Divider, IconBadge, LevelTag, ProgressBar } from './ui';

/** 把 {} 前後的字和中間換掉的字拆開，換掉的字用藍色 */
function Slot({ template, fill, style }: { template: string; fill: string; style: object }) {
  const [a, b] = template.split('{}');
  return (
    <Text style={style}>
      {a}
      <Text style={styles.slot}>{fill}</Text>
      {b}
    </Text>
  );
}

/** 換字練語感：一個句型框，點不同的字，整句和中文意思一起換 */
export function PatternPanel() {
  const { state, markPattern, setProgress } = useStore();
  const list = forLevel(PATTERNS, state.level);
  const key = `pt@${state.level}`;
  const index = Math.min(state.progress[key] ?? 0, list.length - 1);
  const frame = list[index];
  const today = dateStr();
  const doneToday = Object.values(state.patternDone).filter((d) => d === today).length;

  const go = (n: number) => {
    stopSpeaking();
    setProgress(key, Math.max(0, Math.min(n, list.length - 1)));
  };

  return (
    <View>
      <View style={styles.topRow}>
        <Text style={styles.count}>
          第 {index + 1} / {list.length} 句
        </Text>
        <Text style={styles.count} testID="pt-today">
          今天練了 {doneToday} 句
        </Text>
      </View>
      <View style={{ marginBottom: 14 }}>
        <ProgressBar value={list.length ? doneToday / list.length : 0} color={colors.ink} />
      </View>
      <PatternCard key={frame.id} frame={frame} onPracticed={() => markPattern(frame.id)} />
      <View style={styles.navRow}>
        <Pressable onPress={() => go(index - 1)} disabled={index === 0} style={[styles.navBtn, index === 0 && { opacity: 0.35 }]} accessibilityRole="button">
          <Ionicons name="chevron-back" size={18} color={colors.textSub} />
          <Text style={styles.navText}>上一句</Text>
        </Pressable>
        <Pressable
          onPress={() => go(index + 1)}
          disabled={index >= list.length - 1}
          style={[styles.navBtn, index >= list.length - 1 && { opacity: 0.35 }]}
          testID="pt-next"
          accessibilityRole="button"
        >
          <Text style={styles.navText}>下一句</Text>
          <Ionicons name="chevron-forward" size={18} color={colors.textSub} />
        </Pressable>
      </View>
    </View>
  );
}

function PatternCard({ frame, onPracticed }: { frame: PatternFrame; onPracticed: () => void }) {
  const [sel, setSel] = useState(0);
  const sentence = fillEn(frame, sel);

  const pick = (i: number) => {
    setSel(i);
    onPracticed();
    speak(fillEn(frame, i), 'normal');
  };

  return (
    <Card>
      <View style={styles.head}>
        <IconBadge name="swap-horizontal-outline" tone="blue" size={34} />
        <Text style={styles.title}>{frame.title}</Text>
        <LevelTag level={frame.level} />
      </View>

      <Slot template={frame.template} fill={frame.options[sel].en} style={styles.en} />
      <Slot template={frame.zhTemplate} fill={frame.options[sel].zh} style={styles.zh} />

      <Text style={styles.hint}>點下面的字，換換看</Text>
      <View style={styles.chips}>
        {frame.options.map((o, i) => (
          <Pressable
            key={o.en}
            onPress={() => pick(i)}
            testID={`pt-chip-${i}`}
            accessibilityRole="button"
            accessibilityState={{ selected: i === sel }}
            style={({ pressed }) => [styles.chip, i === sel && styles.chipOn, pressed && { opacity: 0.8 }]}
          >
            <Text style={[styles.chipEn, i === sel && { color: colors.primaryDark }]}>{o.en}</Text>
            <Text style={[styles.chipZh, i === sel && { color: colors.primary }]}>{o.zh}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.audioRow}>
        <Button label="正常發音" icon="volume-high" tone="outline" small onPress={() => speak(sentence, 'normal')} style={{ flex: 1 }} />
        <Button label="0.75x 慢速" icon="play-back" tone="outline" small onPress={() => speak(sentence, 'slow')} style={{ flex: 1 }} />
      </View>

      <Divider />
      <SpeechCheckPanel target={sentence} />

      <Divider />
      <View style={styles.tipRow}>
        <Ionicons name="bulb-outline" size={16} color={colors.textSub} style={{ marginTop: 2 }} />
        <Text style={styles.tip}>{frame.tip}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  count: { fontSize: 13, color: colors.textSub, fontWeight: '600' },
  head: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 },
  title: { flex: 1, fontSize: 15, fontWeight: '600', color: colors.textSub },
  en: { fontSize: 26, lineHeight: 35, fontWeight: '700', color: colors.text, letterSpacing: -0.3 },
  zh: { fontSize: 16, lineHeight: 24, color: colors.textSub, marginTop: 8 },
  slot: { color: colors.primary },
  hint: { fontSize: 12.5, fontWeight: '600', color: colors.textMuted, marginTop: 20, marginBottom: 10 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.card,
    minWidth: '47%',
    flexGrow: 1,
  },
  chipOn: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  chipEn: { fontSize: 15.5, fontWeight: '600', color: colors.text },
  chipZh: { fontSize: 12.5, color: colors.textSub, marginTop: 2 },
  audioRow: { flexDirection: 'row', gap: 10, marginTop: 18 },
  tipRow: { flexDirection: 'row', gap: 8 },
  tip: { flex: 1, fontSize: 14, lineHeight: 21, color: colors.textSub },
  navRow: { flexDirection: 'row', justifyContent: 'space-between' },
  navBtn: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 6 },
  navText: { fontSize: 14.5, fontWeight: '500', color: colors.textSub },
});
