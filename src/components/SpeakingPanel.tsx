import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { speak, speakSequence, stopSpeaking, type Speed } from '../audio';
import { forLevel } from '../data/levels';
import { SPEAKING, type SpeakLine } from '../data/speaking';
import { dateStr, useStore } from '../store';
import { colors, radius } from '../theme';
import { SpeechCheckPanel } from './SpeechCheckPanel';
import { Button, Card, Divider, IconBadge, LevelTag, ProgressBar, SpeedToggle } from './ui';

/** 口說跟讀：情境 → 550 簡單版（必看）→ 900 道地版（點開才看，避免畫面太滿） */
export function SpeakingPanel() {
  const { state, markSpoken, setProgress } = useStore();
  const [speed, setSpeed] = useState<Speed>('slow');
  const [showNatural, setShowNatural] = useState(false);

  const list = forLevel(SPEAKING, state.level);
  const key = `sp@${state.level}`;
  const index = Math.min(state.progress[key] ?? 0, list.length - 1);
  const item = list[index];
  const today = dateStr();
  const doneToday = state.spoken[item.id] === today;
  const doneCount = list.filter((s) => state.spoken[s.id]).length;

  const go = (n: number) => {
    stopSpeaking();
    setShowNatural(false);
    setProgress(key, Math.max(0, Math.min(n, list.length - 1)));
  };

  return (
    <View>
      <View style={styles.topRow}>
        <Text style={styles.count}>
          第 {index + 1} / {list.length} 句・已打卡 {doneCount}
        </Text>
        <SpeedToggle speed={speed} onChange={setSpeed} />
      </View>
      <View style={{ marginBottom: 14 }}>
        <ProgressBar value={list.length ? doneCount / list.length : 0} color={colors.ink} />
      </View>

      <Card>
        <View style={styles.sceneRow}>
          <IconBadge name="mic-outline" tone="blue" size={34} />
          <Text style={styles.scene}>{item.scene}</Text>
          <LevelTag level={item.level} />
        </View>
        <Text style={styles.situationText}>{item.situationZh}</Text>

        <Divider />
        <VersionBlock title="簡單好講版" line={item.simple} speed={speed} />

        <Divider />
        {showNatural ? (
          <VersionBlock title="道地進階版" line={item.natural} speed={speed} />
        ) : (
          <Pressable onPress={() => setShowNatural(true)} style={styles.reveal} accessibilityRole="button">
            <Text style={styles.revealText}>想更道地？看進階說法</Text>
            <Ionicons name="chevron-down" size={17} color={colors.primary} />
          </Pressable>
        )}

        <Divider />
        <View style={styles.tipRow}>
          <Ionicons name="bulb-outline" size={16} color={colors.textSub} style={{ marginTop: 2 }} />
          <Text style={styles.tip}>{item.tip}</Text>
        </View>
      </Card>

      <Button
        label={doneToday ? '今天已跟讀打卡' : '跟著唸完，打卡'}
        tone="dark"
        icon={doneToday ? 'checkmark-circle' : 'mic'}
        disabled={doneToday}
        onPress={() => markSpoken(item.id)}
        style={{ marginBottom: 6 }}
      />
      <Text style={styles.hint}>小撇步：先按「跟讀模式」，每段播完停一下，換你大聲唸出來。</Text>

      <View style={styles.navRow}>
        <Pressable onPress={() => go(index - 1)} disabled={index === 0} style={[styles.navBtn, index === 0 && { opacity: 0.35 }]}>
          <Ionicons name="chevron-back" size={18} color={colors.textSub} />
          <Text style={styles.navText}>上一句</Text>
        </Pressable>
        <Pressable
          onPress={() => go(index + 1)}
          disabled={index >= list.length - 1}
          style={[styles.navBtn, index >= list.length - 1 && { opacity: 0.35 }]}
        >
          <Text style={styles.navText}>下一句</Text>
          <Ionicons name="chevron-forward" size={18} color={colors.textSub} />
        </Pressable>
      </View>
    </View>
  );
}

function VersionBlock({ title, line, speed }: { title: string; line: SpeakLine; speed: Speed }) {
  const chunks = line.rhythm.split('/').map((c) => c.trim()).filter(Boolean);
  return (
    <View>
      <Text style={styles.versionTitle}>{title}</Text>
      <Text style={styles.en}>{line.en}</Text>
      <Text style={styles.zh}>{line.zh}</Text>
      <Text style={styles.rhythmLabel}>斷句節奏・點一段聽一段</Text>
      <View style={styles.chips}>
        {chunks.map((ch, i) => (
          <React.Fragment key={`${ch}-${i}`}>
            <Pressable onPress={() => speak(ch, speed)} style={styles.chip} accessibilityRole="button">
              <Text style={styles.chipText}>{ch}</Text>
            </Pressable>
            {i < chunks.length - 1 ? <Text style={styles.slash}>/</Text> : null}
          </React.Fragment>
        ))}
      </View>
      <View style={styles.btnRow}>
        <Button label="整句" icon="volume-high" tone="outline" small onPress={() => speak(line.en, speed)} style={{ flex: 1 }} />
        <Button
          label="跟讀模式"
          icon="repeat"
          tone="outline"
          small
          onPress={() => speakSequence(chunks, speed, 1600)}
          style={{ flex: 1 }}
        />
      </View>
      <View style={{ marginTop: 10 }}>
        <SpeechCheckPanel target={line.en} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  count: { fontSize: 13, color: colors.textSub, fontWeight: '600' },
  sceneRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  scene: { fontSize: 19, fontWeight: '700', color: colors.text, flex: 1 },
  situationText: { fontSize: 15, lineHeight: 23, color: colors.textSub, marginTop: 12 },
  versionTitle: { fontSize: 12.5, fontWeight: '600', color: colors.textMuted, marginBottom: 6 },
  en: { fontSize: 19, lineHeight: 27, fontWeight: '600', color: colors.text },
  zh: { fontSize: 14, lineHeight: 20, color: colors.textSub, marginTop: 2 },
  rhythmLabel: { fontSize: 12, fontWeight: '500', color: colors.textMuted, marginTop: 12, marginBottom: 6 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', rowGap: 6 },
  chip: {
    backgroundColor: colors.neutralTint,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  chipText: { fontSize: 14.5, fontWeight: '500', color: colors.text },
  slash: { fontSize: 15, color: colors.textMuted, marginHorizontal: 5 },
  btnRow: { flexDirection: 'row', gap: 8, marginTop: 10 },
  reveal: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  revealText: { fontSize: 14.5, fontWeight: '600', color: colors.primary },
  tipRow: { flexDirection: 'row', gap: 8 },
  tip: { fontSize: 14, lineHeight: 21, color: colors.textSub, flex: 1 },
  hint: { fontSize: 12.5, color: colors.textMuted, textAlign: 'center', marginBottom: 8 },
  navRow: { flexDirection: 'row', justifyContent: 'space-between' },
  navBtn: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 6 },
  navText: { fontSize: 14.5, fontWeight: '500', color: colors.textSub },
});
