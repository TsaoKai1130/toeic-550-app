import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, View, type TextStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { speak, stopSpeaking } from '../audio';
import { Button, Collapsible, IconBadge, LevelSwitcher, LevelTag, ProgressBar, ScreenTitle, SectionLabel, SpeakIcon } from '../components/ui';
import { DrillSession } from '../components/GrammarDrill';
import { GRAMMAR, type GrammarLesson } from '../data/grammar';
import { DRILL_MAP, drillsFor, type GrammarDrill } from '../data/grammarDrills';
import { GRAMMAR_IMAGES } from '../data/grammarImages';
import type { Level } from '../data/levels';
import { useNav } from '../nav';
import { useStore, type AppState } from '../store';
import { colors, radius, shadow } from '../theme';

const TOTAL = 5;
/** 上課時頂端的小標題：拿掉括號補充，太長就只留冒號前面 */
const shortTitle = (t: string) => {
  const x = t.replace(/（.*$/, '');
  return x.length > 20 ? x.split('：')[0] : x;
};
const plainText = (t: string) => t.replace(/\*\*/g, '');

export function GrammarScreen() {
  const { state } = useStore();
  const { params, setFocus } = useNav();
  const [openId, setOpenId] = useState<string | null>(null);
  /** 刷題中：課程 id，或 'weak'（弱點特訓） */
  const [drillId, setDrillId] = useState<string | null>(null);
  const [weakItems, setWeakItems] = useState<GrammarDrill[]>([]);

  useEffect(() => {
    if (params.grammarDrill === 'weak') {
      setWeakItems(weakDrills(state));
      setOpenId(null);
      setDrillId('weak');
    } else if (params.grammarDrill) {
      setOpenId(null);
      setDrillId(params.grammarDrill);
    } else if (params.grammarLesson) {
      setDrillId(null);
      setOpenId(params.grammarLesson);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.nonce, params.grammarLesson, params.grammarDrill]);

  // 用 layout effect：進入課程的第一幀就藏起分頁列，避免閃一下
  useLayoutEffect(() => {
    setFocus(openId !== null || drillId !== null);
  }, [openId, drillId, setFocus]);

  useEffect(() => () => stopSpeaking(), []);

  // 依目前選的等級顯示：550＝8 課、750＝14 課、900＝20 課
  const visible = GRAMMAR.filter((g) => g.level <= state.level);
  const learned = visible.filter((g) => state.grammarRead[g.id]).length;
  const tiers = ([900, 750, 550] as Level[]).filter((lv) => lv <= state.level);
  const idx = GRAMMAR.findIndex((g) => g.id === openId);
  const lesson = idx >= 0 ? GRAMMAR[idx] : null;

  if (drillId) {
    const dIdx = GRAMMAR.findIndex((g) => g.id === drillId);
    const dLesson = dIdx >= 0 ? GRAMMAR[dIdx] : null;
    const nextLesson = dLesson && dIdx < GRAMMAR.length - 1 && GRAMMAR[dIdx + 1].level <= state.level ? GRAMMAR[dIdx + 1] : null;
    const items = drillId === 'weak' ? weakItems : drillsFor(drillId);
    return (
      <DrillSession
        key={drillId}
        title={dLesson ? `第 ${dIdx + 1} 課刷題・${shortTitle(dLesson.titleZh)}` : `弱點特訓・${items.length} 題`}
        items={items}
        lessonId={dLesson ? dLesson.id : undefined}
        weakMode={drillId === 'weak'}
        onExit={() => {
          stopSpeaking();
          setDrillId(null);
        }}
        onNextLesson={nextLesson ? () => setDrillId(nextLesson.id) : undefined}
      />
    );
  }

  if (lesson) {
    return (
      <StepFlow
        key={lesson.id}
        lesson={lesson}
        index={idx}
        onDrill={() => {
          stopSpeaking();
          setOpenId(null);
          setDrillId(lesson.id);
        }}
        onClose={() => {
          stopSpeaking();
          setOpenId(null);
        }}
        onNext={idx < GRAMMAR.length - 1 && GRAMMAR[idx + 1].level <= state.level ? () => setOpenId(GRAMMAR[idx + 1].id) : undefined}
      />
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <ScreenTitle title="文法" subtitle={`${visible.length} 堂小課，每課 5 步，點著學`} showSearch />
      <LevelSwitcher />
      <View style={styles.progressRow}>
        <Text style={styles.progressText} testID="grammar-progress">
          已學會 {learned} / {visible.length}
        </Text>
        <View style={{ flex: 1, marginLeft: 12 }}>
          <ProgressBar value={visible.length ? learned / visible.length : 0} color={colors.ink} />
        </View>
      </View>
      {tiers.map((lv) => {
        const group = GRAMMAR.filter((g) => g.level === lv);
        const done = group.filter((g) => state.grammarRead[g.id]).length;
        return (
          <View key={lv} testID={`tier-${lv}`}>
            {state.level > 550 ? (
              <SectionLabel right={<Text style={styles.progressText}>{done} / {group.length}</Text>}>
                {lv === 900 ? '900 金色' : lv === 750 ? '750 進階' : '550 基礎'}
              </SectionLabel>
            ) : null}
            <View style={[styles.listCard, { marginBottom: 18 }]}>
              {group.map((g, k) => {
                const read = !!state.grammarRead[g.id];
                const no = GRAMMAR.findIndex((x) => x.id === g.id) + 1;
                return (
                  <View key={g.id}>
                    {k > 0 ? <View style={styles.listDivider} /> : null}
                    <Pressable
                      onPress={() => setOpenId(g.id)}
                      accessibilityRole="button"
                      testID={`lesson-${g.id}`}
                      style={({ pressed }) => [styles.lessonRow, pressed && { backgroundColor: colors.neutralTint }]}
                    >
                      <View style={styles.thumbWrap}>
                        {GRAMMAR_IMAGES[g.id] ? (
                          <Image source={GRAMMAR_IMAGES[g.id]} style={styles.thumb} resizeMode="cover" testID={`grammar-thumb-${g.id}`} accessibilityIgnoresInvertColors />
                        ) : (
                          <View style={styles.thumb} />
                        )}
                        <View style={[styles.num, read && styles.numRead]}>
                          {read ? <Ionicons name="checkmark" size={12} color="#fff" /> : <Text style={styles.numText}>{no}</Text>}
                        </View>
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.lessonTitle}>{g.titleZh}</Text>
                        <View style={styles.hookRow}>
                          <LevelTag level={g.level} />
                          <Text style={styles.lessonHook} numberOfLines={1}>
                            {g.steps.core.note}
                          </Text>
                        </View>
                      </View>
                      <DrillPill stat={state.drill[g.id]} total={drillsFor(g.id).length} onPress={() => setDrillId(g.id)} testID={`drill-pill-${g.id}`} />
                    </Pressable>
                  </View>
                );
              })}
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

/** 列表上的「刷題」小按鈕：顯示最佳成績，滿分換成星星 */
function DrillPill({ stat, total, onPress, testID }: { stat?: AppState['drill'][string]; total: number; onPress: () => void; testID: string }) {
  const best = stat?.best ?? 0;
  const perfect = !!stat && best >= total;
  return (
    <Pressable
      onPress={onPress}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityLabel={`刷題 ${best} / ${total}`}
      testID={testID}
      style={({ pressed }) => [styles.drillPill, perfect && styles.drillPillDone, pressed && { opacity: 0.75 }]}
    >
      {perfect ? <Ionicons name="star" size={11} color="#fff" /> : null}
      <Text style={[styles.drillPillText, perfect && { color: '#fff' }]}>{perfect ? `${best}/${total}` : `刷題 ${best}/${total}`}</Text>
    </Pressable>
  );
}

/** 弱點特訓：先放錯題本裡的文法刷題，再從最弱的課補題，湊到 10 題以上 */
export function weakLessons(state: AppState): { lessonId: string; count: number }[] {
  const m = new Map<string, number>();
  for (const x of state.mistakes) if (x.grammarLessonId) m.set(x.grammarLessonId, (m.get(x.grammarLessonId) ?? 0) + 1);
  return [...m.entries()].map(([lessonId, count]) => ({ lessonId, count })).sort((a, b) => b.count - a.count);
}
function weakDrills(state: AppState): GrammarDrill[] {
  const missed = state.mistakes.filter((x) => x.part === 'gd').map((x) => DRILL_MAP.get(x.qid)).filter((d): d is GrammarDrill => !!d);
  const lessons = weakLessons(state);
  const rank = new Map(lessons.map((l, i) => [l.lessonId, i]));
  missed.sort((a, b) => (rank.get(a.lessonId) ?? 99) - (rank.get(b.lessonId) ?? 99));
  const out = [...missed];
  const have = new Set(out.map((d) => d.id));
  for (const l of lessons) {
    if (out.length >= 10) break;
    for (const d of drillsFor(l.lessonId)) {
      if (out.length >= 10) break;
      if (!have.has(d.id)) {
        out.push(d);
        have.add(d.id);
      }
    }
  }
  return out.slice(0, 20);
}

/** 把 **字** 標成藍色 */
function Hi({ text, style, hl }: { text: string; style: TextStyle; hl?: TextStyle }) {
  const parts = text.split('**');
  return (
    <Text style={style}>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <Text key={i} style={[{ color: colors.primary }, hl]}>
            {p}
          </Text>
        ) : (
          p
        ),
      )}
    </Text>
  );
}

function StepLabel({ text }: { text: string }) {
  return <Text style={styles.stepLabel}>{text}</Text>;
}

function Feedback({ ok, text }: { ok: boolean; text: string }) {
  return (
    <View style={styles.feedback} accessibilityLiveRegion="polite">
      <Ionicons name={ok ? 'checkmark-circle' : 'close-circle'} size={20} color={ok ? colors.success : colors.danger} />
      <Text style={[styles.feedbackText, { color: ok ? colors.successDark : colors.dangerDark }]}>{text}</Text>
    </View>
  );
}

function Choice({
  label,
  state,
  onPress,
  disabled,
  testID,
}: {
  label: string;
  state: 'idle' | 'good' | 'bad' | 'dim';
  onPress: () => void;
  disabled: boolean;
  testID?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      testID={testID}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.choice,
        state === 'good' && styles.choiceGood,
        state === 'bad' && styles.choiceBad,
        state === 'dim' && { opacity: 0.45 },
        pressed && { backgroundColor: colors.neutralTint },
      ]}
    >
      <Text
        style={[
          styles.choiceText,
          state === 'good' && { color: colors.successDark },
          state === 'bad' && { color: colors.dangerDark },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const choiceState = (i: number, answer: number, pick: number | null): 'idle' | 'good' | 'bad' | 'dim' => {
  if (pick === null) return 'idle';
  if (i === answer) return 'good';
  if (i === pick) return 'bad';
  return 'dim';
};

/** 一句有空格的英文：答完會把正確答案填進去 */
function Blank({ before, after, fill }: { before: string; after: string; fill?: string }) {
  return (
    <Text style={styles.blankLine}>
      {before ? `${before} ` : ''}
      <Text style={fill ? styles.blankFilled : styles.blank}>{fill ?? '_____'}</Text>
      {after ? (/^[.,?!]/.test(after) ? after : ` ${after}`) : ''}
    </Text>
  );
}

function StepFlow({
  lesson,
  index,
  onClose,
  onNext,
  onDrill,
}: {
  lesson: GrammarLesson;
  index: number;
  onClose: () => void;
  onNext?: () => void;
  onDrill: () => void;
}) {
  const insets = useSafeAreaInsets();
  const { markGrammar } = useStore();
  const [step, setStep] = useState(0);
  const [warm, setWarm] = useState<number | null>(null);
  const [fin, setFin] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const [zoom, setZoom] = useState(false);
  const s = lesson.steps;
  const art: number | undefined = GRAMMAR_IMAGES[lesson.id];
  const hasArt = art !== undefined;

  useEffect(() => {
    stopSpeaking();
  }, [step]);

  const pickFinal = (i: number) => {
    setFin(i);
    markGrammar(lesson.id);
  };

  const [stemBefore, stemAfter] = s.final.stem.split('____').map((x) => x.trim());

  let body: React.ReactNode;
  if (done) {
    body = (
      <View style={{ alignItems: 'center' }}>
        <IconBadge name="checkmark" tone="dark" solid size={72} />
        <Text style={styles.doneTitle}>已學會</Text>
        <Text style={styles.doneSub}>{lesson.titleZh}</Text>
        <View style={styles.doneNote}>
          <Hi text={s.core.note} style={styles.doneNoteText} />
        </View>
      </View>
    );
  } else if (step === 0) {
    body = (
      <View>
        {art ? (
          <Pressable onPress={() => setZoom(true)} accessibilityRole="imagebutton" accessibilityLabel="放大插畫" style={styles.banner} testID="grammar-illustration">
            <Image source={art} style={styles.bannerImg} resizeMode="cover" accessibilityIgnoresInvertColors />
            <View style={styles.bannerZoom}>
              <Ionicons name="expand-outline" size={14} color="#fff" />
            </View>
          </Pressable>
        ) : null}
        <StepLabel text="只記這件事" />
        {s.core.rows.map((r, i) => (
          <View key={i} style={[styles.coreRow, hasArt && styles.coreRowTight, i > 0 && { marginTop: art ? 8 : 12 }]}>
            <Hi text={r.en} style={styles.coreEn} />
            <Ionicons name="arrow-down" size={16} color={colors.textMuted} style={{ marginVertical: 4 }} />
            <Hi text={r.zh} style={styles.coreZh} />
          </View>
        ))}
        <Text style={[styles.note, hasArt && { marginTop: 12 }]}>{s.core.note}</Text>
        <View style={{ alignItems: 'center', marginTop: art ? 4 : 10 }}>
          <Collapsible label="看英文說明" openLabel="收起英文說明" testID="gstep-en">
            <Text style={styles.noteEn}>{s.core.noteEn}</Text>
          </Collapsible>
        </View>
      </View>
    );
  } else if (step === 1) {
    body = (
      <View>
        <StepLabel text="每個字直接對照" />
        {s.mapping.map((words, i) => (
          <View key={i} style={[styles.mapCard, i > 0 && { marginTop: 14 }]}>
            <View style={styles.mapWords}>
              {words.map((w, k) => (
                <View key={k} style={styles.mapWord}>
                  <Text style={[styles.mapEn, w.key && { color: colors.primary }]}>{w.en}</Text>
                  <Text style={[styles.mapZh, w.key && { color: colors.primary }]}>{w.zh}</Text>
                </View>
              ))}
            </View>
            <SpeakIcon text={words.map((w) => w.en).join(' ')} size={36} />
          </View>
        ))}
        <Text style={styles.note}>藍色字就是這課的重點</Text>
      </View>
    );
  } else if (step === 2) {
    body = (
      <View>
        <StepLabel text="生活中這樣說" />
        <Hi text={s.daily.en} style={styles.dailyEn} />
        <Text style={styles.dailyZh}>{s.daily.zh}</Text>
        <View style={styles.audioRow}>
          <Button label="正常發音" icon="volume-high" tone="outline" onPress={() => speak(plainText(s.daily.en), 'normal')} style={{ flex: 1 }} />
          <Button label="0.75x 慢速" icon="play-back" tone="outline" onPress={() => speak(plainText(s.daily.en), 'slow')} style={{ flex: 1 }} />
        </View>
        <View style={styles.cmp}>
          <View style={styles.cmpLine}>
            <Ionicons name="close-circle" size={18} color={colors.danger} />
            <Text style={[styles.cmpText, styles.cmpWrong]}>{s.daily.wrong}</Text>
          </View>
          <View style={styles.cmpLine}>
            <Ionicons name="checkmark-circle" size={18} color={colors.success} />
            <Text style={[styles.cmpText, { color: colors.successDark }]}>{s.daily.right}</Text>
          </View>
        </View>
      </View>
    );
  } else if (step === 3) {
    const w = s.warmup;
    body = (
      <View>
        <StepLabel text="試試看（二選一）" />
        <Hi text={`「${w.zh}」`} style={styles.qZh} hl={{ fontWeight: '700' }} />
        <Blank before={w.before} after={w.after} fill={warm !== null ? w.options[w.answer] : undefined} />
        <View style={styles.twoRow}>
          {w.options.map((o, i) => (
            <View key={o} style={{ flex: 1 }}>
              <Choice label={o} state={choiceState(i, w.answer, warm)} disabled={warm !== null} onPress={() => setWarm(i)} testID={`warm-opt-${i}`} />
            </View>
          ))}
        </View>
        {warm !== null ? <Feedback ok={warm === w.answer} text={warm === w.answer ? w.right : w.wrong} /> : <View style={styles.feedbackSpace} />}
      </View>
    );
  } else {
    const f = s.final;
    body = (
      <View>
        <StepLabel text="最後一題" />
        <Blank before={stemBefore} after={stemAfter} fill={fin !== null ? f.options[f.answer] : undefined} />
        <Text style={styles.finalZh}>{f.zh}</Text>
        <View style={{ gap: 10, marginTop: 22 }}>
          {f.options.map((o, i) => (
            <Choice key={o} label={o} state={choiceState(i, f.answer, fin)} disabled={fin !== null} onPress={() => pickFinal(i)} testID={`final-opt-${i}`} />
          ))}
        </View>
        {fin !== null ? <Feedback ok={fin === f.answer} text={fin === f.answer ? f.right : f.wrong} /> : <View style={styles.feedbackSpace} />}
      </View>
    );
  }

  const primary = (() => {
    if (done) return null;
    if (step === 0 || step === 1) return { label: '下一步', disabled: false, go: () => setStep(step + 1) };
    if (step === 2) return { label: '懂了，繼續', disabled: false, go: () => setStep(3) };
    if (step === 3) return { label: '下一題', disabled: warm === null, go: () => setStep(4) };
    return { label: '完成這課', disabled: fin === null, go: () => setDone(true) };
  })();

  return (
    <View style={styles.flow}>
      <View style={styles.flowTop}>
        <Pressable onPress={onClose} hitSlop={10} accessibilityRole="button" accessibilityLabel="關閉，回文法列表" testID="gstep-close" style={styles.closeBtn}>
          <Ionicons name="close" size={24} color={colors.textSub} />
        </Pressable>
        <View style={styles.segs}>
          {Array.from({ length: TOTAL }).map((_, i) => (
            <View key={i} style={[styles.seg, (done || i <= step) && styles.segOn]} />
          ))}
        </View>
        <Text style={styles.stepCount}>{done ? '完成' : `${step + 1} / ${TOTAL}`}</Text>
      </View>
      <Text style={styles.flowTitle} numberOfLines={1}>
        第 {index + 1} 課・{shortTitle(lesson.titleZh)}
      </Text>

      <View style={styles.flowBody} testID="gstep-body">
        <View testID="gstep-content">{body}</View>
      </View>

      <View style={[styles.flowBottom, { paddingBottom: Math.max(insets.bottom, 16) + 8 }]}>
        {primary ? (
          <Button label={primary.label} tone="dark" disabled={primary.disabled} onPress={primary.go} testID="gstep-next" style={styles.bigBtn} />
        ) : (
          <View style={{ gap: 10 }}>
            <Button label={`馬上連刷這課 ${drillsFor(lesson.id).length} 題`} icon="flash-outline" tone="dark" onPress={onDrill} testID="gstep-drill" style={styles.bigBtn} />
            <View style={{ flexDirection: 'row', gap: 10 }}>
              {onNext ? <Button label="下一課" icon="arrow-forward" tone="outline" onPress={onNext} testID="gstep-next-lesson" style={[styles.bigBtn, { flex: 1 }]} /> : null}
              <Button label="回文法列表" tone="outline" onPress={onClose} testID="gstep-done-list" style={[styles.bigBtn, { flex: 1 }]} />
            </View>
          </View>
        )}
      </View>

      {art ? (
        <Modal visible={zoom} transparent animationType="fade" onRequestClose={() => setZoom(false)}>
          <Pressable style={styles.zoomBg} onPress={() => setZoom(false)} accessibilityLabel="關閉插畫" testID="grammar-zoom">
            <Image source={art} style={styles.zoomImg} resizeMode="contain" />
            <View style={styles.zoomClose}>
              <Ionicons name="close" size={22} color="#fff" />
            </View>
          </Pressable>
        </Modal>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 40 },
  progressRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  progressText: { fontSize: 13, fontWeight: '600', color: colors.textSub },
  listCard: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    ...shadow,
  },
  listDivider: { height: 1, backgroundColor: colors.divider, marginLeft: 102 },
  thumbWrap: { width: 72, height: 44 },
  drillPill: { flexDirection: 'row', alignItems: 'center', gap: 3, height: 28, paddingHorizontal: 10, borderRadius: 14, borderWidth: 1, borderColor: colors.primaryLine, backgroundColor: colors.primarySoft },
  drillPillDone: { backgroundColor: colors.ink, borderColor: colors.ink },
  drillPillText: { fontSize: 12, fontWeight: '700', color: colors.primaryDark, fontVariant: ['tabular-nums'] },
  thumb: { width: 72, height: 44, borderRadius: 10, backgroundColor: colors.slateSoft },
  lessonRow: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 15, paddingHorizontal: 16 },
  num: {
    position: 'absolute',
    left: -6,
    top: -6,
    minWidth: 22,
    height: 22,
    paddingHorizontal: 4,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.card,
    backgroundColor: colors.slateSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numRead: { backgroundColor: colors.ink },
  numText: { fontSize: 11, fontWeight: '700', color: colors.text, fontVariant: ['tabular-nums'] },
  lessonTitle: { fontSize: 15.5, fontWeight: '600', color: colors.text, lineHeight: 21 },
  hookRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  lessonHook: { fontSize: 13, color: colors.textSub, flexShrink: 1 },
  flow: { flex: 1, backgroundColor: colors.bg },
  flowTop: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingTop: 14 },
  closeBtn: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center', marginLeft: -4 },
  segs: { flex: 1, flexDirection: 'row', gap: 5 },
  seg: { flex: 1, height: 6, borderRadius: 3, backgroundColor: colors.border },
  segOn: { backgroundColor: colors.ink },
  stepCount: { fontSize: 13, fontWeight: '600', color: colors.textSub, minWidth: 34, textAlign: 'right', fontVariant: ['tabular-nums'] },
  flowTitle: { fontSize: 13, color: colors.textMuted, paddingHorizontal: 20, marginTop: 10, textAlign: 'center' },
  flowBody: { flex: 1, justifyContent: 'center', paddingHorizontal: 24 },
  flowBottom: { paddingHorizontal: 20, paddingTop: 12 },
  bigBtn: { minHeight: 54 },
  banner: { height: 112, borderRadius: 16, overflow: 'hidden', marginBottom: 14, backgroundColor: colors.slateSoft },
  bannerImg: { width: '100%', height: '100%' },
  bannerZoom: { position: 'absolute', right: 8, bottom: 8, width: 26, height: 26, borderRadius: 13, backgroundColor: 'rgba(10,10,12,0.55)', alignItems: 'center', justifyContent: 'center' },
  coreRowTight: { paddingVertical: 12 },
  zoomBg: { flex: 1, backgroundColor: 'rgba(10,10,12,0.92)', alignItems: 'center', justifyContent: 'center', padding: 12 },
  zoomImg: { width: '100%', aspectRatio: 16 / 9, maxWidth: 900, borderRadius: 12 },
  zoomClose: { position: 'absolute', top: 48, right: 20, width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center' },
  stepLabel: { fontSize: 13, fontWeight: '600', color: colors.textMuted, textAlign: 'center', marginBottom: 18, letterSpacing: 0.5 },
  coreRow: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  coreEn: { fontSize: 32, fontWeight: '700', color: colors.text, letterSpacing: -0.5, textAlign: 'center' },
  coreZh: { fontSize: 22, fontWeight: '600', color: colors.text, textAlign: 'center' },
  note: { fontSize: 15, color: colors.textSub, textAlign: 'center', marginTop: 20 },
  noteEn: { fontSize: 14, lineHeight: 21, color: colors.textSub, textAlign: 'center', maxWidth: 300 },
  mapCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 16,
  },
  mapWords: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', columnGap: 14, rowGap: 10 },
  mapWord: { alignItems: 'center' },
  mapEn: { fontSize: 22, fontWeight: '700', color: colors.text },
  mapZh: { fontSize: 13.5, color: colors.textSub, marginTop: 3 },
  dailyEn: { fontSize: 27, lineHeight: 36, fontWeight: '700', color: colors.text, textAlign: 'center', letterSpacing: -0.3 },
  dailyZh: { fontSize: 17, color: colors.textSub, textAlign: 'center', marginTop: 10 },
  audioRow: { flexDirection: 'row', gap: 10, marginTop: 26 },
  cmp: { marginTop: 26, alignItems: 'center', gap: 8 },
  cmpLine: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cmpText: { fontSize: 15.5, fontWeight: '500' },
  cmpWrong: { color: colors.textMuted, textDecorationLine: 'line-through' },
  qZh: { fontSize: 19, color: colors.textSub, textAlign: 'center' },
  blankLine: { fontSize: 28, lineHeight: 38, fontWeight: '700', color: colors.text, textAlign: 'center', marginTop: 14 },
  blank: { color: colors.textMuted },
  blankFilled: { color: colors.primary, textDecorationLine: 'underline' },
  finalZh: { fontSize: 16, color: colors.textSub, textAlign: 'center', marginTop: 8 },
  twoRow: { flexDirection: 'row', gap: 12, marginTop: 30 },
  choice: {
    minHeight: 60,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  choiceGood: { borderColor: colors.success, backgroundColor: colors.successSoft },
  choiceBad: { borderColor: colors.danger, backgroundColor: colors.dangerSoft },
  choiceText: { fontSize: 20, fontWeight: '600', color: colors.text },
  feedback: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 20, minHeight: 24 },
  feedbackSpace: { height: 44 },
  feedbackText: { fontSize: 16, fontWeight: '600' },
  doneTitle: { fontSize: 30, fontWeight: '700', color: colors.text, marginTop: 20 },
  doneSub: { fontSize: 15, color: colors.textSub, marginTop: 6, textAlign: 'center' },
  doneNote: { marginTop: 26, paddingVertical: 14, paddingHorizontal: 18, borderRadius: 16, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  doneNoteText: { fontSize: 16, fontWeight: '600', color: colors.text, textAlign: 'center' },
});
