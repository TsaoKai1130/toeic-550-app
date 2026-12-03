import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, TextInput, View, type TextStyle } from 'react-native';

import { speak, stopSpeaking } from '../audio';
import { forLevel } from '../data/levels';
import { WRITING, type TileTask, type WriteTask } from '../data/writing';
import { useStore } from '../store';
import { colors, radius } from '../theme';
import { Button, Card, Divider, LevelTag, ProgressBar, SpeakIcon } from './ui';

/** 依 id 產生固定的洗牌順序（確保不會剛好等於正確答案） */
function shuffleTiles(words: string[], seedStr: string): number[] {
  let seed = [...seedStr].reduce((a, ch) => a * 31 + ch.charCodeAt(0), 7) >>> 0;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
  const idx = words.map((_, i) => i);
  for (let attempt = 0; attempt < 10; attempt++) {
    for (let i = idx.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    if (idx.some((v, i) => v !== i)) break;
  }
  return idx;
}

const WEB_NO_OUTLINE = (Platform.OS === 'web' ? { outlineStyle: 'none' } : null) as unknown as TextStyle;

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();

export function WritingPanel() {
  const { state, setProgress } = useStore();
  const list = forLevel(WRITING, state.level);
  const key = `wr@${state.level}`;
  const index = Math.min(state.progress[key] ?? 0, list.length - 1);
  const task = list[index];
  const doneCount = list.filter((w) => state.writingDone[w.id]).length;

  const go = (n: number) => {
    stopSpeaking();
    setProgress(key, Math.max(0, Math.min(n, list.length - 1)));
  };

  return (
    <View>
      <View style={styles.topRow}>
        <Text style={styles.count}>
          第 {index + 1} / {list.length} 題・完成 {doneCount}
        </Text>
        <Text style={styles.lvHint}>{task.mode === 'tiles' ? '積木拼句' : task.level === 750 ? '實戰短寫' : '商務書信'}</Text>
      </View>
      <View style={{ marginBottom: 14 }}>
        <ProgressBar value={list.length ? doneCount / list.length : 0} color={colors.ink} />
      </View>

      {task.mode === 'tiles' ? <TileCard key={task.id} task={task} /> : <WriteCard key={task.id} task={task} />}

      <View style={styles.navRow}>
        <Pressable onPress={() => go(index - 1)} disabled={index === 0} style={[styles.navBtn, index === 0 && { opacity: 0.35 }]}>
          <Ionicons name="chevron-back" size={18} color={colors.textSub} />
          <Text style={styles.navText}>上一題</Text>
        </Pressable>
        <Pressable
          onPress={() => go(index + 1)}
          disabled={index >= list.length - 1}
          style={[styles.navBtn, index >= list.length - 1 && { opacity: 0.35 }]}
        >
          <Text style={styles.navText}>下一題</Text>
          <Ionicons name="chevron-forward" size={18} color={colors.textSub} />
        </Pressable>
      </View>
    </View>
  );
}

function TileCard({ task }: { task: TileTask }) {
  const { markWriting } = useStore();
  const words = useMemo(() => task.answer.split(' '), [task.answer]);
  const order = useMemo(() => shuffleTiles(words, task.id), [words, task.id]);
  const [picked, setPicked] = useState<number[]>([]);
  const [showAnswer, setShowAnswer] = useState(false);

  const complete = picked.length === words.length;
  const built = picked.map((i) => words[i]).join(' ');
  const correct = complete && norm(built) === norm(task.answer);

  const pick = (i: number) => {
    if (picked.includes(i) || correct) return;
    const next = [...picked, i];
    setPicked(next);
    if (next.length === words.length && norm(next.map((k) => words[k]).join(' ')) === norm(task.answer)) {
      markWriting(task.id);
      speak(task.answer, 'normal');
    }
  };
  const unpick = (pos: number) => {
    if (correct) return;
    setPicked((p) => p.filter((_, k) => k !== pos));
  };

  return (
    <Card>
      <Text style={styles.label}>把積木排成英文句子</Text>
      <Text style={styles.prompt}>{task.promptZh}</Text>

      <View style={[styles.answerArea, complete && (correct ? styles.answerOk : styles.answerBad)]}>
        {picked.length === 0 ? <Text style={styles.placeholder}>點下面的字，依序排進來…</Text> : null}
        {picked.map((i, pos) => (
          <Pressable key={`${i}-${pos}`} onPress={() => unpick(pos)} style={[styles.tile, styles.tilePicked]} accessibilityRole="button">
            <Text style={styles.tileText}>{words[i]}</Text>
          </Pressable>
        ))}
      </View>

      {correct ? null : (
      <View style={styles.bank}>
        {order.map((i) => {
          const used = picked.includes(i);
          return (
            <Pressable
              key={i}
              onPress={() => pick(i)}
              disabled={used}
              style={[styles.tile, used && styles.tileUsed]}
              accessibilityRole="button"
              accessibilityLabel={words[i]}
            >
              <Text style={[styles.tileText, used && { color: 'transparent' }]}>{words[i]}</Text>
            </Pressable>
          );
        })}
      </View>
      )}

      {complete ? (
        correct ? (
          <View style={styles.feedback}>
            <View style={styles.fbHead}>
              <Ionicons name="checkmark-circle" size={20} color={colors.success} />
              <Text style={[styles.fbTitle, { color: colors.successDark }]}>完全正確</Text>
              <SpeakIcon text={task.answer} size={32} />
            </View>
            <Text style={styles.fbEn}>{task.answer}</Text>
            <Text style={styles.fbTip}>{task.tip}</Text>
          </View>
        ) : (
          <View style={styles.feedback}>
            <View style={styles.fbHead}>
              <Ionicons name="close-circle" size={20} color={colors.danger} />
              <Text style={[styles.fbTitle, { color: colors.dangerDark }]}>順序還不對，點上面的字可以拿回來</Text>
            </View>
            <Text style={styles.fbTip}>{task.tip}</Text>
            {showAnswer ? (
              <View style={styles.fbHead}>
                <Text style={[styles.fbEn, { flex: 1 }]}>{task.answer}</Text>
                <SpeakIcon text={task.answer} size={32} />
              </View>
            ) : null}
          </View>
        )
      ) : null}

      <View style={styles.btnRow}>
        <Button label="重來" icon="refresh" tone="outline" small onPress={() => { setPicked([]); setShowAnswer(false); }} style={{ flex: 1 }} />
        {complete && !correct ? (
          <Button label="看答案" icon="eye" tone="ghost" small onPress={() => setShowAnswer(true)} style={{ flex: 1 }} />
        ) : null}
      </View>
    </Card>
  );
}

function WriteCard({ task }: { task: WriteTask }) {
  const { markWriting } = useStore();
  const [text, setText] = useState('');
  const [revealed, setRevealed] = useState(false);
  const lower = text.toLowerCase();
  const hits = task.keywords.map((k) => ({ k, ok: lower.includes(k.toLowerCase()) }));
  const hitCount = hits.filter((h) => h.ok).length;

  const reveal = () => {
    setRevealed(true);
    if (text.trim().length > 0) markWriting(task.id);
  };

  return (
    <Card>
      <View style={styles.writeHead}>
        <Text style={styles.writeTitle}>{task.title}</Text>
        <LevelTag level={task.level} />
      </View>
      <Text style={styles.prompt}>{task.promptZh}</Text>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="用英文寫 1–3 句就好，寫錯也沒關係…"
        placeholderTextColor={colors.textMuted}
        multiline
        autoCapitalize="sentences"
        autoCorrect={false}
        style={[styles.input, WEB_NO_OUTLINE]}
        accessibilityLabel="英文作答區"
      />
      <Text style={styles.wordCount}>{text.trim() ? text.trim().split(/\s+/).length : 0} 個字</Text>

      {!revealed ? (
        <Button label="看參考範文與必備關鍵字" icon="eye-outline" tone="dark" onPress={reveal} />
      ) : (
        <>
          <Divider />
          <View>
            <Text style={styles.kwTitle}>
              必備關鍵字 {text.trim() ? `・你用了 ${hitCount} / ${task.keywords.length}` : ''}
            </Text>
            <View style={styles.kwRow}>
              {hits.map((h) => (
                <View key={h.k} style={[styles.kw, text.trim() ? (h.ok ? styles.kwOk : styles.kwMiss) : null]}>
                  <Text style={[styles.kwText, text.trim() ? { color: h.ok ? colors.successDark : colors.dangerDark } : null]}>
                    {h.k}
                  </Text>
                </View>
              ))}
            </View>
          </View>
          <Divider />
          <Sample title="簡單版範文" en={task.sample550.en} zh={task.sample550.zh} />
          <Divider />
          <Sample title="道地進階版範文" en={task.sample900.en} zh={task.sample900.zh} />
          <Button label="再寫一次" icon="refresh" tone="outline" small onPress={() => { setText(''); setRevealed(false); }} style={{ marginTop: 12 }} />
        </>
      )}
    </Card>
  );
}

function Sample({ title, en, zh }: { title: string; en: string; zh: string }) {
  return (
    <View>
      <View style={styles.fbHead}>
        <Text style={styles.sampleTitle}>{title}</Text>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          <SpeakIcon text={en} speed="slow" size={30} />
          <SpeakIcon text={en} size={30} />
        </View>
      </View>
      <Text style={styles.fbEn}>{en}</Text>
      <Text style={styles.sampleZh}>{zh}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  count: { fontSize: 13, color: colors.textSub, fontWeight: '600' },
  lvHint: { fontSize: 13, color: colors.textSub, fontWeight: '600' },
  label: { fontSize: 12.5, fontWeight: '600', color: colors.textMuted },
  prompt: { fontSize: 19, lineHeight: 28, fontWeight: '600', color: colors.text, marginTop: 6 },
  answerArea: {
    minHeight: 64,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#D1D5DB',
    backgroundColor: colors.neutralTint,
    borderRadius: 14,
    padding: 10,
    marginTop: 14,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    alignItems: 'center',
  },
  answerOk: { borderStyle: 'solid', borderColor: colors.success, backgroundColor: colors.successSoft },
  answerBad: { borderStyle: 'solid', borderColor: colors.danger, backgroundColor: colors.dangerSoft },
  placeholder: { fontSize: 14, color: colors.textMuted, paddingHorizontal: 4 },
  bank: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  tile: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tilePicked: { borderColor: '#D1D5DB' },
  tileUsed: { backgroundColor: colors.slateSoft, borderColor: colors.slateSoft },
  tileText: { fontSize: 16, fontWeight: '500', color: colors.text },
  feedback: { borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 14, marginTop: 16 },
  fbHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  fbTitle: { fontSize: 15, fontWeight: '700', flex: 1 },
  fbEn: { fontSize: 17, lineHeight: 25, fontWeight: '600', color: colors.text, marginTop: 8 },
  fbTip: { fontSize: 14, lineHeight: 21, color: colors.textSub, marginTop: 6 },
  btnRow: { flexDirection: 'row', gap: 8, marginTop: 14 },
  writeHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  writeTitle: { fontSize: 13, fontWeight: '600', color: colors.textSub, flex: 1 },
  input: {
    minHeight: 110,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: 12,
    marginTop: 14,
    fontSize: 16,
    lineHeight: 23,
    color: colors.text,
    backgroundColor: colors.neutralTint,
    textAlignVertical: 'top',
  },
  wordCount: { fontSize: 12, color: colors.textMuted, textAlign: 'right', marginTop: 4, marginBottom: 10 },
  kwTitle: { fontSize: 12.5, fontWeight: '600', color: colors.textMuted },
  kwRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 8 },
  kw: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: radius.pill, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  kwOk: { backgroundColor: colors.successSoft, borderColor: colors.successLine },
  kwMiss: { backgroundColor: colors.dangerSoft, borderColor: colors.dangerLine },
  kwText: { fontSize: 13.5, fontWeight: '500', color: colors.text },
  sampleTitle: { fontSize: 12.5, fontWeight: '600', color: colors.textMuted, flex: 1 },
  sampleZh: { fontSize: 14, lineHeight: 21, color: colors.textSub, marginTop: 4 },
  navRow: { flexDirection: 'row', justifyContent: 'space-between' },
  navBtn: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 6 },
  navText: { fontSize: 14.5, fontWeight: '500', color: colors.textSub },
});
