import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { speakLines, stopSpeaking, type Speed } from '../audio';
import type { Dialogue } from '../data/listeningDialogues';
import type { Part6Passage } from '../data/part6';
import { colors, radius } from '../theme';

export const KEYS = ['A', 'B', 'C', 'D'];

/** Part 6 短文：[1]–[4] 變成可點的小方塊；作答後把答案填進去（綠＝對、紅＝錯） */
export function Part6Text({
  passage,
  active,
  picks,
  onChip,
  reveal,
}: {
  passage: Part6Passage;
  /** 目前在做第幾格（1–4） */
  active?: number;
  /** 第 n 格選了第幾個選項 */
  picks: Record<number, number>;
  onChip?: (n: number) => void;
  /** 模考：作答時不顯示對錯 */
  reveal?: boolean;
}) {
  const parts = passage.text.split(/(\[[1-4]\])/);
  return (
    <Text style={styles.p6Text} testID={`p6-text-${passage.id}`}>
      {parts.map((seg, i) => {
        const m = seg.match(/^\[([1-4])\]$/);
        if (!m) return <Text key={i}>{seg}</Text>;
        const n = Number(m[1]);
        const blank = passage.blanks[n - 1];
        const pick = picks[n];
        const filled = pick !== undefined;
        const ok = filled && pick === blank.answer;
        const show = reveal !== false;
        return (
          <Text
            key={i}
            onPress={onChip ? () => onChip(n) : undefined}
            accessibilityRole="button"
            testID={`p6-chip-${n}`}
            style={[
              styles.chip,
              active === n && styles.chipActive,
              filled && show && (ok ? styles.chipGood : styles.chipBad),
              filled && !show && styles.chipFilled,
            ]}
          >
            {filled ? ` ${passage.blanks[n - 1].options[pick]} ` : `  ${n}  `}
          </Text>
        );
      })}
    </Text>
  );
}

/** 對話播放器：A／B 用不同音高輪流念，可停止、可切 0.75x／1.0x */
export function DialoguePlayer({ dialogue }: { dialogue: Dialogue }) {
  const [speed, setSpeed] = useState<Speed>('normal');
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    stopSpeaking();
    setPlaying(false);
  }, [dialogue.id]);
  useEffect(() => () => stopSpeaking(), []);
  const play = () => {
    setPlaying(true);
    speakLines(
      dialogue.lines.map((l) => ({ text: l.en, pitch: l.s === 'A' ? 1.05 : 0.72 })),
      speed,
      500,
      () => setPlaying(false),
    );
  };
  const stop = () => {
    stopSpeaking();
    setPlaying(false);
  };
  return (
    <View style={styles.player}>
      <Pressable
        onPress={playing ? stop : play}
        accessibilityRole="button"
        accessibilityLabel={playing ? '停止播放' : '播放對話'}
        testID="dlg-play"
        style={({ pressed }) => [styles.playBtn, playing && { backgroundColor: colors.danger }, pressed && { opacity: 0.85 }]}
      >
        <Ionicons name={playing ? 'stop' : 'play'} size={20} color="#fff" />
      </Pressable>
      <View style={{ flex: 1 }}>
        <Text style={styles.playTitle}>{playing ? '播放中…' : '播放對話'}</Text>
        <Text style={styles.playSub}>{dialogue.part === 4 ? '一個人說話（廣播／留言）' : `${dialogue.lines.length} 句・兩人對話`}</Text>
      </View>
      <View style={styles.speedWrap}>
        {(['slow', 'normal'] as Speed[]).map((s) => (
          <Pressable
            key={s}
            onPress={() => setSpeed(s)}
            accessibilityRole="button"
            accessibilityState={{ selected: speed === s }}
            testID={`dlg-speed-${s}`}
            style={[styles.speedBtn, speed === s && styles.speedOn]}
          >
            <Text style={[styles.speedText, speed === s && { color: '#fff' }]}>{s === 'slow' ? '0.75x' : '1.0x'}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

/** 逐字稿＋中文 */
export function DialogueScript({ dialogue }: { dialogue: Dialogue }) {
  return (
    <View style={{ gap: 10 }}>
      {dialogue.lines.map((l, i) => (
        <View key={i} style={styles.line}>
          <View style={[styles.who, l.s === 'B' && { backgroundColor: colors.slateSoft }]}>
            <Text style={[styles.whoText, l.s === 'B' && { color: colors.textSub }]}>{dialogue.part === 4 ? '說' : l.s}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.lineEn}>{l.en}</Text>
            <Text style={styles.lineZh}>{l.zh}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  p6Text: { fontSize: 16, lineHeight: 30, color: colors.text },
  chip: { backgroundColor: colors.primarySoft, color: colors.primaryDark, fontWeight: '700', borderRadius: 6 },
  chipActive: { backgroundColor: colors.primary, color: '#fff' },
  chipGood: { backgroundColor: colors.successSoft, color: colors.successDark },
  chipBad: { backgroundColor: colors.dangerSoft, color: colors.dangerDark },
  chipFilled: { backgroundColor: colors.slateSoft, color: colors.text },
  player: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.card, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: 12 },
  playBtn: { width: 46, height: 46, borderRadius: 23, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  playTitle: { fontSize: 15, fontWeight: '700', color: colors.text },
  playSub: { fontSize: 12.5, color: colors.textSub, marginTop: 1 },
  speedWrap: { flexDirection: 'row', backgroundColor: colors.slateSoft, borderRadius: 999, padding: 3 },
  speedBtn: { paddingHorizontal: 9, height: 28, borderRadius: 14, justifyContent: 'center' },
  speedOn: { backgroundColor: colors.ink },
  speedText: { fontSize: 12.5, fontWeight: '700', color: colors.textSub },
  line: { flexDirection: 'row', gap: 10 },
  who: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  whoText: { fontSize: 12, fontWeight: '700', color: colors.primaryDark },
  lineEn: { fontSize: 15, lineHeight: 22, color: colors.text, fontWeight: '500' },
  lineZh: { fontSize: 13.5, lineHeight: 20, color: colors.textSub },
});
