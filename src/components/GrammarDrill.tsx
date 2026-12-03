import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { speak, stopSpeaking } from '../audio';
import { GRAMMAR } from '../data/grammar';
import {
  DRILL_KIND_LABEL,
  drillSentence,
  shuffledTiles,
  type BuildDrill,
  type ChoiceDrill,
  type GrammarDrill,
  type SpotDrill,
} from '../data/grammarDrills';
import { useStore } from '../store';
import { colors, radius } from '../theme';
import { Button, IconBadge, ProgressBar } from './ui';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

// ---------------- 單題卡（三種題型） ----------------

/** 一題刷題卡：作答後呼叫 onAnswered(對/錯)，並顯示正解＋白話提示 */
export function DrillCard({ drill, onAnswered }: { drill: GrammarDrill; onAnswered: (correct: boolean) => void }) {
  const [result, setResult] = useState<boolean | null>(null);
  const done = (ok: boolean) => {
    if (result !== null) return;
    setResult(ok);
    onAnswered(ok);
  };
  return (
    <View>
      {drill.kind === 'choice' ? <ChoiceBody d={drill} locked={result !== null} onDone={done} /> : null}
      {drill.kind === 'spot_error' ? <SpotBody d={drill} locked={result !== null} onDone={done} /> : null}
      {drill.kind === 'build' ? <BuildBody d={drill} locked={result !== null} onDone={done} /> : null}
      {result !== null ? <DrillFeedback drill={drill} ok={result} /> : null}
    </View>
  );
}

function ChoiceBody({ d, locked, onDone }: { d: ChoiceDrill; locked: boolean; onDone: (ok: boolean) => void }) {
  const [pick, setPick] = useState<number | null>(null);
  const [before, after] = d.stem.split('_____');
  return (
    <View>
      <Text style={styles.stem}>
        {before}
        <Text style={pick === null ? styles.blank : pick === d.answer ? styles.blankGood : styles.blankBad}>
          {pick === null ? '_____' : d.options[pick]}
        </Text>
        {after}
      </Text>
      <View style={{ gap: 8, marginTop: 16 }}>
        {d.options.map((o, i) => {
          const good = locked && i === d.answer;
          const bad = locked && i === pick && i !== d.answer;
          return (
            <Pressable
              key={o}
              disabled={locked}
              onPress={() => {
                setPick(i);
                onDone(i === d.answer);
              }}
              accessibilityRole="button"
              testID={`drill-opt-${i}`}
              style={({ pressed }) => [styles.opt, good && styles.optGood, bad && styles.optBad, locked && !good && !bad && { opacity: 0.5 }, pressed && { backgroundColor: colors.neutralTint }]}
            >
              <Text style={[styles.optKey, good && { color: colors.successDark }, bad && { color: colors.dangerDark }]}>{LETTERS[i]}</Text>
              <Text style={[styles.optText, good && { color: colors.successDark }, bad && { color: colors.dangerDark }]}>{o}</Text>
              {good ? <Ionicons name="checkmark" size={18} color={colors.success} /> : null}
              {bad ? <Ionicons name="close" size={18} color={colors.danger} /> : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function SpotBody({ d, locked, onDone }: { d: SpotDrill; locked: boolean; onDone: (ok: boolean) => void }) {
  const [pick, setPick] = useState<number | null>(null);
  return (
    <View>
      <Text style={styles.ask}>哪一段有錯？點它</Text>
      <View style={styles.segWrap}>
        {d.segments.map((seg, i) => {
          const isWrong = i === d.wrong;
          const good = locked && isWrong && pick === i;
          const missed = locked && isWrong && pick !== i;
          const bad = locked && pick === i && !isWrong;
          return (
            <Pressable
              key={i}
              disabled={locked}
              onPress={() => {
                setPick(i);
                onDone(i === d.wrong);
              }}
              accessibilityRole="button"
              testID={`spot-seg-${i}`}
              style={({ pressed }) => [
                styles.seg,
                (good || missed) && styles.segWrongShown,
                bad && styles.segBad,
                locked && !isWrong && !bad && { opacity: 0.55 },
                pressed && { backgroundColor: colors.primarySoft },
              ]}
            >
              <Text style={[styles.segText, (good || missed) && styles.segTextStrike]}>{seg}</Text>
            </Pressable>
          );
        })}
      </View>
      {locked ? (
        <View style={styles.fixRow}>
          <Text style={styles.fixFrom}>{d.segments[d.wrong]}</Text>
          <Ionicons name="arrow-forward" size={16} color={colors.textMuted} />
          <Text style={styles.fixTo}>{d.fix}</Text>
        </View>
      ) : null}
    </View>
  );
}

function BuildBody({ d, locked, onDone }: { d: BuildDrill; locked: boolean; onDone: (ok: boolean) => void }) {
  const order = useMemo(() => shuffledTiles(d), [d]);
  const [placed, setPlaced] = useState<number[]>([]);
  const target = d.tiles.join(' ');
  const built = placed.map((i) => d.tiles[i]).join(' ');
  const full = placed.length === d.tiles.length;
  const ok = built === target;
  return (
    <View>
      <Text style={styles.zhPrompt}>{d.zh}</Text>
      <Text style={styles.ask}>依序點詞塊，組成英文句子</Text>
      <View style={[styles.answerBox, locked && (ok ? styles.answerGood : styles.answerBad)]} testID="build-answer">
        {placed.length === 0 ? <Text style={styles.answerHint}>點下面的詞塊放到這裡</Text> : null}
        {placed.map((ti, k) => (
          <Pressable
            key={`${ti}-${k}`}
            disabled={locked}
            onPress={() => setPlaced((p) => p.filter((_, j) => j !== k))}
            accessibilityRole="button"
            accessibilityLabel={`拿回 ${d.tiles[ti]}`}
            style={[styles.tile, styles.tilePlaced]}
          >
            <Text style={styles.tileText}>{d.tiles[ti]}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.pool}>
        {order.map((ti) => {
          const used = placed.includes(ti);
          return (
            <Pressable
              key={ti}
              disabled={locked || used}
              onPress={() => setPlaced((p) => [...p, ti])}
              accessibilityRole="button"
              testID={`build-tile-${ti}`}
              style={({ pressed }) => [styles.tile, used && styles.tileUsed, pressed && { backgroundColor: colors.primarySoft }]}
            >
              <Text style={[styles.tileText, used && { color: 'transparent' }]}>{d.tiles[ti]}</Text>
            </Pressable>
          );
        })}
      </View>
      {!locked ? (
        <View style={styles.buildBtns}>
          <Button label="重排" icon="refresh" tone="outline" small onPress={() => setPlaced([])} disabled={placed.length === 0} testID="build-reset" style={{ flex: 1 }} />
          <Button label="檢查答案" tone="dark" small onPress={() => onDone(ok)} disabled={!full} testID="build-check" style={{ flex: 2 }} />
        </View>
      ) : null}
    </View>
  );
}

function DrillFeedback({ drill, ok }: { drill: GrammarDrill; ok: boolean }) {
  const sentence = drillSentence(drill);
  return (
    <View style={[styles.feedback, ok ? styles.feedbackGood : styles.feedbackBad]} testID="drill-feedback">
      <View style={styles.feedbackHead}>
        <Ionicons name={ok ? 'checkmark-circle' : 'close-circle'} size={20} color={ok ? colors.success : colors.danger} />
        <Text style={[styles.feedbackTitle, { color: ok ? colors.successDark : colors.dangerDark }]}>{ok ? '答對了' : '答錯了，等一下會再考一次'}</Text>
      </View>
      <View style={styles.sentenceRow}>
        <Text style={styles.sentence}>{sentence}</Text>
        <Pressable onPress={() => speak(sentence)} hitSlop={8} accessibilityRole="button" accessibilityLabel="播放句子">
          <Ionicons name="volume-medium-outline" size={20} color={colors.primary} />
        </Pressable>
      </View>
      {drill.kind !== 'build' ? <Text style={styles.sentenceZh}>{drill.zh}</Text> : null}
      <View style={styles.tipRow}>
        <Ionicons name="key-outline" size={14} color={colors.primary} />
        <Text style={styles.tip}>{drill.tip}</Text>
      </View>
    </View>
  );
}

// ---------------- 刷題流程（連擊＋錯題原地再考） ----------------

interface QItem {
  drill: GrammarDrill;
  retry: boolean;
  key: string;
}

export function DrillSession({
  title,
  items,
  lessonId,
  weakMode,
  onExit,
  onNextLesson,
}: {
  title: string;
  items: GrammarDrill[];
  /** 單課刷題：刷完會記成績 */
  lessonId?: string;
  /** 弱點特訓：第一次就答對會從錯題本移除 */
  weakMode?: boolean;
  onExit: () => void;
  onNextLesson?: () => void;
}) {
  const insets = useSafeAreaInsets();
  const { recordAnswer, finishDrill } = useStore();
  const [round, setRound] = useState(0);
  const [queue, setQueue] = useState<QItem[]>(() => items.map((d) => ({ drill: d, retry: false, key: `${d.id}#0` })));
  const [idx, setIdx] = useState(0);
  const [answered, setAnswered] = useState<boolean | null>(null);
  const [firstTry, setFirstTry] = useState<Record<string, boolean>>({});
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [retries, setRetries] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => () => stopSpeaking(), []);

  const restart = () => {
    stopSpeaking();
    setRound((r) => r + 1);
    setQueue(items.map((d) => ({ drill: d, retry: false, key: `${d.id}#${round + 1}` })));
    setIdx(0);
    setAnswered(null);
    setFirstTry({});
    setCombo(0);
    setMaxCombo(0);
    setRetries(0);
    setFinished(false);
  };

  const cur = queue[idx];
  const onAnswered = (ok: boolean) => {
    setAnswered(ok);
    const d = cur.drill;
    if (!cur.retry) {
      setFirstTry((f) => ({ ...f, [d.id]: ok }));
      recordAnswer('gd', d.id, ok, weakMode && ok, d.lessonId);
    }
    if (ok) {
      setCombo((c) => {
        const n = c + 1;
        setMaxCombo((m) => Math.max(m, n));
        return n;
      });
    } else {
      setCombo(0);
      const tries = queue.filter((q) => q.drill.id === d.id).length;
      if (tries < 3) {
        setQueue((q) => [...q, { drill: d, retry: true, key: `${d.id}#r${q.length}` }]);
        setRetries((r) => r + 1);
      }
    }
  };

  const next = () => {
    stopSpeaking();
    if (idx + 1 >= queue.length) {
      const firstOk = items.filter((d) => firstTry[d.id]).length;
      if (lessonId) finishDrill(lessonId, firstOk, items.length);
      setFinished(true);
    } else {
      setIdx(idx + 1);
      setAnswered(null);
    }
  };

  const firstOk = items.filter((d) => firstTry[d.id]).length;
  const doneCount = finished ? queue.length : idx + (answered !== null ? 1 : 0);

  return (
    <View style={styles.flow}>
      <View style={styles.top}>
        <Pressable onPress={onExit} hitSlop={10} accessibilityRole="button" accessibilityLabel="結束刷題" testID="drill-close" style={styles.closeBtn}>
          <Ionicons name="close" size={24} color={colors.textSub} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <ProgressBar value={queue.length ? doneCount / queue.length : 0} color={colors.ink} />
        </View>
        <Text style={styles.count} testID="drill-count">
          {Math.min(doneCount, queue.length)} / {queue.length}
        </Text>
      </View>
      <View style={styles.titleRow}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <View style={[styles.combo, combo >= 2 && styles.comboHot]} testID="drill-combo">
          <Ionicons name="flame" size={13} color={combo >= 2 ? '#fff' : colors.textMuted} />
          <Text style={[styles.comboText, combo >= 2 && { color: '#fff' }]}>連擊 {combo}</Text>
        </View>
      </View>

      {finished ? (
        <ScrollView contentContainerStyle={styles.body}>
          <View style={{ alignItems: 'center', marginTop: 12 }}>
            <IconBadge name={firstOk === items.length ? 'trophy-outline' : 'barbell-outline'} tone="dark" solid size={64} />
            <Text style={styles.doneTitle}>刷完了</Text>
            <Text style={styles.doneSub}>錯的題都已經重考到答對</Text>
          </View>
          <View style={styles.statRow}>
            <Stat label="一次就對" value={`${firstOk}/${items.length}`} />
            <Stat label="最高連擊" value={String(maxCombo)} />
            <Stat label="錯題重考" value={String(retries)} />
          </View>
          {firstOk < items.length ? <Text style={styles.doneNote}>第一次答錯的 {items.length - firstOk} 題已收進錯題本</Text> : null}
        </ScrollView>
      ) : (
        <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled" testID="drill-body">
          <View style={styles.kindRow}>
            <Text style={styles.kind}>{DRILL_KIND_LABEL[cur.drill.kind]}</Text>
            {cur.retry ? (
              <View style={styles.retryTag} testID="drill-retry-tag">
                <Ionicons name="refresh" size={12} color={colors.dangerDark} />
                <Text style={styles.retryText}>錯題重考</Text>
              </View>
            ) : null}
            {weakMode ? <Text style={styles.lessonHint}>第 {GRAMMAR.findIndex((g) => g.id === cur.drill.lessonId) + 1} 課</Text> : null}
          </View>
          <DrillCard key={cur.key} drill={cur.drill} onAnswered={onAnswered} />
        </ScrollView>
      )}

      <View style={[styles.bottom, { paddingBottom: Math.max(insets.bottom, 16) + 8 }]}>
        {finished ? (
          <View style={{ gap: 10 }}>
            {onNextLesson ? <Button label="刷下一課" icon="arrow-forward" tone="dark" onPress={onNextLesson} testID="drill-next-lesson" style={styles.bigBtn} /> : null}
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <Button label="再刷一輪" icon="refresh" tone="outline" onPress={restart} testID="drill-again" style={[styles.bigBtn, { flex: 1 }]} />
              <Button label="回文法列表" tone="outline" onPress={onExit} testID="drill-done-list" style={[styles.bigBtn, { flex: 1 }]} />
            </View>
          </View>
        ) : (
          <Button
            label={idx + 1 >= queue.length && answered !== null ? '看成績' : '下一題'}
            tone="dark"
            disabled={answered === null}
            onPress={next}
            testID="drill-next"
            style={styles.bigBtn}
          />
        )}
      </View>
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flow: { flex: 1, backgroundColor: colors.bg },
  top: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingTop: 14 },
  closeBtn: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center', marginLeft: -4 },
  count: { fontSize: 13, fontWeight: '600', color: colors.textSub, minWidth: 44, textAlign: 'right', fontVariant: ['tabular-nums'] },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 10, gap: 10 },
  title: { fontSize: 13, color: colors.textMuted, flexShrink: 1 },
  combo: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, height: 26, borderRadius: 13, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  comboHot: { backgroundColor: colors.primary, borderColor: colors.primary },
  comboText: { fontSize: 12.5, fontWeight: '700', color: colors.textSub, fontVariant: ['tabular-nums'] },
  body: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 24 },
  bottom: { paddingHorizontal: 20, paddingTop: 10 },
  bigBtn: { minHeight: 52 },
  kindRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  kind: { fontSize: 12.5, fontWeight: '700', color: colors.text, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3, overflow: 'hidden' },
  retryTag: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.dangerSoft, borderRadius: 999, paddingHorizontal: 9, paddingVertical: 3 },
  retryText: { fontSize: 12.5, fontWeight: '700', color: colors.dangerDark },
  lessonHint: { fontSize: 12.5, color: colors.textMuted },
  stem: { fontSize: 21, lineHeight: 31, fontWeight: '600', color: colors.text },
  blank: { color: colors.textMuted },
  blankGood: { color: colors.successDark, textDecorationLine: 'underline' },
  blankBad: { color: colors.dangerDark, textDecorationLine: 'line-through' },
  opt: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 50, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card, paddingHorizontal: 14 },
  optGood: { borderColor: colors.successLine, backgroundColor: colors.successSoft },
  optBad: { borderColor: colors.dangerLine, backgroundColor: colors.dangerSoft },
  optKey: { fontSize: 13, fontWeight: '700', color: colors.textMuted, width: 14 },
  optText: { flex: 1, fontSize: 16.5, color: colors.text, fontWeight: '500' },
  ask: { fontSize: 13, fontWeight: '600', color: colors.textMuted, marginBottom: 10 },
  segWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  seg: { borderRadius: 10, borderWidth: 1, borderColor: colors.border, borderBottomWidth: 2, borderBottomColor: colors.primaryLine, backgroundColor: colors.card, paddingHorizontal: 12, paddingVertical: 9 },
  segWrongShown: { borderColor: colors.dangerLine, borderBottomColor: colors.danger, backgroundColor: colors.dangerSoft },
  segBad: { borderColor: colors.border, borderBottomColor: colors.textMuted, backgroundColor: colors.slateSoft },
  segText: { fontSize: 18, fontWeight: '600', color: colors.text },
  segTextStrike: { color: colors.dangerDark, textDecorationLine: 'line-through' },
  fixRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  fixFrom: { fontSize: 15, color: colors.dangerDark, textDecorationLine: 'line-through' },
  fixTo: { fontSize: 16, fontWeight: '700', color: colors.successDark },
  zhPrompt: { fontSize: 19, lineHeight: 27, fontWeight: '600', color: colors.text, marginBottom: 12 },
  answerBox: { minHeight: 62, borderRadius: 14, borderWidth: 1.5, borderStyle: 'dashed', borderColor: colors.border, backgroundColor: colors.card, padding: 8, flexDirection: 'row', flexWrap: 'wrap', gap: 6, alignItems: 'center' },
  answerGood: { borderStyle: 'solid', borderColor: colors.successLine, backgroundColor: colors.successSoft },
  answerBad: { borderStyle: 'solid', borderColor: colors.dangerLine, backgroundColor: colors.dangerSoft },
  answerHint: { fontSize: 13.5, color: colors.textMuted, paddingHorizontal: 6 },
  pool: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  tile: { borderRadius: 10, borderWidth: 1, borderColor: colors.border, borderBottomWidth: 2, backgroundColor: colors.card, paddingHorizontal: 12, paddingVertical: 9 },
  tilePlaced: { borderColor: colors.primaryLine, backgroundColor: colors.primarySoft },
  tileUsed: { backgroundColor: colors.slateSoft, borderColor: colors.slateSoft },
  tileText: { fontSize: 16.5, fontWeight: '600', color: colors.text },
  buildBtns: { flexDirection: 'row', gap: 10, marginTop: 16 },
  feedback: { marginTop: 16, borderRadius: radius.md, borderWidth: 1, padding: 14, backgroundColor: colors.card },
  feedbackGood: { borderColor: colors.successLine },
  feedbackBad: { borderColor: colors.dangerLine },
  feedbackHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  feedbackTitle: { fontSize: 15, fontWeight: '700' },
  sentenceRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginTop: 8 },
  sentence: { flex: 1, fontSize: 16, lineHeight: 23, fontWeight: '600', color: colors.text },
  sentenceZh: { fontSize: 14, lineHeight: 21, color: colors.textSub, marginTop: 2 },
  tipRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 },
  tip: { flex: 1, fontSize: 14, color: colors.primaryDark, fontWeight: '600' },
  doneTitle: { fontSize: 28, fontWeight: '700', color: colors.text, marginTop: 16 },
  doneSub: { fontSize: 14.5, color: colors.textSub, marginTop: 4 },
  statRow: { flexDirection: 'row', gap: 10, marginTop: 24 },
  stat: { flex: 1, alignItems: 'center', backgroundColor: colors.card, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, paddingVertical: 14 },
  statValue: { fontSize: 22, fontWeight: '700', color: colors.text, fontVariant: ['tabular-nums'] },
  statLabel: { fontSize: 12.5, color: colors.textSub, marginTop: 2 },
  doneNote: { fontSize: 13.5, color: colors.textSub, textAlign: 'center', marginTop: 16 },
});
