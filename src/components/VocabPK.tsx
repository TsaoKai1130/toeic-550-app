import { Ionicons } from '@expo/vector-icons';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { speak, stopSpeaking } from '../audio';
import { useNav } from '../nav';
import { useStore } from '../store';
import { colors, radius, shadow } from '../theme';
import { AI_PROFILES, aiTurn, makeChoices, pickRound, PK_ROUNDS, PK_SECONDS, pkPoints, type AiProfile, type QuizItem } from '../utils/vocabQuiz';
import { ALL_QUIZ_ITEMS, WORD_QUIZ_ITEMS } from '../vocabBank';
import { Button, Card, IconBadge } from './ui';

const KEYS = ['A', 'B', 'C', 'D'];
const LIMIT = PK_SECONDS * 1000;
/** 兩邊都作答後，停留多久再換下一題 */
const REVEAL_MS = 1300;

interface PkQ {
  item: QuizItem;
  choices: QuizItem[];
}

type AiStatus = { kind: 'thinking' } | { kind: 'right'; pts: number } | { kind: 'wrong' };

interface MatchResult {
  you: number;
  ai: number;
  maxStreak: number;
  missed: QuizItem[];
  correct: number;
}

export function VocabPK() {
  const { recordAnswer, missWord } = useStore();
  const { tab } = useNav();
  const [profile, setProfile] = useState<AiProfile>(AI_PROFILES[0]);
  const [phase, setPhase] = useState<'lobby' | 'play' | 'done'>('lobby');

  // 對戰中狀態
  const [qs, setQs] = useState<PkQ[]>([]);
  const [qi, setQi] = useState(0);
  const [left, setLeft] = useState(LIMIT);
  const [you, setYou] = useState(0);
  const [ai, setAi] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [youGain, setYouGain] = useState<number | null>(null);
  const [aiStatus, setAiStatus] = useState<AiStatus>({ kind: 'thinking' });
  const [result, setResult] = useState<MatchResult | null>(null);

  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const ticker = useRef<ReturnType<typeof setInterval> | null>(null);
  const startAt = useRef(0);
  const youDone = useRef(false);
  const aiDone = useRef(false);
  const stats = useRef({ streak: 0, maxStreak: 0, missed: [] as QuizItem[], correct: 0, you: 0, ai: 0 });

  const clearAll = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (ticker.current) clearInterval(ticker.current);
    ticker.current = null;
  }, []);

  // 離開畫面、切換模式時：清掉所有計時器
  useEffect(
    () => () => {
      clearAll();
      stopSpeaking();
    },
    [clearAll],
  );
  // 切到別的分頁：中止對戰，回到開始畫面
  useEffect(() => {
    if (tab !== 'vocab' && phase === 'play') {
      clearAll();
      stopSpeaking();
      setPhase('lobby');
    }
  }, [tab, phase, clearAll]);

  const later = (ms: number, fn: () => void) => {
    timers.current.push(setTimeout(fn, ms));
  };

  const finishMatch = () => {
    clearAll();
    const s = stats.current;
    setResult({ you: s.you, ai: s.ai, maxStreak: s.maxStreak, missed: s.missed, correct: s.correct });
    setPhase('done');
  };

  const maybeAdvance = (list: PkQ[], index: number) => {
    if (!youDone.current || !aiDone.current) return;
    if (ticker.current) clearInterval(ticker.current);
    ticker.current = null;
    later(REVEAL_MS, () => {
      if (index + 1 >= list.length) finishMatch();
      else startQuestion(list, index + 1);
    });
  };

  const youMiss = (item: QuizItem) => {
    const s = stats.current;
    s.streak = 0;
    if (!s.missed.find((m) => m.id === item.id)) s.missed.push(item);
    missWord(item.id);
  };

  const startQuestion = (list: PkQ[], index: number) => {
    clearAll();
    const q = list[index];
    setQi(index);
    setPicked(null);
    setYouGain(null);
    setAiStatus({ kind: 'thinking' });
    setLeft(LIMIT);
    youDone.current = false;
    aiDone.current = false;
    startAt.current = Date.now();
    speak(q.item.en);

    ticker.current = setInterval(() => {
      const remain = Math.max(0, LIMIT - (Date.now() - startAt.current));
      setLeft(remain);
      if (remain <= 0) {
        if (ticker.current) clearInterval(ticker.current);
        ticker.current = null;
        if (!youDone.current) {
          youDone.current = true;
          setPicked('timeout');
          setYouGain(0);
          youMiss(q.item);
        }
        aiDone.current = true;
        maybeAdvance(list, index);
      }
    }, 100);

    const turn = aiTurn(profile);
    later(turn.delayMs, () => {
      if (aiDone.current) return;
      aiDone.current = true;
      if (turn.correct) {
        const pts = pkPoints(LIMIT - turn.delayMs);
        stats.current.ai += pts;
        setAi(stats.current.ai);
        setAiStatus({ kind: 'right', pts });
      } else setAiStatus({ kind: 'wrong' });
      maybeAdvance(list, index);
    });
  };

  const start = () => {
    clearAll();
    const pool = WORD_QUIZ_ITEMS.filter((w) => w.level <= profile.level);
    const items = pickRound(pool, profile.level, PK_ROUNDS);
    const list = items.map((item) => ({ item, choices: makeChoices(item, ALL_QUIZ_ITEMS.filter((x) => x.kind === 'word'), 'zh') }));
    stats.current = { streak: 0, maxStreak: 0, missed: [], correct: 0, you: 0, ai: 0 };
    setYou(0);
    setAi(0);
    setQs(list);
    setResult(null);
    setPhase('play');
    startQuestion(list, 0);
  };

  const pick = (key: string) => {
    if (youDone.current || phase !== 'play') return;
    const q = qs[qi];
    youDone.current = true;
    setPicked(key);
    const ok = q.choices[KEYS.indexOf(key)].id === q.item.id;
    const s = stats.current;
    if (ok) {
      const pts = pkPoints(LIMIT - (Date.now() - startAt.current));
      s.you += pts;
      s.correct += 1;
      s.streak += 1;
      s.maxStreak = Math.max(s.maxStreak, s.streak);
      setYou(s.you);
      setYouGain(pts);
      recordAnswer('vw', q.item.id, true);
    } else {
      setYouGain(0);
      youMiss(q.item);
    }
    maybeAdvance(qs, qi);
  };

  // ---------------- 開始畫面 ----------------
  if (phase === 'lobby') {
    return (
      <View>
        <Card>
          <View style={styles.lobbyHead}>
            <IconBadge name="flash-outline" tone="blue" size={40} />
            <View style={{ flex: 1 }}>
              <Text style={styles.lobbyTitle}>7 秒限時搶答</Text>
              <Text style={styles.lobbySub}>跟電腦對手比誰又快又準</Text>
            </View>
          </View>
          <View style={styles.rules}>
            <Rule icon="list-outline" text={`共 ${PK_ROUNDS} 題，看英文選中文`} />
            <Rule icon="timer-outline" text={`每題 ${PK_SECONDS} 秒，時間到算答錯`} />
            <Rule icon="speedometer-outline" text="越快答對分數越高，每題最高 +100" />
            <Rule icon="bookmark-outline" text="答錯的字會自動收進錯題本" />
          </View>
        </Card>
        <Text style={styles.label}>選對手</Text>
        {AI_PROFILES.map((p) => {
          const active = p.level === profile.level;
          return (
            <Pressable
              key={p.level}
              testID={`pk-ai-${p.level}`}
              onPress={() => setProfile(p)}
              accessibilityRole="radio"
              accessibilityState={{ selected: active }}
              style={[styles.aiRow, active && styles.aiRowActive]}
            >
              <View style={[styles.radio, active && styles.radioOn]}>{active ? <View style={styles.radioDot} /> : null}</View>
              <View style={{ flex: 1 }}>
                <Text style={styles.aiName}>{p.name}</Text>
                <Text style={styles.aiMeta}>
                  約 {(p.minMs / 1000).toFixed(1)}–{(p.maxMs / 1000).toFixed(1)} 秒作答・答對率約 {Math.round(p.accuracy * 100)}%
                </Text>
              </View>
            </Pressable>
          );
        })}
        <Button label="開始對戰" icon="flash" tone="dark" onPress={start} style={{ marginTop: 6 }} testID="pk-start" />
      </View>
    );
  }

  // ---------------- 結算畫面 ----------------
  if (phase === 'done' && result) {
    const outcome = result.you > result.ai ? '你贏了' : result.you < result.ai ? '這局輸了' : '平手';
    return (
      <View>
        <Card style={{ alignItems: 'center', paddingVertical: 24 }}>
          <IconBadge name={result.you > result.ai ? 'trophy-outline' : result.you < result.ai ? 'barbell-outline' : 'git-compare-outline'} tone="blue" size={52} />
          <Text style={styles.outcome}>{outcome}</Text>
          <View style={styles.finalRow}>
            <View style={styles.finalCol}>
              <Text style={styles.finalLabel}>你</Text>
              <Text style={[styles.finalScore, result.you >= result.ai && { color: colors.primary }]}>{result.you}</Text>
            </View>
            <Text style={styles.vs}>VS</Text>
            <View style={styles.finalCol}>
              <Text style={styles.finalLabel}>{profile.name}</Text>
              <Text style={styles.finalScore}>{result.ai}</Text>
            </View>
          </View>
          <Text style={styles.lobbySub}>
            答對 {result.correct} / {PK_ROUNDS}　最高連對 {result.maxStreak}
          </Text>
        </Card>
        {result.missed.length ? (
          <Card>
            <Text style={styles.missTitle}>沒答對的字（已收進錯題本）</Text>
            {result.missed.map((m) => (
              <View key={m.id} style={styles.missRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.missEn}>{m.en}</Text>
                  <Text style={styles.missZh}>{m.zh}</Text>
                </View>
                <Pressable onPress={() => speak(m.en)} style={styles.speakBtn} accessibilityRole="button" accessibilityLabel={`播放 ${m.en}`}>
                  <Ionicons name="volume-medium-outline" size={17} color={colors.primary} />
                </Pressable>
              </View>
            ))}
          </Card>
        ) : null}
        <Button label="再戰一局" icon="refresh" tone="dark" onPress={start} testID="pk-again" />
        <Button label="換對手" tone="ghost" onPress={() => setPhase('lobby')} style={{ marginTop: 10 }} />
      </View>
    );
  }

  // ---------------- 對戰中 ----------------
  const q = qs[qi];
  if (!q) return null;
  const answerKey = KEYS[q.choices.findIndex((c) => c.id === q.item.id)];
  const maxScore = PK_ROUNDS * 100;
  const secs = Math.ceil(left / 1000);
  const locked = picked !== null;

  return (
    <View>
      <View style={styles.board} testID="pk-board">
        <View style={styles.side}>
          <Text style={styles.sideLabel}>你</Text>
          <Text style={styles.sideScore}>{you}</Text>
          <Bar value={you / maxScore} color={colors.primary} />
          <Text style={[styles.sideStatus, youGain ? { color: colors.successDark } : youGain === 0 ? { color: colors.dangerDark } : null]}>
            {youGain ? `答對 +${youGain}` : youGain === 0 ? (picked === 'timeout' ? '時間到' : '答錯') : '作答中...'}
          </Text>
        </View>
        <View style={styles.timer}>
          <Text style={[styles.timerNum, secs <= 2 && !locked && { color: colors.danger }]}>{secs}</Text>
          <Text style={styles.timerUnit}>秒</Text>
          <Bar value={left / LIMIT} color={secs <= 2 ? colors.danger : colors.ink} />
        </View>
        <View style={[styles.side, { alignItems: 'flex-end' }]}>
          <Text style={styles.sideLabel}>AI 對手</Text>
          <Text style={styles.sideScore}>{ai}</Text>
          <Bar value={ai / maxScore} color={colors.textSub} />
          <View
            style={[
              styles.aiBadge,
              aiStatus.kind === 'right' && { backgroundColor: colors.successSoft },
              aiStatus.kind === 'wrong' && { backgroundColor: colors.dangerSoft },
            ]}
          >
            <Text
              style={[
                styles.aiBadgeText,
                aiStatus.kind === 'right' && { color: colors.successDark },
                aiStatus.kind === 'wrong' && { color: colors.dangerDark },
              ]}
            >
              {aiStatus.kind === 'thinking' ? '作答中...' : aiStatus.kind === 'right' ? `答對 +${aiStatus.pts}` : '答錯'}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.qCard}>
        <View style={styles.qTop}>
          <Text style={styles.qNo}>
            Q{qi + 1} / {PK_ROUNDS}
          </Text>
          <Text style={styles.qNo}>對手：{profile.name}</Text>
        </View>
        <View style={styles.qWordRow}>
          <Text style={styles.qWord} numberOfLines={1} adjustsFontSizeToFit>
            {q.item.en}
          </Text>
          <Pressable onPress={() => speak(q.item.en)} style={styles.speakBtn} accessibilityRole="button" accessibilityLabel="播放">
            <Ionicons name="volume-medium-outline" size={18} color={colors.primary} />
          </Pressable>
        </View>
      </View>

      <View style={styles.optGrid}>
        {q.choices.map((c, i) => {
          const key = KEYS[i];
          const good = locked && key === answerKey;
          const bad = locked && key === picked && key !== answerKey;
          return (
            <Pressable
              key={c.id}
              testID={`pk-opt-${i}`}
              disabled={locked}
              onPress={() => pick(key)}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.opt,
                good && styles.optGood,
                bad && styles.optBad,
                locked && !good && !bad && { opacity: 0.5 },
                pressed && { backgroundColor: colors.neutralTint },
              ]}
            >
              <Text style={[styles.optText, good && { color: colors.successDark }, bad && { color: colors.dangerDark }]} numberOfLines={2}>
                {c.zh}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function Rule({ icon, text }: { icon: React.ComponentProps<typeof Ionicons>['name']; text: string }) {
  return (
    <View style={styles.rule}>
      <Ionicons name={icon} size={16} color={colors.textSub} />
      <Text style={styles.ruleText}>{text}</Text>
    </View>
  );
}

function Bar({ value, color }: { value: number; color: string }) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <View style={styles.barTrack}>
      <View style={[styles.barFill, { width: `${pct}%`, backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  lobbyHead: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  lobbyTitle: { fontSize: 18, fontWeight: '700', color: colors.text },
  lobbySub: { fontSize: 13.5, color: colors.textSub, marginTop: 3 },
  rules: { marginTop: 14, gap: 9 },
  rule: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  ruleText: { fontSize: 14.5, color: colors.text },
  label: { fontSize: 12.5, fontWeight: '600', color: colors.textMuted, marginBottom: 8, marginTop: 4 },
  aiRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    marginBottom: 8,
  },
  aiRowActive: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: colors.textMuted, alignItems: 'center', justifyContent: 'center' },
  radioOn: { borderColor: colors.primary },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary },
  aiName: { fontSize: 15.5, fontWeight: '600', color: colors.text },
  aiMeta: { fontSize: 12.5, color: colors.textSub, marginTop: 2 },
  board: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginBottom: 12,
    gap: 10,
    ...shadow,
  },
  side: { flex: 1 },
  sideLabel: { fontSize: 12.5, fontWeight: '600', color: colors.textSub },
  sideScore: { fontSize: 26, fontWeight: '700', color: colors.text, fontVariant: ['tabular-nums'], marginVertical: 2 },
  sideStatus: { fontSize: 12, fontWeight: '600', color: colors.textMuted, marginTop: 6 },
  timer: { width: 74, alignItems: 'center' },
  timerNum: { fontSize: 34, fontWeight: '800', color: colors.text, fontVariant: ['tabular-nums'], lineHeight: 40 },
  timerUnit: { fontSize: 11.5, color: colors.textMuted, marginBottom: 6 },
  barTrack: { alignSelf: 'stretch', height: 6, borderRadius: 3, backgroundColor: colors.track, overflow: 'hidden' },
  barFill: { height: 6, borderRadius: 3 },
  aiBadge: { marginTop: 6, paddingHorizontal: 8, paddingVertical: 2, borderRadius: radius.pill, backgroundColor: colors.slateSoft },
  aiBadgeText: { fontSize: 12, fontWeight: '600', color: colors.textSub },
  qCard: { backgroundColor: colors.card, borderRadius: 20, borderWidth: 1, borderColor: colors.border, padding: 18, marginBottom: 12, ...shadow },
  qTop: { flexDirection: 'row', justifyContent: 'space-between' },
  qNo: { fontSize: 12.5, fontWeight: '600', color: colors.textMuted, fontVariant: ['tabular-nums'] },
  qWordRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, marginTop: 14, marginBottom: 6 },
  qWord: { fontSize: 34, fontWeight: '700', color: colors.text, letterSpacing: -0.6, flexShrink: 1 },
  speakBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  optGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  opt: {
    width: '48%',
    flexGrow: 1,
    minHeight: 64,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  optGood: { borderColor: colors.success, backgroundColor: colors.successSoft },
  optBad: { borderColor: colors.danger, backgroundColor: colors.dangerSoft },
  optText: { fontSize: 15.5, fontWeight: '600', color: colors.text, textAlign: 'center' },
  outcome: { fontSize: 26, fontWeight: '700', color: colors.text, marginTop: 10 },
  finalRow: { flexDirection: 'row', alignItems: 'center', gap: 18, marginVertical: 14 },
  finalCol: { alignItems: 'center', minWidth: 100 },
  finalLabel: { fontSize: 13, color: colors.textSub, fontWeight: '600' },
  finalScore: { fontSize: 34, fontWeight: '800', color: colors.text, fontVariant: ['tabular-nums'] },
  vs: { fontSize: 14, fontWeight: '700', color: colors.textMuted },
  missTitle: { fontSize: 14, fontWeight: '600', color: colors.textSub, marginBottom: 4 },
  missRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 9, borderTopWidth: 1, borderTopColor: colors.divider },
  missEn: { fontSize: 16, fontWeight: '600', color: colors.text },
  missZh: { fontSize: 13.5, color: colors.textSub, marginTop: 1 },
});
