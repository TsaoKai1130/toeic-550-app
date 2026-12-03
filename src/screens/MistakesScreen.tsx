import React, { useEffect, useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { speakSequence, stopSpeaking, type Speed } from '../audio';
import { Part1Card, Part2Card, Part5Card, Part5Explain, Part7Block } from '../components/QuestionCards';
import { VOCAB_IMAGES } from '../data/vocabImages';
import { ChoiceList } from '../components/ChoiceList';
import { DrillCard } from '../components/GrammarDrill';
import { DialoguePlayer, DialogueScript, Part6Text } from '../components/PracticeCards';
import { AudioPair, Button, Card, Collapsible, ExplainBox, IconBadge, Pill, ProgressBar, ScreenTitle, SpeedToggle, Tag } from '../components/ui';
import { GRAMMAR } from '../data/grammar';
import { DRILL_KIND_LABEL, DRILL_MAP, drillSentence } from '../data/grammarDrills';
import { PART5_TOPIC_LABEL } from '../data/part5';
import { useNav } from '../nav';
import { DIALOGUE_Q_MAP, P1_MAP, P2_MAP, P5_MAP, P6_Q_MAP, P7_Q_MAP, useStore, type Mistake, type MistakePart } from '../store';
import { weakLessons } from './GrammarScreen';
import { makeChoices } from '../utils/vocabQuiz';
import { ALL_QUIZ_ITEMS, BANK, toQuizItem } from '../vocabBank';
import { colors, font, radius } from '../theme';

type Filter = 'all' | MistakePart;

const PART_LABEL: Record<MistakePart, string> = {
  vw: '單字快測／7 秒 PK',
  p1: 'Part 1 照片描述',
  p2: 'Part 2 聽力問答',
  p5: 'Part 5 文法與單字',
  p7: 'Part 7 短篇閱讀',
  gd: '文法刷題',
  p6: 'Part 6 短文填空',
  p3: 'Part 3/4 短對話',
};
const ORDER: MistakePart[] = ['gd', 'vw', 'p1', 'p2', 'p3', 'p5', 'p6', 'p7'];
const SHORT: Record<MistakePart, string> = { gd: '文法', vw: '單字', p1: 'P1', p2: 'P2', p3: 'P3/4', p5: 'P5', p6: 'P6', p7: 'P7' };

export function MistakesScreen() {
  const { state, removeMistake, recordAnswer } = useStore();
  const { navigate } = useNav();
  const [filter, setFilter] = useState<Filter>('all');
  const [expanded, setExpanded] = useState<string | null>(null);

  // 重測模式
  const [retest, setRetest] = useState<Mistake[] | null>(null);
  const [rIndex, setRIndex] = useState(0);
  const [rAnswers, setRAnswers] = useState<Record<string, string>>({});

  useEffect(() => () => stopSpeaking(), []);

  const counts = useMemo(() => {
    const c = { all: state.mistakes.length } as Record<Filter, number>;
    for (const k of ORDER) c[k] = state.mistakes.filter((m) => m.part === k).length;
    return c;
  }, [state.mistakes]);
  const weak = useMemo(() => weakLessons(state), [state]);

  const filtered = state.mistakes.filter((m) => filter === 'all' || m.part === filter);

  const startRetest = () => {
    stopSpeaking();
    setRetest([...filtered]);
    setRIndex(0);
    setRAnswers({});
  };
  const endRetest = () => {
    stopSpeaking();
    setRetest(null);
  };

  // ---------------- 重測畫面 ----------------
  if (retest) {
    const total = retest.length;
    const finished = rIndex >= total;
    const current = retest[rIndex];
    const correctCount = retest.filter((m) => rAnswers[m.qid] !== undefined && isCorrect(m, rAnswers[m.qid])).length;

    const onAnswer = (m: Mistake, choice: string) => {
      if (rAnswers[m.qid] !== undefined) return;
      setRAnswers((a) => ({ ...a, [m.qid]: choice }));
      recordAnswer(m.part, m.qid, isCorrect(m, choice), true, m.grammarLessonId);
    };

    return (
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ScreenTitle title="錯題重測" subtitle="答對的題目會自動從錯題本移除" />
        <View style={styles.rowBetween}>
          <Text style={font.h3}>{finished ? '重測完成' : `第 ${rIndex + 1} / ${total} 題`}</Text>
          <Pressable onPress={endRetest}>
            <Text style={styles.link}>結束重測</Text>
          </Pressable>
        </View>
        <View style={{ marginVertical: 10 }}>
          <ProgressBar value={Math.min(rIndex, total) / total} color={colors.ink} />
        </View>

        {finished ? (
          <Card style={{ alignItems: 'center', paddingVertical: 30 }}>
            <IconBadge name={correctCount === total ? 'trophy-outline' : 'barbell-outline'} tone="blue" size={52} />
            <Text style={[font.h2, { marginTop: 8 }]}>
              答對 {correctCount} / {total} 題
            </Text>
            <Text style={[font.sub, { marginTop: 8, textAlign: 'center' }]}>
              答對的 {correctCount} 題已移出錯題本；答錯的會繼續留著，下次再挑戰。
            </Text>
            <Button label="回到錯題本" onPress={endRetest} style={{ marginTop: 18 }} />
          </Card>
        ) : (
          <>
            <RetestCard
              key={current.key}
              m={current}
              selected={rAnswers[current.qid] ?? null}
              onSelect={(c) => onAnswer(current, c)}
            />
            <Button
              label={rIndex === total - 1 ? '看結果' : '下一題'}
              icon="arrow-forward"
              disabled={rAnswers[current.qid] === undefined}
              onPress={() => {
                stopSpeaking();
                setRIndex((i) => i + 1);
              }}
            />
          </>
        )}
      </ScrollView>
    );
  }

  // ---------------- 清單畫面 ----------------
  const groups: MistakePart[] = filter === 'all' ? ORDER : [filter];

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <ScreenTitle title="錯題本" subtitle="答錯的題目會自動收進來，重測答對就畢業" />
      {state.mistakes.length > 0 ? (
        <Card style={{ marginBottom: 14 }}>
          <View testID="weak-card">
            <View style={styles.rowBetween}>
              <Text style={font.label}>弱點特訓</Text>
              <Text style={styles.weakTotal}>共 {state.mistakes.length} 題錯題</Text>
            </View>
            {weak.length > 0 ? (
              <>
                <Text style={styles.weakHead}>最常錯的文法課</Text>
                {weak.slice(0, 3).map((w) => {
                  const i = GRAMMAR.findIndex((g) => g.id === w.lessonId);
                  return (
                    <View key={w.lessonId} style={styles.weakRow}>
                      <Text style={styles.weakLesson} numberOfLines={1}>
                        第 {i + 1} 課・{GRAMMAR[i]?.titleZh.split('（')[0]}
                      </Text>
                      <Text style={styles.weakCount}>{w.count} 題</Text>
                    </View>
                  );
                })}
                <Button
                  label="針對弱點開刷"
                  icon="flash-outline"
                  tone="dark"
                  onPress={() => {
                    stopSpeaking();
                    navigate('grammar', { grammarDrill: 'weak' });
                  }}
                  testID="weak-drill"
                  style={{ marginTop: 12 }}
                />
              </>
            ) : (
              <>
                <Text style={styles.weakNote}>這些錯題還沒對到特定文法課，先把它們重測一輪</Text>
                <Button label="針對弱點開刷" icon="flash-outline" tone="dark" onPress={() => {
                  setFilter('all');
                  stopSpeaking();
                  setRetest([...state.mistakes]);
                  setRIndex(0);
                  setRAnswers({});
                }} testID="weak-drill" style={{ marginTop: 12 }} />
              </>
            )}
          </View>
        </Card>
      ) : null}

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow} style={{ marginBottom: 14, flexGrow: 0 }}>
        {(['all', ...ORDER] as Filter[])
          .filter((k) => k === 'all' || counts[k] > 0 || filter === k)
          .map((k) => (
            <Pill
              key={k}
              label={`${k === 'all' ? '全部' : SHORT[k as MistakePart]} ${counts[k]}`}
              active={filter === k}
              onPress={() => {
                stopSpeaking();
                setFilter(k);
              }}
            />
          ))}
      </ScrollView>

      {filtered.length === 0 ? (
        <Card style={{ alignItems: 'center', paddingVertical: 40 }}>
          <IconBadge name="sparkles-outline" tone="neutral" size={52} />
          <Text style={[font.h3, { marginTop: 8 }]}>目前沒有錯題</Text>
          <Text style={[font.sub, { marginTop: 4, textAlign: 'center' }]}>
            去「練習」做幾題吧，答錯的題目會自動出現在這裡。
          </Text>
        </Card>
      ) : (
        <>
          <Button
            label={`開始錯題重測（${filtered.length} 題）`}
            icon="refresh-circle"
            tone="dark"
            onPress={startRetest}
            style={{ marginBottom: 16 }}
          />
          {groups.map((g) => {
            const items = filtered.filter((m) => m.part === g);
            if (items.length === 0) return null;
            return (
              <View key={g}>
                <Text style={[font.h3, { marginBottom: 10 }]}>
                  {PART_LABEL[g]}（{items.length}）
                </Text>
                {items.map((m) => (
                  <MistakeItem
                    key={m.key}
                    m={m}
                    open={expanded === m.key}
                    onToggle={() => {
                      stopSpeaking();
                      setExpanded((e) => (e === m.key ? null : m.key));
                    }}
                    onRemove={() => {
                      stopSpeaking();
                      removeMistake(m.key);
                    }}
                  />
                ))}
              </View>
            );
          })}
        </>
      )}
    </ScrollView>
  );
}

function isCorrect(m: Mistake, choice: string): boolean {
  if (m.part === 'vw') return choice === m.qid;
  if (m.part === 'p1') return P1_MAP.get(m.qid)?.answer === choice;
  if (m.part === 'p2') return P2_MAP.get(m.qid)?.answer === choice;
  if (m.part === 'p5') return P5_MAP.get(m.qid)?.answer === choice;
  if (m.part === 'gd') return choice === 'ok';
  if (m.part === 'p6') {
    const f = P6_Q_MAP.get(m.qid);
    return !!f && KEYS[f.blank.answer] === choice;
  }
  if (m.part === 'p3') {
    const f = DIALOGUE_Q_MAP.get(m.qid);
    return !!f && KEYS[f.question.answer] === choice;
  }
  return P7_Q_MAP.get(m.qid)?.question.answer === choice;
}

function RetestCard({
  m,
  selected,
  onSelect,
}: {
  m: Mistake;
  selected: string | null;
  onSelect: (c: string) => void;
}) {
  if (m.part === 'vw') return <WordRetest id={m.qid} selected={selected} onSelect={onSelect} />;
  if (m.part === 'p1') {
    const q = P1_MAP.get(m.qid);
    return q ? <Part1Card q={q} selected={selected} onSelect={onSelect} header="錯題重測｜Part 1" /> : null;
  }
  if (m.part === 'p2') {
    const q = P2_MAP.get(m.qid);
    return q ? <Part2Card q={q} selected={selected} onSelect={onSelect} header="錯題重測｜Part 2" /> : null;
  }
  if (m.part === 'p5') {
    const q = P5_MAP.get(m.qid);
    return q ? <Part5Card q={q} selected={selected} onSelect={onSelect} header="錯題重測｜Part 5" /> : null;
  }
  if (m.part === 'gd') {
    const d = DRILL_MAP.get(m.qid);
    if (!d) return null;
    return (
      <Card>
        <Text style={[font.label, { marginBottom: 12 }]}>錯題重測｜文法{DRILL_KIND_LABEL[d.kind]}</Text>
        <DrillCard drill={d} onAnswered={(ok) => onSelect(ok ? 'ok' : 'x')} />
      </Card>
    );
  }
  if (m.part === 'p6') {
    const f = P6_Q_MAP.get(m.qid);
    if (!f) return null;
    const pickIdx = selected ? KEYS.indexOf(selected) : undefined;
    return (
      <Card>
        <Text style={[font.label, { marginBottom: 10 }]}>錯題重測｜Part 6・第 {f.blank.n} 格</Text>
        <Part6Text passage={f.passage} active={f.blank.n} picks={pickIdx !== undefined ? { [f.blank.n]: pickIdx } : {}} />
        <View style={{ height: 14 }} />
        <ChoiceList choices={f.blank.options.map((o, i) => ({ key: KEYS[i], text: o }))} selected={selected} answer={KEYS[f.blank.answer]} onSelect={onSelect} />
        {selected ? <ExplainBox>{f.blank.explain}</ExplainBox> : null}
      </Card>
    );
  }
  if (m.part === 'p3') {
    const f = DIALOGUE_Q_MAP.get(m.qid);
    if (!f) return null;
    return (
      <Card>
        <Text style={[font.label, { marginBottom: 10 }]}>錯題重測｜Part {f.dialogue.part}・{f.dialogue.title}</Text>
        <DialoguePlayer dialogue={f.dialogue} />
        <Text style={[styles.itemTitle, { marginTop: 14 }]}>{f.question.q}</Text>
        <Text style={[font.sub, { marginBottom: 10 }]}>{f.question.qZh}</Text>
        <ChoiceList choices={f.question.options.map((o, i) => ({ key: KEYS[i], text: o }))} selected={selected} answer={KEYS[f.question.answer]} onSelect={onSelect} />
        {selected ? (
          <>
            <ExplainBox>{f.question.explain}</ExplainBox>
            <Collapsible label="看逐字稿與中文" openLabel="收起逐字稿">
              <DialogueScript dialogue={f.dialogue} />
            </Collapsible>
          </>
        ) : null}
      </Card>
    );
  }
  const found = P7_Q_MAP.get(m.qid);
  if (!found) return null;
  return (
    <Part7Block
      passage={found.passage}
      questions={[found.question]}
      selections={selected ? { [m.qid]: selected } : {}}
      onSelect={(_qid, c) => onSelect(c)}
      header="錯題重測｜Part 7"
    />
  );
}

const KEYS = ['A', 'B', 'C', 'D'];

/** 單字錯題重測：看英文選中文 */
function WordRetest({ id, selected, onSelect }: { id: string; selected: string | null; onSelect: (c: string) => void }) {
  const e = BANK.byId.get(id);
  const choices = useMemo(() => (e ? makeChoices(toQuizItem(e), ALL_QUIZ_ITEMS, 'zh') : []), [e]);
  if (!e) return null;
  const pickedKey = selected ? KEYS[choices.findIndex((c) => c.id === selected)] : null;
  return (
    <Card>
      <Text style={font.label}>錯題重測｜單字</Text>
      <View style={[styles.rowBetween, { marginTop: 10, marginBottom: 14 }]}>
        <Text style={styles.wordBig}>{e.en}</Text>
        <AudioPair text={e.en} />
      </View>
      <ChoiceList
        choices={choices.map((c, i) => ({ key: KEYS[i], text: c.zh }))}
        selected={pickedKey}
        answer={KEYS[choices.findIndex((c) => c.id === id)]}
        onSelect={(k) => onSelect(choices[KEYS.indexOf(k)].id)}
      />
    </Card>
  );
}

function MistakeItem({
  m,
  open,
  onToggle,
  onRemove,
}: {
  m: Mistake;
  open: boolean;
  onToggle: () => void;
  onRemove: () => void;
}) {
  const [speed, setSpeed] = useState<Speed>('normal');
  const [showPassage, setShowPassage] = useState(false);

  let title = '';
  let sub = '';
  let body: React.ReactNode = null;

  if (m.part === 'vw') {
    const e = BANK.byId.get(m.qid);
    if (!e) return null;
    title = e.en;
    sub = e.zh;
    body = (
      <>
        <AudioPair text={e.en} />
        <ExplainBox title="記憶法">{e.hook}</ExplainBox>
        <ExplainBox title="例句" icon="briefcase-outline">{`${e.example}\n${e.exampleZh}`}</ExplainBox>
      </>
    );
  } else if (m.part === 'p1') {
    const q = P1_MAP.get(m.qid);
    if (!q) return null;
    title = q.options[q.answer];
    sub = `照片：${q.scene}`;
    body = (
      <>
        <Image source={VOCAB_IMAGES[q.image]} style={{ width: '100%', aspectRatio: 16 / 9, borderRadius: 12, marginBottom: 10 }} resizeMode="cover" />
        <Text style={styles.answerLine}>
          正確答案：({q.answer}) {q.options[q.answer]}
        </Text>
        {(['A', 'B', 'C', 'D'] as const).map((k) => (
          <Text key={k} style={[styles.optLine, k === q.answer && styles.optCorrect]}>
            ({k}) {q.options[k]}　{q.optionsZh[k]}
          </Text>
        ))}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10, flexWrap: 'wrap' }}>
          <Button
            label="再聽一次"
            icon="volume-high"
            tone="ghost"
            onPress={() => speakSequence((['A', 'B', 'C', 'D'] as const).map((k) => `${k}. ${q.options[k]}`), speed)}
          />
          <SpeedToggle speed={speed} onChange={setSpeed} />
        </View>
        <ExplainBox title="解析">{q.explanation}</ExplainBox>
      </>
    );
  } else if (m.part === 'p2') {
    const q = P2_MAP.get(m.qid);
    if (!q) return null;
    title = q.question;
    sub = q.questionZh;
    body = (
      <>
        <Text style={styles.answerLine}>
          正確答案：({q.answer}) {q.options[q.answer]}
        </Text>
        {(['A', 'B', 'C'] as const).map((k) => (
          <Text key={k} style={[styles.optLine, k === q.answer && styles.optCorrect]}>
            ({k}) {q.options[k]}　{q.optionsZh[k]}
          </Text>
        ))}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10, flexWrap: 'wrap' }}>
          <Button
            label="再聽一次"
            icon="volume-high"
            tone="ghost"
            onPress={() =>
              speakSequence(
                [q.question, `Choice A. ${q.options.A}`, `Choice B. ${q.options.B}`, `Choice C. ${q.options.C}`],
                speed,
              )
            }
          />
          <SpeedToggle speed={speed} onChange={setSpeed} />
        </View>
        <ExplainBox title={`解析｜${q.type}`}>{q.explanation}</ExplainBox>
      </>
    );
  } else if (m.part === 'p5') {
    const q = P5_MAP.get(m.qid);
    if (!q) return null;
    title = q.stem;
    sub = q.stemZh;
    body = (
      <>
        <Tag label={PART5_TOPIC_LABEL[q.topic]} />
        <Text style={[styles.answerLine, { marginTop: 8 }]}>
          正確答案：({q.answer}) {q.options[q.answer]}
        </Text>
        {(['A', 'B', 'C', 'D'] as const).map((k) => (
          <Text key={k} style={[styles.optLine, k === q.answer && styles.optCorrect]}>
            ({k}) {q.options[k]}
          </Text>
        ))}
        <Part5Explain q={q} />
      </>
    );
  } else if (m.part === 'gd') {
    const d = DRILL_MAP.get(m.qid);
    if (!d) return null;
    const li = GRAMMAR.findIndex((g) => g.id === d.lessonId);
    title = drillSentence(d);
    sub = `第 ${li + 1} 課・${DRILL_KIND_LABEL[d.kind]}`;
    body = (
      <>
        <AudioPair text={drillSentence(d)} />
        {d.kind === 'spot_error' ? (
          <Text style={[styles.answerLine, { marginTop: 8 }]}>
            {d.segments[d.wrong]} → {d.fix}
          </Text>
        ) : null}
        <Text style={[styles.optLine, { marginTop: 6 }]}>{d.zh}</Text>
        <ExplainBox title="記住這句">{d.tip}</ExplainBox>
      </>
    );
  } else if (m.part === 'p6') {
    const f = P6_Q_MAP.get(m.qid);
    if (!f) return null;
    const { passage, blank } = f;
    title = `${passage.title}・第 ${blank.n} 格`;
    sub = `${passage.kind}｜Part 6`;
    body = (
      <>
        <Text style={styles.answerLine}>
          正確答案：({KEYS[blank.answer]}) {blank.options[blank.answer]}
        </Text>
        {blank.options.map((o, i) => (
          <Text key={i} style={[styles.optLine, i === blank.answer && styles.optCorrect]}>
            ({KEYS[i]}) {o}
          </Text>
        ))}
        <ExplainBox>{blank.explain}</ExplainBox>
        <View style={styles.passage}>
          <Part6Text passage={passage} active={blank.n} picks={{ [blank.n]: blank.answer }} />
          <View style={styles.sep} />
          <Text style={styles.passageText}>{passage.zh}</Text>
        </View>
      </>
    );
  } else if (m.part === 'p3') {
    const f = DIALOGUE_Q_MAP.get(m.qid);
    if (!f) return null;
    const { dialogue, question: q } = f;
    title = q.q;
    sub = `Part ${dialogue.part}｜${dialogue.title}`;
    body = (
      <>
        <Text style={styles.answerLine}>
          正確答案：({KEYS[q.answer]}) {q.options[q.answer]}
        </Text>
        {q.options.map((o, i) => (
          <Text key={i} style={[styles.optLine, i === q.answer && styles.optCorrect]}>
            ({KEYS[i]}) {o}
          </Text>
        ))}
        <ExplainBox>{q.explain}</ExplainBox>
        <View style={{ marginTop: 10 }}>
          <DialoguePlayer dialogue={dialogue} />
        </View>
        <View style={styles.passage}>
          <DialogueScript dialogue={dialogue} />
        </View>
      </>
    );
  } else {
    const found = P7_Q_MAP.get(m.qid);
    if (!found) return null;
    const { passage, question: q } = found;
    title = q.question;
    sub = `${passage.kind}｜${passage.title}`;
    body = (
      <>
        <Text style={styles.answerLine}>
          正確答案：({q.answer}) {q.options[q.answer]}
        </Text>
        {(['A', 'B', 'C', 'D'] as const).map((k) => (
          <Text key={k} style={[styles.optLine, k === q.answer && styles.optCorrect]}>
            ({k}) {q.options[k]}
          </Text>
        ))}
        <ExplainBox>{q.explanation}</ExplainBox>
        <ExplainBox title="關鍵字在哪裡找">{q.tip}</ExplainBox>
        <Button
          label={showPassage ? '收起文章' : '看原文與中文翻譯'}
          tone="ghost"
          onPress={() => setShowPassage((v) => !v)}
          style={{ marginTop: 10 }}
        />
        {showPassage ? (
          <View style={styles.passage}>
            <Text style={styles.passageText}>{passage.text}</Text>
            <View style={styles.sep} />
            <Text style={styles.passageText}>{passage.zh}</Text>
          </View>
        ) : null}
      </>
    );
  }

  return (
    <Card>
      <Pressable onPress={onToggle} accessibilityRole="button">
        <View style={styles.rowBetween}>
          <Tag label={`答錯 ${m.wrongCount} 次`} tone="danger" />
          <Text style={styles.link}>{open ? '收合' : '看解析'}</Text>
        </View>
        <Text style={styles.itemTitle}>{title}</Text>
        <Text style={font.sub}>{sub}</Text>
      </Pressable>
      {open ? (
        <View style={{ marginTop: 10 }}>
          {body}
          <Button label="我已經會了，移除" tone="danger" icon="trash" onPress={onRemove} style={{ marginTop: 14 }} />
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 40 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  link: { fontSize: 14, fontWeight: '700', color: colors.primary },
  itemTitle: { fontSize: 17, lineHeight: 25, fontWeight: '600', color: colors.text, marginTop: 10, marginBottom: 2 },
  answerLine: { fontSize: 16, fontWeight: '800', color: colors.successDark, marginBottom: 6 },
  optLine: { fontSize: 15, lineHeight: 23, color: colors.textSub },
  optCorrect: { color: colors.successDark, fontWeight: '700' },
  passage: { backgroundColor: colors.bg, borderRadius: radius.md, padding: 12, marginTop: 10 },
  passageText: { fontSize: 14.5, lineHeight: 22, color: colors.text },
  wordBig: { fontSize: 28, fontWeight: '700', color: colors.text, flexShrink: 1 },
  sep: { height: 1, backgroundColor: colors.border, marginVertical: 10 },
  filterRow: { gap: 8, paddingRight: 8 },
  weakTotal: { fontSize: 13, color: colors.textSub, fontWeight: '600' },
  weakHead: { fontSize: 13, color: colors.textMuted, marginTop: 12, marginBottom: 4 },
  weakRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 7, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.divider },
  weakLesson: { flex: 1, fontSize: 15, fontWeight: '600', color: colors.text },
  weakCount: { fontSize: 14, fontWeight: '700', color: colors.dangerDark, fontVariant: ['tabular-nums'] },
  weakNote: { fontSize: 14, lineHeight: 21, color: colors.textSub, marginTop: 8 },
});
