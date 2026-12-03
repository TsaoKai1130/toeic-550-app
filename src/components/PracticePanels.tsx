import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type ScrollViewInstance } from 'react-native';

import { stopSpeaking } from '../audio';
import { GRAMMAR } from '../data/grammar';
import { GRAMMAR_DRILLS, type ChoiceDrill } from '../data/grammarDrills';
import { forLevel, type Level } from '../data/levels';
import { DIALOGUES } from '../data/listeningDialogues';
import { isInsertBlank, PART6, type Part6Passage } from '../data/part6';
import { PART1 } from '../data/listeningPart1';
import type { Part5Question } from '../data/part5';
import { PART5_ALL } from '../data/reading';
import { useContentRev } from '../contentSync';
import { useStore, type MistakePart } from '../store';
import { colors, font, radius } from '../theme';
import { ChoiceList } from './ChoiceList';
import { DialoguePlayer, DialogueScript, KEYS, Part6Text } from './PracticeCards';
import { Part1Card, Part5Card } from './QuestionCards';
import { Button, Card, Collapsible, ExplainBox, IconBadge, LevelTag, ProgressBar, RichText, Tag } from './ui';

const shuffle = <T,>(a: T[]): T[] => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

// ============ Part 5：無限隨機刷／只刷未答對 ============

export function P5Endless({ mode }: { mode: 'random' | 'unsolved' }) {
  const { state, recordAnswer } = useStore();
  const rev = useContentRev();
  const pool = useMemo(() => forLevel(PART5_ALL, state.level), [state.level, rev]);
  // 只刷未答對：開始時把「還沒答對過」的題目拍下來，依序做完
  const [list, setList] = useState<Part5Question[]>(() => (mode === 'unsolved' ? pool.filter((q) => !state.solved[`p5:${q.id}`]) : []));
  const [cur, setCur] = useState<Part5Question | null>(() => (mode === 'random' ? pool[Math.floor(Math.random() * pool.length)] : list[0] ?? null));
  const [pos, setPos] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [tally, setTally] = useState({ n: 0, ok: 0 });

  useEffect(() => {
    // 切換等級：重新開始
    const l = mode === 'unsolved' ? pool.filter((q) => !state.solved[`p5:${q.id}`]) : [];
    setList(l);
    setPos(0);
    setPick(null);
    setCur(mode === 'random' ? pool[Math.floor(Math.random() * pool.length)] : l[0] ?? null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pool, mode]);

  const onSelect = (c: string) => {
    if (!cur || pick) return;
    setPick(c);
    const ok = c === cur.answer;
    setTally((t) => ({ n: t.n + 1, ok: t.ok + (ok ? 1 : 0) }));
    recordAnswer('p5', cur.id, ok, false, cur.lessonId);
  };
  const next = () => {
    setPick(null);
    if (mode === 'random') {
      let q = cur;
      while (pool.length > 1 && q === cur) q = pool[Math.floor(Math.random() * pool.length)];
      setCur(q);
    } else {
      setPos(pos + 1);
      setCur(list[pos + 1] ?? null);
    }
  };

  return (
    <View>
      <View style={styles.progressRow}>
        <Text style={styles.partTitle}>{mode === 'random' ? `無限隨機・題庫 ${pool.length} 題` : `未答對 ${list.length} 題`}</Text>
        <Text style={styles.count} testID="p5-tally">
          本輪 {tally.ok} / {tally.n} 對{mode === 'unsolved' && list.length ? `・第 ${Math.min(pos + 1, list.length)} / ${list.length} 題` : ''}
        </Text>
      </View>
      {cur ? (
        <>
          <Part5Card key={`${cur.id}-${tally.n}`} q={cur} selected={pick} onSelect={onSelect} />
          <Button label="下一題" icon="arrow-forward" tone="dark" onPress={next} disabled={!pick} testID="p5-next" style={{ marginTop: 4 }} />
        </>
      ) : (
        <Card style={{ alignItems: 'center', paddingVertical: 32 }}>
          <IconBadge name="trophy-outline" tone="dark" solid size={56} />
          <Text style={[font.h2, { marginTop: 10 }]}>{list.length ? '這一輪刷完了' : '全部都答對過了'}</Text>
          <Text style={[font.sub, { marginTop: 6, textAlign: 'center' }]}>換「無限隨機刷」繼續保持手感</Text>
        </Card>
      )}
    </View>
  );
}

// ============ Part 6：短文填空 ============

export function Part6Panel() {
  const { state, recordAnswer, setProgress } = useStore();
  const rev = useContentRev();
  const passages = useMemo(() => forLevel(PART6, state.level), [state.level, rev]);
  const key = `p6@${state.level}`;
  const index = Math.min(state.progress[key] ?? 0, passages.length);
  const passage = passages[index] as Part6Passage | undefined;
  const [picks, setPicks] = useState<Record<number, number>>({});
  const [active, setActive] = useState(1);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setPicks({});
    setActive(1);
  }, [passage?.id]);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  if (!passage) {
    return (
      <Card style={{ alignItems: 'center', paddingVertical: 32 }}>
        <Ionicons name="flag-outline" size={36} color={colors.textMuted} />
        <Text style={[font.h2, { marginTop: 8 }]}>Part 6 全部做完了</Text>
        <Button label="重新練習一輪" icon="refresh" onPress={() => setProgress(key, 0)} style={{ marginTop: 18 }} />
      </Card>
    );
  }
  const blank = passage.blanks[active - 1];
  const picked = picks[active];
  const allDone = passage.blanks.every((b) => picks[b.n] !== undefined);
  const score = passage.blanks.filter((b) => picks[b.n] === b.answer).length;

  const choose = (k: string) => {
    if (picked !== undefined) return;
    const i = KEYS.indexOf(k);
    const next = { ...picks, [active]: i };
    setPicks(next);
    recordAnswer('p6', blank.id, i === blank.answer);
    const left = passage.blanks.find((b) => next[b.n] === undefined);
    if (left) {
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setActive(left.n), 1100);
    }
  };

  return (
    <View>
      <View style={styles.progressRow}>
        <Text style={styles.partTitle}>Part 6 短文填空</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <LevelTag level={passage.level} />
          <Text style={styles.count}>
            {index + 1} / {passages.length} 篇
          </Text>
        </View>
      </View>
      <View style={{ marginBottom: 14 }}>
        <ProgressBar value={index / passages.length} />
      </View>
      <Card>
        <Text style={font.label}>
          {passage.kind}｜{passage.title}
        </Text>
        <View style={{ marginTop: 10 }}>
          <Part6Text passage={passage} active={allDone ? undefined : active} picks={picks} onChip={(n) => setActive(n)} />
        </View>
      </Card>
      {!allDone || picked !== undefined ? (
        <Card>
          <View style={styles.progressRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Text style={font.label}>第 {active} 格</Text>
              {isInsertBlank(blank) ? <Tag label="整句插入" tone="blue" icon="return-down-forward-outline" /> : null}
            </View>
            <View style={styles.dots}>
              {passage.blanks.map((b) => (
                <View
                  key={b.n}
                  style={[
                    styles.dot,
                    picks[b.n] !== undefined && { backgroundColor: picks[b.n] === b.answer ? colors.success : colors.danger },
                    b.n === active && picks[b.n] === undefined && { backgroundColor: colors.primary },
                  ]}
                />
              ))}
            </View>
          </View>
          <ChoiceList
            key={`${passage.id}-${active}`}
            choices={blank.options.map((o, i) => ({ key: KEYS[i], text: o }))}
            selected={picked !== undefined ? KEYS[picked] : null}
            answer={KEYS[blank.answer]}
            onSelect={choose}
          />
          {picked !== undefined ? (
            <View style={styles.explainLine} testID="p6-explain">
              <Ionicons name={picked === blank.answer ? 'checkmark-circle' : 'close-circle'} size={16} color={picked === blank.answer ? colors.success : colors.danger} />
              <Text style={styles.explainText}>{blank.explain}</Text>
            </View>
          ) : null}
        </Card>
      ) : null}
      {allDone ? (
        <Card>
          <Text style={[font.h3]}>這篇答對 {score} / 4 格</Text>
          <Text style={[font.sub, { marginTop: 8 }]}>中文大意</Text>
          <Text style={styles.zh}>{passage.zh}</Text>
          <Button label={index + 1 >= passages.length ? '完成' : '下一篇'} icon="arrow-forward" tone="dark" onPress={() => setProgress(key, index + 1)} testID="p6-next" style={{ marginTop: 14 }} />
        </Card>
      ) : null}
      {index > 0 ? (
        <Pressable onPress={() => setProgress(key, index - 1)} style={styles.prev}>
          <Ionicons name="chevron-back" size={16} color={colors.textSub} />
          <Text style={styles.prevText}>上一篇</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

// ============ Part 1：照片描述 ============

export function Part1Panel() {
  const { state, recordAnswer, setProgress } = useStore();
  const rev = useContentRev();
  const list = useMemo(() => forLevel(PART1, state.level), [state.level, rev]);
  const key = `p1@${state.level}`;
  const index = Math.min(state.progress[key] ?? 0, list.length);
  const q = list[index];
  const [answers, setAnswers] = useState<Record<string, string>>({});

  if (!q) {
    return (
      <Card style={{ alignItems: 'center', paddingVertical: 32 }}>
        <Ionicons name="flag-outline" size={36} color={colors.textMuted} />
        <Text style={[font.h2, { marginTop: 8 }]}>照片題全部做完了</Text>
        <Button label="重新練習一輪" icon="refresh" onPress={() => { setAnswers({}); setProgress(key, 0); }} style={{ marginTop: 18 }} />
      </Card>
    );
  }
  const sel = answers[q.id] ?? null;
  return (
    <View>
      <View style={styles.progressRow}>
        <Text style={styles.partTitle}>Part 1 照片描述</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <LevelTag level={q.level} />
          <Text style={styles.count}>
            {index + 1} / {list.length} 題
          </Text>
        </View>
      </View>
      <View style={{ marginBottom: 14 }}>
        <ProgressBar value={index / list.length} />
      </View>
      <Part1Card
        key={q.id}
        q={q}
        selected={sel}
        onSelect={(k) => {
          if (answers[q.id] !== undefined) return;
          setAnswers((a) => ({ ...a, [q.id]: k }));
          recordAnswer('p1', q.id, k === q.answer);
        }}
      />
      {sel !== null ? (
        <Button label={index + 1 >= list.length ? '完成' : '下一張照片'} icon="arrow-forward" tone="dark" onPress={() => { stopSpeaking(); setProgress(key, index + 1); }} testID="p1-next" />
      ) : null}
      {index > 0 ? (
        <Pressable onPress={() => { stopSpeaking(); setProgress(key, index - 1); }} style={styles.prev}>
          <Ionicons name="chevron-back" size={16} color={colors.textSub} />
          <Text style={styles.prevText}>上一張</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

// ============ Part 3/4：情境短對話 ============

export function DialoguePanel() {
  const { state, recordAnswer, setProgress } = useStore();
  const rev = useContentRev();
  const list = useMemo(() => forLevel(DIALOGUES, state.level), [state.level, rev]);
  const key = `p3@${state.level}`;
  const index = Math.min(state.progress[key] ?? 0, list.length);
  const d = list[index];
  const [answers, setAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    setAnswers({});
  }, [d?.id]);

  if (!d) {
    return (
      <Card style={{ alignItems: 'center', paddingVertical: 32 }}>
        <Ionicons name="flag-outline" size={36} color={colors.textMuted} />
        <Text style={[font.h2, { marginTop: 8 }]}>短對話全部聽完了</Text>
        <Button label="重新練習一輪" icon="refresh" onPress={() => setProgress(key, 0)} style={{ marginTop: 18 }} />
      </Card>
    );
  }
  const allDone = d.questions.every((q) => answers[q.id] !== undefined);
  return (
    <View>
      <View style={styles.progressRow}>
        <Text style={styles.partTitle}>
          Part {d.part}・{d.title}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <LevelTag level={d.level} />
          <Text style={styles.count}>
            {index + 1} / {list.length} 組
          </Text>
        </View>
      </View>
      <View style={{ marginBottom: 14 }}>
        <ProgressBar value={index / list.length} />
      </View>
      <DialoguePlayer dialogue={d} />
      <View style={{ height: 14 }} />
      {d.questions.map((q, qi) => (
        <Card key={q.id}>
          <Text style={font.label}>第 {qi + 1} 題</Text>
          <Text style={styles.q}>{q.q}</Text>
          <Text style={[font.sub, { marginBottom: 10 }]}>{q.qZh}</Text>
          <ChoiceList
            choices={q.options.map((o, i) => ({ key: KEYS[i], text: o }))}
            selected={answers[q.id] ?? null}
            answer={KEYS[q.answer]}
            onSelect={(k) => {
              if (answers[q.id] !== undefined) return;
              setAnswers((a) => ({ ...a, [q.id]: k }));
              recordAnswer('p3', q.id, k === KEYS[q.answer]);
            }}
          />
          {answers[q.id] !== undefined ? (
            <View style={styles.explainLine}>
              <Ionicons name="bulb-outline" size={15} color={colors.textSub} />
              <Text style={styles.explainText}>{q.explain}</Text>
            </View>
          ) : null}
        </Card>
      ))}
      {allDone ? (
        <>
          <Card>
            <Collapsible label="看逐字稿與中文" openLabel="收起逐字稿" testID="dlg-script">
              <DialogueScript dialogue={d} />
            </Collapsible>
          </Card>
          <Button label={index + 1 >= list.length ? '完成' : '下一組對話'} icon="arrow-forward" tone="dark" onPress={() => { stopSpeaking(); setProgress(key, index + 1); }} testID="dlg-next" />
        </>
      ) : null}
    </View>
  );
}

// ============ 限時模考 ============

type MockType = 'p5' | 'p6' | 'gd';
const TYPE_LABEL: Record<MockType, string> = { p5: 'Part 5 單句', p6: 'Part 6 短文', gd: '文法題' };
interface MockQ {
  id: string;
  type: MockType;
  part: MistakePart;
  stem?: string;
  passage?: Part6Passage;
  n?: number;
  options: string[];
  answer: number;
  explain: string;
  lessonId?: string;
}

function buildMock(level: Level, size: 20 | 40): MockQ[] {
  const k = size / 20;
  const pickLevel = <T extends { level: Level }>(items: T[]) => {
    const same = shuffle(items.filter((x) => x.level === level));
    const lower = shuffle(items.filter((x) => x.level < level));
    return [...same, ...lower];
  };
  const p5 = pickLevel(PART5_ALL).slice(0, 12 * k).map<MockQ>((q) => ({
    id: q.id,
    type: 'p5',
    part: 'p5',
    stem: q.stem,
    options: (['A', 'B', 'C', 'D'] as const).map((x) => q.options[x]),
    answer: KEYS.indexOf(q.answer),
    explain: q.explanation,
    lessonId: q.lessonId,
  }));
  const lessonLevel = new Map(GRAMMAR.map((g) => [g.id, g.level]));
  const gdPool = GRAMMAR_DRILLS.filter((d): d is ChoiceDrill => d.kind === 'choice').map((d) => ({ d, level: (lessonLevel.get(d.lessonId) ?? 550) as Level }));
  const gd = pickLevel(gdPool).slice(0, 4 * k).map<MockQ>(({ d }) => ({
    id: d.id,
    type: 'gd',
    part: 'gd',
    stem: d.stem.replace('_____', '____'),
    options: d.options,
    answer: d.answer,
    explain: d.tip,
    lessonId: d.lessonId,
  }));
  const p6 = pickLevel(PART6)
    .slice(0, k)
    .flatMap((p) =>
      p.blanks.map<MockQ>((b) => ({ id: b.id, type: 'p6', part: 'p6', passage: p, n: b.n, options: b.options, answer: b.answer, explain: b.explain })),
    );
  return [...shuffle([...p5, ...gd]), ...p6];
}

function scoreBand(acc: number): string {
  if (acc >= 0.95) return '900–990';
  if (acc >= 0.85) return '800–895';
  if (acc >= 0.75) return '700–795';
  if (acc >= 0.65) return '600–695';
  if (acc >= 0.55) return '500–595';
  if (acc >= 0.45) return '400–495';
  return '400 以下';
}
const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

export function MockPanel() {
  const { state, addMistakes } = useStore();
  const [qs, setQs] = useState<MockQ[] | null>(null);
  const [limit, setLimit] = useState(600);
  const [startAt, setStartAt] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [idx, setIdx] = useState(0);
  const [ans, setAns] = useState<Record<string, number>>({});
  const [submittedAt, setSubmittedAt] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const jumpRef = useRef<ScrollViewInstance>(null);

  const left = qs ? Math.max(0, limit - Math.floor((now - startAt) / 1000)) : limit;
  const running = !!qs && submittedAt === null;

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [running]);
  useEffect(() => {
    if (running && left <= 0) setSubmittedAt(startAt + limit * 1000);
  }, [running, left, startAt, limit]);
  useEffect(() => {
    jumpRef.current?.scrollTo({ x: Math.max(0, idx * 40 - 140), animated: true });
  }, [idx]);

  const start = (size: 20 | 40) => {
    setQs(buildMock(state.level, size));
    setLimit(size === 20 ? 600 : 1200);
    const t = Date.now();
    setStartAt(t);
    setNow(t);
    setIdx(0);
    setAns({});
    setSubmittedAt(null);
    setSaved(false);
  };

  if (!qs) {
    return (
      <View>
        <Text style={[styles.partTitle, { marginBottom: 10 }]}>限時模考・{state.level} 程度・Part 5＋Part 6＋文法題混合</Text>
        {([20, 40] as const).map((n) => (
          <Pressable key={n} onPress={() => start(n)} accessibilityRole="button" testID={`mock-start-${n}`} style={({ pressed }) => [styles.mockOpt, pressed && { backgroundColor: colors.neutralTint }]}>
            <IconBadge name={n === 20 ? 'flash-outline' : 'timer-outline'} tone="dark" solid size={44} />
            <View style={{ flex: 1 }}>
              <Text style={styles.mockOptTitle}>{n === 20 ? '10 分鐘極速模考（20 題）' : '20 分鐘完整衝刺（40 題）'}</Text>
              <Text style={styles.mockOptSub}>{n === 20 ? '單句 12＋短文 4＋文法 4' : '單句 24＋短文 8＋文法 8'}・交卷才看答案</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </Pressable>
        ))}
        <Text style={[font.sub, { marginTop: 4 }]}>時間到會自動交卷，也可以隨時提早交卷。</Text>
      </View>
    );
  }

  // ---------- 成績單 ----------
  if (submittedAt !== null) {
    const correct = qs.filter((q) => ans[q.id] === q.answer).length;
    const acc = correct / qs.length;
    const used = Math.min(limit, Math.round((submittedAt - startAt) / 1000));
    const answered = Object.keys(ans).length;
    const types = (['p5', 'p6', 'gd'] as MockType[]).map((t) => {
      const list = qs.filter((q) => q.type === t);
      const ok = list.filter((q) => ans[q.id] === q.answer).length;
      return { t, total: list.length, ok, rate: list.length ? ok / list.length : 0 };
    });
    const best = [...types].sort((a, b) => b.rate - a.rate)[0];
    const worst = [...types].sort((a, b) => a.rate - b.rate)[0];
    const wrong = qs.filter((q) => ans[q.id] !== q.answer);
    return (
      <View testID="mock-report">
        <Card style={{ alignItems: 'center', paddingVertical: 22 }}>
          <Text style={font.label}>預估對應多益分數區間</Text>
          <Text style={styles.band} testID="mock-band">
            {scoreBand(acc)}
          </Text>
          <Text style={[font.sub, { textAlign: 'center' }]}>依答對率粗估，只供參考</Text>
          <View style={styles.statRow}>
            <Stat label="答對率" value={`${Math.round(acc * 100)}%`} sub={`${correct}/${qs.length}`} />
            <Stat label="用時" value={mmss(used)} sub={`限時 ${limit / 60} 分`} />
            <Stat label="每題平均" value={`${answered ? Math.round(used / answered) : 0} 秒`} sub="目標 30 秒內" />
          </View>
        </Card>
        <Card>
          <Text style={[font.label, { marginBottom: 10 }]}>各題型表現</Text>
          {types.map((x) => (
            <View key={x.t} style={{ marginBottom: 12 }}>
              <View style={styles.progressRow}>
                <Text style={styles.typeName}>
                  {TYPE_LABEL[x.t]}
                  {x === best && best.rate > worst.rate ? '・強項' : ''}
                  {x === worst && best.rate > worst.rate ? '・要加強' : ''}
                </Text>
                <Text style={styles.count}>
                  {x.ok} / {x.total}
                </Text>
              </View>
              <ProgressBar value={x.rate} color={x.rate >= 0.7 ? colors.success : x.rate >= 0.5 ? colors.ink : colors.danger} />
            </View>
          ))}
        </Card>
        {wrong.length ? (
          <Button
            label={saved ? `已收錄 ${wrong.length} 題到錯題本` : `一鍵收錄所有錯題（${wrong.length} 題）`}
            icon={saved ? 'checkmark' : 'bookmark-outline'}
            tone={saved ? 'outline' : 'dark'}
            disabled={saved}
            onPress={() => {
              addMistakes(wrong.map((q) => ({ part: q.part, qid: q.id, lessonId: q.lessonId })));
              setSaved(true);
            }}
            testID="mock-save-mistakes"
            style={{ marginBottom: 14 }}
          />
        ) : null}
        {wrong.length ? (
          <Card>
            <Collapsible label={`看錯題解析（${wrong.length} 題）`} openLabel="收起錯題解析" testID="mock-review">
              <View style={{ gap: 14 }}>
                {wrong.map((q) => (
                  <View key={q.id} style={styles.reviewItem}>
                    <Text style={styles.reviewHead}>
                      第 {qs.indexOf(q) + 1} 題・{TYPE_LABEL[q.type]}
                    </Text>
                    {q.stem ? <Text style={styles.reviewStem}>{q.stem}</Text> : <Text style={styles.reviewStem}>{q.passage?.title}・第 {q.n} 格</Text>}
                    <Text style={styles.reviewBad}>你選：{ans[q.id] !== undefined ? `(${KEYS[ans[q.id]]}) ${q.options[ans[q.id]]}` : '沒作答'}</Text>
                    <Text style={styles.reviewGood}>
                      正解：({KEYS[q.answer]}) {q.options[q.answer]}
                    </Text>
                    <RichText text={q.explain} style={styles.reviewExplain} />
                  </View>
                ))}
              </View>
            </Collapsible>
          </Card>
        ) : null}
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Button label="再考一次" icon="refresh" tone="outline" onPress={() => start(qs.length === 20 ? 20 : 40)} testID="mock-retake" style={{ flex: 1 }} />
          <Button label="回模考選單" tone="outline" onPress={() => setQs(null)} style={{ flex: 1 }} />
        </View>
      </View>
    );
  }

  // ---------- 作答中 ----------
  const q = qs[idx];
  const answeredCount = Object.keys(ans).length;
  return (
    <View testID="mock-exam">
      <View style={styles.examBar}>
        <View style={[styles.timer, left <= 60 && { backgroundColor: colors.dangerSoft }]}>
          <Ionicons name="time-outline" size={16} color={left <= 60 ? colors.danger : colors.text} />
          <Text style={[styles.timerText, left <= 60 && { color: colors.danger }]} testID="mock-timer">
            {mmss(left)}
          </Text>
        </View>
        <Text style={styles.count}>
          已答 {answeredCount} / {qs.length}
        </Text>
        <Button label="交卷" tone="dark" small onPress={() => setSubmittedAt(Date.now())} testID="mock-submit" />
      </View>
      <ScrollView ref={jumpRef} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.jumpRow} style={{ flexGrow: 0, marginBottom: 12 }}>
        {qs.map((x, i) => (
          <Pressable
            key={x.id}
            onPress={() => setIdx(i)}
            accessibilityRole="button"
            accessibilityLabel={`第 ${i + 1} 題`}
            testID={`mock-jump-${i}`}
            style={[styles.jump, ans[x.id] !== undefined && styles.jumpDone, i === idx && styles.jumpCur]}
          >
            <Text style={[styles.jumpText, ans[x.id] !== undefined && { color: '#fff' }]}>{i + 1}</Text>
          </Pressable>
        ))}
      </ScrollView>
      <Card>
        <View style={[styles.progressRow, { marginBottom: 10 }]}>
          <Text style={font.label}>
            第 {idx + 1} 題・{TYPE_LABEL[q.type]}
          </Text>
          {q.type === 'p6' ? <Tag label={`第 ${q.n} 格`} tone="blue" /> : null}
          {q.type === 'p6' && q.passage && isInsertBlank(q.passage.blanks[(q.n ?? 1) - 1]) ? <Tag label="整句插入" tone="blue" /> : null}
        </View>
        {q.passage ? (
          <View style={styles.passageBox}>
            <Part6Text
              passage={q.passage}
              active={q.n}
              reveal={false}
              picks={Object.fromEntries(q.passage.blanks.filter((b) => ans[b.id] !== undefined).map((b) => [b.n, ans[b.id]]))}
              onChip={(n) => {
                const j = qs.findIndex((x) => x.id === q.passage!.blanks[n - 1].id);
                if (j >= 0) setIdx(j);
              }}
            />
          </View>
        ) : (
          <Text style={styles.stem}>{q.stem}</Text>
        )}
        <View style={{ gap: 8, marginTop: 14 }}>
          {q.options.map((o, i) => {
            const on = ans[q.id] === i;
            return (
              <Pressable
                key={i}
                onPress={() => setAns((a) => ({ ...a, [q.id]: i }))}
                accessibilityRole="button"
                accessibilityState={{ selected: on }}
                testID={`mock-opt-${i}`}
                style={({ pressed }) => [styles.opt, on && styles.optOn, pressed && !on && { backgroundColor: colors.neutralTint }]}
              >
                <Text style={[styles.optKey, on && { color: colors.primary }]}>{KEYS[i]}</Text>
                <Text style={[styles.optText, on && { color: colors.primaryDark, fontWeight: '600' }]}>{o}</Text>
              </Pressable>
            );
          })}
        </View>
      </Card>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Button label="上一題" icon="chevron-back" tone="outline" onPress={() => setIdx(Math.max(0, idx - 1))} disabled={idx === 0} style={{ flex: 1 }} />
        {idx + 1 < qs.length ? (
          <Button label="下一題" tone="dark" onPress={() => setIdx(idx + 1)} testID="mock-next" style={{ flex: 1 }} />
        ) : (
          <Button label="交卷看成績" tone="dark" onPress={() => setSubmittedAt(Date.now())} style={{ flex: 1 }} />
        )}
      </View>
    </View>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statSub}>{sub}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, gap: 8 },
  partTitle: { fontSize: 13, fontWeight: '600', color: colors.textSub, flexShrink: 1 },
  count: { fontSize: 13, fontWeight: '600', color: colors.textSub, fontVariant: ['tabular-nums'] },
  dots: { flexDirection: 'row', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.border },
  explainLine: { flexDirection: 'row', gap: 6, alignItems: 'flex-start', marginTop: 10 },
  explainText: { flex: 1, fontSize: 14, lineHeight: 21, color: colors.textSub },
  zh: { fontSize: 14.5, lineHeight: 22, color: colors.text, marginTop: 4 },
  prev: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', paddingVertical: 10 },
  prevText: { fontSize: 14, color: colors.textSub },
  q: { fontSize: 17, lineHeight: 25, fontWeight: '600', color: colors.text, marginTop: 6 },
  mockOpt: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.card, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: 14, marginBottom: 10 },
  mockOptTitle: { fontSize: 15.5, fontWeight: '700', color: colors.text },
  mockOptSub: { fontSize: 12.5, color: colors.textSub, marginTop: 2 },
  examBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 10 },
  timer: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingHorizontal: 12, height: 34 },
  timerText: { fontSize: 16, fontWeight: '700', color: colors.text, fontVariant: ['tabular-nums'] },
  jumpRow: { gap: 6, paddingRight: 8 },
  jump: { width: 34, height: 34, borderRadius: 10, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' },
  jumpDone: { backgroundColor: colors.ink, borderColor: colors.ink },
  jumpCur: { borderColor: colors.primary, borderWidth: 2 },
  jumpText: { fontSize: 13, fontWeight: '700', color: colors.textSub, fontVariant: ['tabular-nums'] },
  passageBox: { backgroundColor: colors.bg, borderRadius: radius.md, padding: 12 },
  stem: { fontSize: 18, lineHeight: 27, fontWeight: '600', color: colors.text },
  opt: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card, paddingHorizontal: 14 },
  optOn: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  optKey: { fontSize: 13, fontWeight: '700', color: colors.textMuted, width: 14 },
  optText: { flex: 1, fontSize: 16, color: colors.text },
  band: { fontSize: 36, fontWeight: '800', color: colors.text, marginTop: 6, marginBottom: 2, fontVariant: ['tabular-nums'] },
  statRow: { flexDirection: 'row', gap: 8, marginTop: 16, alignSelf: 'stretch' },
  stat: { flex: 1, alignItems: 'center', backgroundColor: colors.bg, borderRadius: radius.md, paddingVertical: 12 },
  statValue: { fontSize: 19, fontWeight: '700', color: colors.text, fontVariant: ['tabular-nums'] },
  statLabel: { fontSize: 12.5, color: colors.textSub, marginTop: 2 },
  statSub: { fontSize: 11.5, color: colors.textMuted, marginTop: 1 },
  typeName: { fontSize: 14.5, fontWeight: '600', color: colors.text },
  reviewItem: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.divider, paddingTop: 12 },
  reviewHead: { fontSize: 12.5, fontWeight: '700', color: colors.textMuted },
  reviewStem: { fontSize: 15, lineHeight: 22, fontWeight: '600', color: colors.text, marginTop: 4 },
  reviewBad: { fontSize: 14, color: colors.dangerDark, marginTop: 4 },
  reviewGood: { fontSize: 14, color: colors.successDark, fontWeight: '700', marginTop: 2 },
  reviewExplain: { fontSize: 14, lineHeight: 21, color: colors.textSub, marginTop: 4 },
});
