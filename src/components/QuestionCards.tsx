import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { speakSequence, stopSpeaking, type Speed } from '../audio';
import type { Part2Question } from '../data/part2';
import type { Part1Question } from '../data/listeningPart1';
import { VOCAB_IMAGES } from '../data/vocabImages';
import { GRAMMAR } from '../data/grammar';
import { PART5_TOPIC_LABEL, type Part5Question } from '../data/part5';
import { useNav } from '../nav';
import type { Part7Doc, Part7Passage, Part7Question } from '../data/part7';
import { colors, font, radius } from '../theme';
import { ChoiceList, type Choice } from './ChoiceList';
import { Button, Card, Collapsible, Divider, ExplainBox, IconBadge, RichText, SpeedToggle, Tag } from './ui';

const TYPE_HINT: Record<string, string> = {
  Where: '聽「地點」',
  When: '聽「時間」',
  Who: '聽「人」',
  What: '聽「東西／事情」',
  'What time': '聽「幾點」',
  Why: '聽「原因」',
  How: '聽「方法」',
  'How much': '聽「價錢／數量」',
  'How long': '聽「多久」',
  'How often': '聽「頻率」',
  'Yes/No': '先聽 Yes / No 再聽補充',
  Offer: '聽「主動幫忙」的客氣回應',
  Request: '聽「請求」的同意或拒絕',
  Suggestion: '這是「提議」，不是問原因',
  Choice: '二選一，不能回答 Yes/No',
  'Tag question': '確認「對不對」',
  Which: '聽「哪一個」',
  Whose: '聽「誰的」',
};

export function ResultBanner({ correct, answer }: { correct: boolean; answer: string }) {
  return (
    <View style={styles.banner}>
      <Ionicons
        name={correct ? 'checkmark-circle' : 'close-circle'}
        size={22}
        color={correct ? colors.success : colors.danger}
      />
      <View style={{ flex: 1 }}>
        <Text style={[styles.bannerText, { color: correct ? colors.successDark : colors.dangerDark }]}>
          {correct ? '答對了' : `正確答案是 ${answer}`}
        </Text>
        {!correct ? <Text style={styles.bannerSub}>已加入錯題本，之後可以重測</Text> : null}
      </View>
    </View>
  );
}

// ---------------- Part 1 ----------------
export function Part1Card({
  q,
  selected,
  onSelect,
  header,
}: {
  q: Part1Question;
  selected: string | null;
  onSelect: (choice: string) => void;
  header?: string;
}) {
  const [speed, setSpeed] = useState<Speed>('normal');
  const [playing, setPlaying] = useState(false);
  const [peek, setPeek] = useState(false);
  useEffect(() => () => stopSpeaking(), []);

  const play = () => {
    setPlaying(true);
    speakSequence(
      (['A', 'B', 'C', 'D'] as const).map((k) => `${k}. ${q.options[k]}`),
      speed,
      900,
      () => setPlaying(false),
    );
  };
  const stop = () => {
    stopSpeaking();
    setPlaying(false);
  };
  const answered = selected !== null;
  const showText = peek || answered;
  const choices: Choice[] = (['A', 'B', 'C', 'D'] as const).map((k) => ({ key: k, text: q.options[k], sub: q.optionsZh[k] }));

  return (
    <Card>
      <View style={styles.headRow}>
        <Tag label={header ?? 'Part 1 照片描述'} />
        {answered ? <Tag label={q.scene} tone="blue" /> : null}
      </View>
      <Image source={VOCAB_IMAGES[q.image]} style={styles.photo} resizeMode="cover" accessibilityLabel="題目照片" testID="p1-photo" />
      <View style={styles.p1Bar}>
        <Pressable
          onPress={playing ? stop : play}
          accessibilityRole="button"
          accessibilityLabel={playing ? '停止播放' : '播放 A 到 D'}
          testID="p1-play"
          style={({ pressed }) => [styles.p1Play, playing && { backgroundColor: colors.danger }, pressed && { opacity: 0.85 }]}
        >
          <Ionicons name={playing ? 'stop' : 'play'} size={20} color="#fff" />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={styles.p1Title}>{playing ? '播放中…' : '播放 (A)–(D)'}</Text>
          <Text style={font.sub}>選最符合照片的一句</Text>
        </View>
        <View style={styles.speedWrap}>
          {(['slow', 'normal'] as Speed[]).map((sp) => (
            <Pressable
              key={sp}
              onPress={() => setSpeed(sp)}
              accessibilityRole="button"
              accessibilityState={{ selected: speed === sp }}
              testID={`p1-speed-${sp}`}
              style={[styles.speedBtn, speed === sp && styles.speedOn]}
            >
              <Text style={[styles.speedText, speed === sp && { color: '#fff' }]}>{sp === 'slow' ? '0.75x' : '1.0x'}</Text>
            </Pressable>
          ))}
        </View>
      </View>
      {!showText ? (
        <Pressable onPress={() => setPeek(true)} style={styles.peek} accessibilityRole="button" testID="p1-peek">
          <Ionicons name="eye-outline" size={16} color={colors.textSub} />
          <Text style={styles.peekText}>顯示選項文字（先用耳朵聽更有效）</Text>
        </Pressable>
      ) : null}
      <ChoiceList choices={choices} selected={selected} answer={q.answer} onSelect={onSelect} hideText={!showText} />
      {answered ? (
        <>
          <ResultBanner correct={selected === q.answer} answer={q.answer} />
          <ExplainBox title="解析">{q.explanation}</ExplainBox>
        </>
      ) : null}
    </Card>
  );
}

// ---------------- Part 2 ----------------
export function Part2Card({
  q,
  selected,
  onSelect,
  header,
}: {
  q: Part2Question;
  selected: string | null;
  onSelect: (choice: string) => void;
  header?: string;
}) {
  const [speed, setSpeed] = useState<Speed>('normal');
  const [playing, setPlaying] = useState(false);
  const [peek, setPeek] = useState(false);

  useEffect(() => () => stopSpeaking(), []);

  const play = () => {
    setPlaying(true);
    speakSequence(
      [q.question, `Choice A. ${q.options.A}`, `Choice B. ${q.options.B}`, `Choice C. ${q.options.C}`],
      speed,
      900,
      () => setPlaying(false),
    );
  };
  const stop = () => {
    stopSpeaking();
    setPlaying(false);
  };

  const answered = selected !== null;
  const showText = peek || answered;
  const choices: Choice[] = (['A', 'B', 'C'] as const).map((k) => ({
    key: k,
    text: q.options[k],
    sub: q.optionsZh[k],
  }));

  return (
    <Card>
      <View style={styles.headRow}>
        <Tag label={header ?? 'Part 2'} />
        {answered ? <Tag label={`${q.type}：${TYPE_HINT[q.type] ?? '抓關鍵字'}`} tone="blue" /> : null}
      </View>

      <View style={styles.audioArea}>
        <IconBadge name="headset-outline" tone="blue" size={44} />
        <Text style={styles.audioTitle}>先聽題目，再選答案</Text>
        <Text style={[font.sub, { textAlign: 'center' }]}>依序播放：問句 → A → B → C</Text>
        <Button
          label={playing ? '停止播放' : '播放題目與選項'}
          icon={playing ? 'stop' : 'play'}
          tone={playing ? 'outline' : 'primary'}
          onPress={playing ? stop : play}
          style={{ marginTop: 14, alignSelf: 'stretch' }}
        />
        <View style={{ marginTop: 12 }}>
          <SpeedToggle speed={speed} onChange={setSpeed} />
        </View>
      </View>

      <Divider />
      {showText ? (
        <View style={{ marginBottom: 14 }}>
          <Text style={styles.label}>題目文字稿</Text>
          <Text style={font.body}>{q.question}</Text>
          {answered ? <Text style={[font.sub, { marginTop: 2 }]}>{q.questionZh}</Text> : null}
        </View>
      ) : (
        <Pressable onPress={() => setPeek(true)} style={styles.peek} accessibilityRole="button">
          <Ionicons name="eye-outline" size={16} color={colors.textSub} />
          <Text style={styles.peekText}>偷看文字稿（先用耳朵聽更有效）</Text>
        </Pressable>
      )}

      <ChoiceList choices={choices} selected={selected} answer={q.answer} onSelect={onSelect} hideText={!showText} />

      {answered ? (
        <>
          <ResultBanner correct={selected === q.answer} answer={q.answer} />
          <ExplainBox title="解析">{q.explanation}</ExplainBox>
        </>
      ) : null}
    </Card>
  );
}

// ---------------- Part 5 ----------------
export function Part5Card({
  q,
  selected,
  onSelect,
  header,
}: {
  q: Part5Question;
  selected: string | null;
  onSelect: (choice: string) => void;
  header?: string;
}) {
  const answered = selected !== null;
  const choices: Choice[] = (['A', 'B', 'C', 'D'] as const).map((k) => ({ key: k, text: q.options[k] }));
  return (
    <Card>
      <View style={styles.headRow}>
        <Tag label={header ?? 'Part 5'} />
        <Tag label={PART5_TOPIC_LABEL[q.topic]} />
      </View>
      <Text style={styles.stem}>{q.stem}</Text>
      {answered ? <Text style={[font.sub, { marginTop: 4 }]}>{q.stemZh}</Text> : null}
      <View style={{ height: 16 }} />
      <ChoiceList choices={choices} selected={selected} answer={q.answer} onSelect={onSelect} />
      {answered ? (
        <>
          <ResultBanner correct={selected === q.answer} answer={`${q.answer}  ${q.options[q.answer]}`} />
          <Part5Explain q={q} />
        </>
      ) : null}
    </Card>
  );
}

/** Part 5 白話解析：解題線索 → 一句話看懂 → 其他選項 → 英文（收合）→ 白話課 */
export function Part5Explain({ q }: { q: Part5Question }) {
  const { navigate } = useNav();
  const lesson = q.lessonId ? GRAMMAR.find((g) => g.id === q.lessonId) : undefined;
  return (
    <View style={styles.sheet}>
      <View style={styles.clueRow}>
        <Ionicons name="key-outline" size={15} color={colors.primary} />
        <Text style={styles.clue}>{q.grammarRule}</Text>
      </View>

      <Text style={styles.sheetLabel}>一句話看懂</Text>
      <RichText text={q.explanation} style={styles.sheetMain} boldStyle={{ color: colors.text }} />

      <Text style={[styles.sheetLabel, { marginTop: 14 }]}>其他選項為什麼不行</Text>
      <Text style={styles.sheetSub}>{q.whyNot}</Text>

      <View style={{ marginTop: 10 }}>
        <Collapsible label="看英文解說 (English)" openLabel="收起英文解說" testID={`p5-en-${q.id}`}>
          <Text style={styles.sheetEn}>{q.explanationEn}</Text>
        </Collapsible>
      </View>

      {lesson ? (
        <Pressable
          onPress={() => navigate('grammar', { grammarLesson: lesson.id })}
          style={({ pressed }) => [styles.lessonLink, pressed && { opacity: 0.7 }]}
          accessibilityRole="button"
        >
          <Ionicons name="school-outline" size={17} color={colors.text} />
          <View style={{ flex: 1 }}>
            <Text style={styles.lessonLinkSub}>看懂了還想多學？</Text>
            <Text style={styles.lessonLinkText}>{lesson.titleZh}</Text>
          </View>
          <Ionicons name="chevron-forward" size={17} color={colors.textMuted} />
        </Pressable>
      ) : null}
    </View>
  );
}

// ---------------- Part 7 ----------------
export function Part7Block({
  passage,
  questions,
  selections,
  onSelect,
  header,
}: {
  passage: Part7Passage;
  questions: Part7Question[];
  selections: Record<string, string>;
  onSelect: (qid: string, choice: string) => void;
  header?: string;
}) {
  const [showZh, setShowZh] = useState(false);
  const allAnswered = questions.every((q) => selections[q.id] !== undefined);

  return (
    <View>
      <Card>
        <View style={styles.headRow}>
          <Tag label={header ?? 'Part 7'} />
          <Tag label={passage.kind} />
        </View>
        <Text style={[font.h2, { marginBottom: 12 }]}>{passage.title}</Text>
        {passage.docs ? (
          <View style={{ gap: 12 }}>
            {passage.docs.map((d, i) => (
              <DocView key={i} doc={d} />
            ))}
          </View>
        ) : (
          <View style={styles.passage}>
            <Text style={styles.passageText}>{passage.text}</Text>
          </View>
        )}
        {allAnswered ? (
          <>
            <Pressable onPress={() => setShowZh((v) => !v)} style={[styles.peek, { marginTop: 12, marginBottom: 0 }]}>
              <Ionicons name="language-outline" size={16} color={colors.primary} />
              <Text style={[styles.peekText, { color: colors.primary }]}>{showZh ? '收起中文翻譯' : '看全文中文翻譯'}</Text>
            </Pressable>
            {showZh ? <Text style={[styles.passageText, { marginTop: 10, color: colors.textSub }]}>{passage.zh}</Text> : null}
          </>
        ) : (
          <Text style={[font.sub, { marginTop: 12 }]}>先看題目，再回文章找關鍵字。全部答完可看中文翻譯。</Text>
        )}
      </Card>

      {questions.map((q, i) => {
        const sel = selections[q.id] ?? null;
        const answered = sel !== null;
        const choices: Choice[] = (['A', 'B', 'C', 'D'] as const).map((k) => ({ key: k, text: q.options[k] }));
        return (
          <Card key={q.id}>
            <Text style={styles.qNum}>第 {i + 1} 題</Text>
            <Text style={styles.stem}>{q.question}</Text>
            {answered ? <Text style={[font.sub, { marginTop: 4 }]}>{q.questionZh}</Text> : null}
            <View style={{ height: 16 }} />
            <ChoiceList choices={choices} selected={sel} answer={q.answer} onSelect={(c) => onSelect(q.id, c)} />
            {answered ? (
              <>
                <ResultBanner correct={sel === q.answer} answer={`${q.answer}  ${q.options[q.answer]}`} />
                <ExplainBox title="解析">{q.explanation}</ExplainBox>
                <ExplainBox title="關鍵字在哪裡找" icon="search-outline">
                  {q.tip}
                </ExplainBox>
              </>
            ) : null}
          </Card>
        );
      })}
    </View>
  );
}

/** Part 7 結構化文件：簡訊泡泡／表格／雙篇 */
function DocView({ doc }: { doc: Part7Doc }) {
  return (
    <View style={styles.doc} testID={doc.label ? `p7-doc-${doc.label}` : undefined}>
      {doc.label || doc.kind ? (
        <View style={styles.docHead}>
          {doc.label ? <Text style={styles.docLabel}>{doc.label}</Text> : null}
          <Text style={styles.docKind}>{doc.kind}</Text>
        </View>
      ) : null}
      {doc.title ? <Text style={styles.docTitle}>{doc.title}</Text> : null}
      {doc.text ? <Text style={styles.passageText}>{doc.text}</Text> : null}
      {doc.messages ? (
        <View style={{ gap: 8 }}>
          {doc.messages.map((m, i) => (
            <View key={i} style={styles.bubbleWrap}>
              <Text style={styles.bubbleMeta}>
                {m.time} · {m.who}
              </Text>
              <View style={styles.bubble}>
                <Text style={styles.bubbleText}>{m.text}</Text>
              </View>
            </View>
          ))}
        </View>
      ) : null}
      {doc.table ? (
        <View style={[styles.table, doc.text ? { marginTop: 10 } : null]}>
          <View style={[styles.tr, styles.th]}>
            {doc.table.head.map((h, i) => (
              <Text key={i} style={[styles.td, styles.thText, i === 0 && styles.tdFirst]}>
                {h}
              </Text>
            ))}
          </View>
          {doc.table.rows.map((r, ri) => (
            <View key={ri} style={[styles.tr, ri > 0 && styles.trLine]}>
              {r.map((c, i) => (
                <Text key={i} style={[styles.td, i === 0 && styles.tdFirst]}>
                  {c}
                </Text>
              ))}
            </View>
          ))}
        </View>
      ) : null}
      {doc.table?.note ? <Text style={styles.tableNote}>{doc.table.note}</Text> : null}
      {doc.after ? <Text style={[styles.passageText, { marginTop: 10 }]}>{doc.after}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  photo: { width: '100%', aspectRatio: 16 / 9, borderRadius: radius.md, backgroundColor: colors.neutralTint },
  p1Bar: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 12, marginBottom: 12 },
  p1Play: { width: 46, height: 46, borderRadius: 23, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  p1Title: { fontSize: 15, fontWeight: '700', color: colors.text },
  speedWrap: { flexDirection: 'row', backgroundColor: colors.slateSoft, borderRadius: 999, padding: 3 },
  speedBtn: { paddingHorizontal: 9, height: 28, borderRadius: 14, justifyContent: 'center' },
  speedOn: { backgroundColor: colors.ink },
  speedText: { fontSize: 12.5, fontWeight: '700', color: colors.textSub },
  doc: { backgroundColor: colors.neutralTint, borderRadius: 14, padding: 14 },
  docHead: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  docLabel: { fontSize: 12, fontWeight: '700', color: '#fff', backgroundColor: colors.ink, borderRadius: 6, paddingHorizontal: 7, paddingVertical: 2, overflow: 'hidden' },
  docKind: { fontSize: 12.5, fontWeight: '600', color: colors.textMuted },
  docTitle: { fontSize: 15, fontWeight: '700', color: colors.text, marginBottom: 6 },
  bubbleWrap: { alignItems: 'flex-start' },
  bubbleMeta: { fontSize: 12, fontWeight: '600', color: colors.textMuted, marginBottom: 3 },
  bubble: { backgroundColor: colors.card, borderRadius: 12, borderTopLeftRadius: 4, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 8, maxWidth: '100%' },
  bubbleText: { fontSize: 15, lineHeight: 22, color: colors.text },
  table: { backgroundColor: colors.card, borderRadius: 10, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.border, overflow: 'hidden' },
  tr: { flexDirection: 'row' },
  trLine: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.divider },
  th: { backgroundColor: colors.slateSoft },
  td: { flex: 1, fontSize: 13, lineHeight: 18, color: colors.text, paddingHorizontal: 8, paddingVertical: 7 },
  tdFirst: { flex: 1.6 },
  thText: { fontWeight: '700', color: colors.textSub },
  tableNote: { fontSize: 12.5, lineHeight: 18, color: colors.textSub, marginTop: 8 },
  headRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 14 },
  audioArea: { alignItems: 'center', paddingTop: 4 },
  audioTitle: { fontSize: 17, fontWeight: '600', color: colors.text, marginTop: 10, marginBottom: 2 },
  label: { fontSize: 12.5, fontWeight: '600', color: colors.textMuted, marginBottom: 4 },
  peek: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 4, marginBottom: 14 },
  peekText: { fontSize: 14, fontWeight: '500', color: colors.textSub },
  stem: { fontSize: 19, lineHeight: 29, fontWeight: '600', color: colors.text, letterSpacing: -0.2 },
  qNum: { fontSize: 12.5, fontWeight: '600', color: colors.textMuted, marginBottom: 6 },
  banner: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 6, marginTop: 4 },
  bannerText: { fontSize: 16, fontWeight: '700' },
  bannerSub: { fontSize: 12.5, color: colors.textSub, marginTop: 1 },
  sheet: { borderTopWidth: 1, borderTopColor: colors.divider, marginTop: 14, paddingTop: 16 },
  clueRow: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', backgroundColor: colors.primarySoft, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5, marginBottom: 14 },
  clue: { fontSize: 13.5, fontWeight: '600', color: colors.primaryDark, flexShrink: 1 },
  sheetLabel: { fontSize: 12.5, fontWeight: '600', color: colors.textMuted, marginBottom: 4, letterSpacing: 0.2 },
  sheetMain: { fontSize: 16.5, lineHeight: 26, color: '#374151' },
  sheetSub: { fontSize: 14.5, lineHeight: 22, color: colors.textSub },
  sheetEn: { fontSize: 14.5, lineHeight: 22, color: colors.textSub },
  lessonLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  lessonLinkSub: { fontSize: 12, color: colors.textMuted },
  lessonLinkText: { fontSize: 15, fontWeight: '600', color: colors.text, marginTop: 1 },
  passage: { backgroundColor: colors.neutralTint, borderRadius: 14, padding: 16 },
  passageText: { fontSize: 15.5, lineHeight: 25, color: colors.text },
});
