import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type ScrollViewInstance } from 'react-native';

import { stopSpeaking } from '../audio';
import { Part2Card, Part5Card, Part7Block } from '../components/QuestionCards';
import { PatternPanel } from '../components/PatternPanel';
import { DialoguePanel, MockPanel, P5Endless, Part1Panel, Part6Panel } from '../components/PracticePanels';
import { PART1 } from '../data/listeningPart1';
import { SpeakingPanel } from '../components/SpeakingPanel';
import { Button, Card, LevelTag, Pill, ProgressBar, ScreenTitle, Segmented, type IconName } from '../components/ui';
import { WritingPanel } from '../components/WritingPanel';
import { forLevel } from '../data/levels';
import { PART2 } from '../data/part2';
import { DIALOGUES } from '../data/listeningDialogues';
import { PART5_ALL as PART5 } from '../data/reading';
import { PART7 } from '../data/part7';
import { useNav, type PracticeSkill } from '../nav';
import { useContentRev } from '../contentSync';
import { useStore, type PartKey } from '../store';
import { colors, font, radius, shadow } from '../theme';

const SKILLS: { key: PracticeSkill; icon: IconName; label: string }[] = [
  { key: 'listening', icon: 'headset-outline', label: '聽力' },
  { key: 'speaking', icon: 'mic-outline', label: '口說' },
  { key: 'reading', icon: 'reader-outline', label: '閱讀' },
  { key: 'writing', icon: 'create-outline', label: '寫作' },
];

const UNIT: Record<PartKey, string> = { p2: '題', p5: '題', p7: '篇' };
const TITLE: Record<PartKey, string> = { p2: 'Part 2 問答', p5: 'Part 5 填空', p7: 'Part 7 閱讀' };

export function PracticeScreen() {
  const { state } = useStore();
  const { params } = useNav();
  const [skill, setSkill] = useState<PracticeSkill>('listening');
  const [speakMode, setSpeakMode] = useState<'patterns' | 'scene'>('patterns');
  const [readPart, setReadPart] = useState<'p5' | 'p6' | 'p7' | 'mock'>('p5');
  const [p5Mode, setP5Mode] = useState<'seq' | 'random' | 'unsolved'>('seq');
  const [listenPart, setListenPart] = useState<'p1' | 'p2' | 'p3'>('p2');
  /** 本次開啟 App 後的作答紀錄（題目 id → 選的選項），切換技能也不會消失 */
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const scrollRef = useRef<ScrollViewInstance>(null);

  useEffect(() => {
    if (params.practiceSkill) setSkill(params.practiceSkill);
    else if (params.practiceMode) setSkill(params.practiceMode === 'p2' ? 'listening' : 'reading');
    if (params.practiceMode === 'p5' || params.practiceMode === 'p7') setReadPart(params.practiceMode);
  }, [params.nonce, params.practiceSkill, params.practiceMode]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [skill, readPart, p5Mode, listenPart, state.progress, state.level]);


  return (
    <ScrollView
      ref={scrollRef}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <ScreenTitle title="練習" />

      <Segmented
        items={SKILLS.map((k) => ({ key: k.key, label: k.label, icon: k.icon, testID: `skill-${k.key}` }))}
        value={skill}
        onChange={(k) => {
          stopSpeaking();
          setSkill(k);
        }}
      />

      {skill === 'listening' ? (
        <>
          <View style={styles.listenRow}>
            {(
              [
                { key: 'p1', title: 'Part 1', sub: `圖片・${PART1.length} 題` },
                { key: 'p2', title: 'Part 2', sub: `應答・${PART2.length} 題` },
                { key: 'p3', title: 'Part 3/4', sub: `對話獨白・${DIALOGUES.reduce((n, d) => n + d.questions.length, 0)} 題` },
              ] as const
            ).map((it) => {
              const on = listenPart === it.key;
              return (
                <Pressable
                  key={it.key}
                  onPress={() => {
                    stopSpeaking();
                    setListenPart(it.key);
                  }}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: on }}
                  testID={`listen-${it.key}`}
                  style={[styles.listenOpt, on && styles.listenOn]}
                >
                  <Text style={[styles.listenTitle, on && { color: '#fff' }]} numberOfLines={1}>
                    {it.title}
                  </Text>
                  <Text style={[styles.listenSub, on && { color: 'rgba(255,255,255,0.75)' }]} numberOfLines={1}>
                    {it.sub}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          {listenPart === 'p1' ? <Part1Panel /> : listenPart === 'p2' ? <Quiz mode="p2" answers={answers} setAnswers={setAnswers} /> : <DialoguePanel />}
        </>
      ) : null}
      {skill === 'reading' ? (
        <>
          <Segmented
            compact
            style={styles.subSeg}
            items={[
              { key: 'p5', label: 'Part 5 單句', testID: 'read-p5' },
              { key: 'p6', label: 'Part 6 短文', testID: 'read-p6' },
              { key: 'p7', label: 'Part 7 閱讀', testID: 'read-p7' },
              { key: 'mock', label: '限時模考', testID: 'read-mock' },
            ]}
            value={readPart}
            onChange={(k) => {
              stopSpeaking();
              setReadPart(k);
            }}
          />
          {readPart === 'p5' ? (
            <>
              <View style={styles.modeRow}>
                {(
                  [
                    { key: 'seq', label: '順序刷題' },
                    { key: 'random', label: '無限隨機刷' },
                    { key: 'unsolved', label: '只刷未答對' },
                  ] as const
                ).map((m) => (
                  <Pill key={m.key} label={m.label} active={p5Mode === m.key} onPress={() => setP5Mode(m.key)} />
                ))}
              </View>
              {p5Mode === 'seq' ? <Quiz mode="p5" answers={answers} setAnswers={setAnswers} /> : <P5Endless key={p5Mode} mode={p5Mode} />}
            </>
          ) : null}
          {readPart === 'p6' ? <Part6Panel /> : null}
          {readPart === 'p7' ? <Quiz mode="p7" answers={answers} setAnswers={setAnswers} /> : null}
          {readPart === 'mock' ? <MockPanel /> : null}
        </>
      ) : null}
      {skill === 'speaking' ? (
        <>
          <Segmented
            compact
            style={styles.speakSeg}
            items={[
              { key: 'patterns', label: '換字練語感', testID: 'speak-mode-patterns' },
              { key: 'scene', label: '情境跟讀', testID: 'speak-mode-scene' },
            ]}
            value={speakMode}
            onChange={(m) => {
              stopSpeaking();
              setSpeakMode(m);
            }}
          />
          {speakMode === 'patterns' ? <PatternPanel /> : <SpeakingPanel />}
        </>
      ) : null}
      {skill === 'writing' ? <WritingPanel /> : null}
    </ScrollView>
  );
}

/** 單一題型的刷題流程（依目前等級篩選題目，各等級的進度分開記） */
function Quiz({
  mode,
  answers,
  setAnswers,
}: {
  mode: PartKey;
  answers: Record<string, string>;
  setAnswers: React.Dispatch<React.SetStateAction<Record<string, string>>>;
}) {
  const { state, recordAnswer, setProgress } = useStore();
  const rev = useContentRev();

  // 高等級時，新解鎖的 750／900 題目排在最前面，接著才是 550 基礎複習
  const p2 = useMemo(() => forLevel(PART2, state.level), [state.level, rev]);
  const p5 = useMemo(() => forLevel(PART5, state.level), [state.level, rev]);
  const p7 = useMemo(() => forLevel(PART7, state.level), [state.level, rev]);
  const total = mode === 'p2' ? p2.length : mode === 'p5' ? p5.length : p7.length;

  // 550 沿用舊的進度欄位（p2/p5/p7），750／900 各自分開記
  const key = state.level === 550 ? mode : `${mode}@${state.level}`;
  const index = Math.min(state.progress[key] ?? 0, total);
  const finished = index >= total;

  const answer = (qid: string, correctKey: string, choice: string) => {
    if (answers[qid] !== undefined) return;
    setAnswers((a) => ({ ...a, [qid]: choice }));
    recordAnswer(mode, qid, choice === correctKey, false, mode === 'p5' ? p5.find((q) => q.id === qid)?.lessonId : undefined);
  };

  const go = (next: number) => {
    stopSpeaking();
    setProgress(key, Math.max(0, Math.min(next, total)));
  };

  const ids = useMemo(
    () =>
      mode === 'p2' ? p2.map((q) => q.id) : mode === 'p5' ? p5.map((q) => q.id) : p7.flatMap((p) => p.questions.map((q) => q.id)),
    [mode, p2, p5, p7],
  );

  const restart = () => {
    stopSpeaking();
    const set = new Set(ids);
    setAnswers((a) => Object.fromEntries(Object.entries(a).filter(([k]) => !set.has(k))));
    setProgress(key, 0);
  };

  const sessionStat = useMemo(() => {
    const correctMap = new Map<string, string>();
    if (mode === 'p2') p2.forEach((q) => correctMap.set(q.id, q.answer));
    if (mode === 'p5') p5.forEach((q) => correctMap.set(q.id, q.answer));
    if (mode === 'p7') p7.forEach((p) => p.questions.forEach((q) => correctMap.set(q.id, q.answer)));
    let answered = 0;
    let correct = 0;
    correctMap.forEach((ans, id) => {
      if (answers[id]) {
        answered += 1;
        if (answers[id] === ans) correct += 1;
      }
    });
    return { answered, correct };
  }, [answers, mode, p2, p5, p7]);

  const itemLevel = finished ? null : mode === 'p2' ? p2[index].level : mode === 'p5' ? p5[index].level : p7[index].level;

  return (
    <View>
      <View style={styles.progressRow}>
        <Text style={styles.partTitle}>{TITLE[mode]}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          {itemLevel ? <LevelTag level={itemLevel} /> : null}
          <Text style={styles.count}>{finished ? '已完成' : `${index + 1} / ${total}`}</Text>
        </View>
      </View>
      <View style={{ marginBottom: 14 }}>
        <ProgressBar value={total ? index / total : 0} />
      </View>

      {finished ? (
        <Card style={{ alignItems: 'center', paddingVertical: 32 }}>
          <Ionicons name="flag-outline" size={36} color={colors.textMuted} />
          <Text style={[font.h2, { marginTop: 8, textAlign: 'center' }]}>{TITLE[mode]} 全部做完了！</Text>
          {sessionStat.answered > 0 ? (
            <Text style={[font.body, { marginTop: 10, textAlign: 'center' }]}>
              這次作答 {sessionStat.answered} 題，答對 {sessionStat.correct} 題
              {'\n'}答錯的題目都在「錯題本」裡，記得回去重測。
            </Text>
          ) : (
            <Text style={[font.sub, { marginTop: 10, textAlign: 'center' }]}>想再練一次，就按下面的按鈕重新開始。</Text>
          )}
          {state.level < 900 ? (
            <Text style={[font.sub, { marginTop: 8, textAlign: 'center' }]}>想挑戰更難的題目？到「今日」切換 750／900 等級。</Text>
          ) : null}
          <Button label="重新練習一輪" icon="refresh" onPress={restart} style={{ marginTop: 18 }} />
        </Card>
      ) : mode === 'p2' ? (
        <Part2Card
          key={p2[index].id}
          q={p2[index]}
          selected={answers[p2[index].id] ?? null}
          onSelect={(c) => answer(p2[index].id, p2[index].answer, c)}
        />
      ) : mode === 'p5' ? (
        <Part5Card
          key={p5[index].id}
          q={p5[index]}
          selected={answers[p5[index].id] ?? null}
          onSelect={(c) => answer(p5[index].id, p5[index].answer, c)}
        />
      ) : (
        <Part7Block
          key={p7[index].id}
          passage={p7[index]}
          questions={p7[index].questions}
          selections={answers}
          onSelect={(qid, c) => {
            const q = p7[index].questions.find((x) => x.id === qid);
            if (q) answer(qid, q.answer, c);
          }}
        />
      )}

      {!finished || index > 0 ? (
        <View style={styles.navRow}>
          <Pressable
            onPress={() => go(index - 1)}
            disabled={index === 0}
            style={[styles.navBtn, index === 0 && { opacity: 0.35 }]}
          >
            <Ionicons name="chevron-back" size={18} color={colors.textSub} />
            <Text style={styles.navText}>上一{UNIT[mode]}</Text>
          </Pressable>
          {!finished ? (
            <Pressable onPress={() => go(index + 1)} style={styles.navBtn}>
              <Text style={styles.navText}>{index === total - 1 ? '完成' : `下一${UNIT[mode]}`}</Text>
              <Ionicons name="chevron-forward" size={18} color={colors.textSub} />
            </Pressable>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 40 },
  speakSeg: { alignSelf: 'flex-start', width: 260, marginBottom: 14 },
  subSeg: { alignSelf: 'stretch', marginBottom: 12 },
  modeRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  listenRow: { flexDirection: 'row', gap: 6, marginBottom: 14 },
  listenOpt: { flex: 1, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card, paddingVertical: 9, paddingHorizontal: 8 },
  listenOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  listenTitle: { fontSize: 14, fontWeight: '700', color: colors.text },
  listenSub: { fontSize: 12, color: colors.textSub, marginTop: 2 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  partTitle: { fontSize: 13, fontWeight: '600', color: colors.textSub },
  count: { fontSize: 13, fontWeight: '600', color: colors.textSub, fontVariant: ['tabular-nums'] },
  navRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  navBtn: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 6 },
  navText: { fontSize: 14.5, fontWeight: '500', color: colors.textSub },
});
