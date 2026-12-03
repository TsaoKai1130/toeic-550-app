import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useMemo, useState } from 'react';
import { Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View, type TextStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { stopSpeaking } from '../audio';
import { GRAMMAR } from '../data/grammar';
import { QA_BANK, type QA } from '../data/qa';
import { useNav } from '../nav';
import { POPULAR_QUERIES, quickSearch } from '../search';
import { colors, font, radius } from '../theme';
import { Card, Collapsible, RichText, SpeakIcon, Tag } from './ui';

/** 網頁版的輸入框預設會有黑色外框，拿掉讓它跟手機版一致 */
const WEB_NO_OUTLINE = (Platform.OS === 'web' ? { outlineStyle: 'none', outlineWidth: 0 } : null) as unknown as TextStyle;

export function SearchModal({ visible, initialQuery, onClose }: { visible: boolean; initialQuery?: string; onClose: () => void }) {
  const { navigate } = useNav();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (visible) setQuery(initialQuery ?? '');
  }, [visible, initialQuery]);

  const results = useMemo(() => quickSearch(query), [query]);
  const empty = query.trim().length === 0;

  const close = () => {
    stopSpeaking();
    onClose();
  };
  const goLesson = (id: string) => {
    close();
    navigate('grammar', { grammarLesson: id });
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={close} presentationStyle="fullScreen">
      <SafeAreaView style={styles.root} edges={['top', 'left', 'right', 'bottom']}>
        <View style={styles.header}>
          <View style={styles.inputWrap}>
            <Ionicons name="search" size={18} color={colors.textMuted} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="輸入單字、片語或文法，例如 被動、in / on / at"
              placeholderTextColor={colors.textMuted}
              style={[styles.input, WEB_NO_OUTLINE]}
              autoCorrect={false}
              autoCapitalize="none"
              returnKeyType="search"
              accessibilityLabel="快查搜尋框"
            />
            {query ? (
              <Pressable onPress={() => setQuery('')} hitSlop={8} accessibilityLabel="清除">
                <Ionicons name="close-circle" size={18} color={colors.textMuted} />
              </Pressable>
            ) : null}
          </View>
          <Pressable onPress={close} style={styles.closeBtn} accessibilityRole="button">
            <Text style={styles.closeText}>關閉</Text>
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {empty ? (
            <>
              <Text style={styles.title}>快查解答</Text>
              <Text style={[font.sub, { marginBottom: 12 }]}>單字、片語、文法、題目解析、常見問答一次查。</Text>
            </>
          ) : (
            <Text style={[font.sub, { marginBottom: 10 }]}>
              「{query.trim()}」找到 {results.total} 筆結果
            </Text>
          )}

          <View style={[styles.chips, !empty && { display: 'none' }]}>
            {POPULAR_QUERIES.map((c) => (
              <Pressable
                key={c}
                onPress={() => setQuery(c)}
                style={[styles.chip, query === c && styles.chipActive]}
                accessibilityRole="button"
              >
                <Text style={[styles.chipText, query === c && { color: '#fff' }]}>{c}</Text>
              </Pressable>
            ))}
          </View>

          {empty ? (
            <>
              <SectionTitle icon="chatbubble-ellipses-outline" text={`新手常見問答（${QA_BANK.length}）`} />
              {QA_BANK.map((qa) => (
                <QACard key={qa.id} qa={qa} onLesson={goLesson} collapsible />
              ))}
            </>
          ) : results.total === 0 ? (
            <Card style={{ alignItems: 'center', paddingVertical: 30 }}>
              <Ionicons name="search-outline" size={32} color={colors.textMuted} />
              <Text style={[font.h3, { marginTop: 6 }]}>找不到「{query}」</Text>
              <Text style={[font.sub, { textAlign: 'center', marginTop: 4 }]}>
                試試更短的關鍵字，例如：被動、形容詞、schedule。
              </Text>
            </Card>
          ) : (
            <>
              {results.qa.length ? <SectionTitle icon="chatbubble-ellipses-outline" text="常見問答" /> : null}
              {results.qa.map((qa) => (
                <QACard key={qa.id} qa={qa} onLesson={goLesson} />
              ))}

              {results.lessons.length ? <SectionTitle icon="school-outline" text="文法白話課" /> : null}
              {results.lessons.map((g) => (
                <Pressable key={g.id} onPress={() => goLesson(g.id)} accessibilityRole="button">
                  <Card>
                    <View style={styles.rowBetween}>
                      <Text style={[font.h3, { flex: 1 }]}>{g.titleZh}</Text>
                      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                    </View>
                    <Text style={styles.hookText}>{g.hook}</Text>
                  </Card>
                </Pressable>
              ))}

              {results.words.length ? <SectionTitle icon="albums-outline" text="單字" /> : null}
              {results.words.map((w) => (
                <Card key={w.id}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.word}>
                      {w.word} <Text style={styles.pos}>{w.pos}</Text>
                    </Text>
                    <SpeakIcon text={w.word} />
                  </View>
                  <Text style={styles.zh}>{w.zh}</Text>
                  <Text style={styles.hookText}>{w.memoryHook}</Text>
                  <ExampleRow label="多益" en={w.example} zh={w.exampleZh} />
                  <ExampleRow label="生活" en={w.dailyExample} zh={w.dailyExampleZh} />
                </Card>
              ))}

              {results.phrases.length ? <SectionTitle icon="link-outline" text="片語" /> : null}
              {results.phrases.map((p) => (
                <Card key={p.id}>
                  <View style={styles.rowBetween}>
                    <Text style={[styles.word, { flex: 1 }]}>{p.phrase}</Text>
                    <SpeakIcon text={p.phrase} />
                  </View>
                  <Text style={styles.zh}>{p.zh}</Text>
                  <Text style={styles.hookText}>{p.memoryTip}</Text>
                  <ExampleRow label="多益" en={p.toeicExample} zh={p.toeicExampleZh} />
                  <ExampleRow label="生活" en={p.dailyExample} zh={p.dailyExampleZh} />
                </Card>
              ))}

              {results.part5.length ? <SectionTitle icon="reader-outline" text="Part 5 題目解析" /> : null}
              {results.part5.map((q) => (
                <Card key={q.id}>
                  <Tag label={q.grammarRule} tone="blue" />
                  <Text style={[styles.stem, { marginTop: 10 }]}>{q.stem.replace('____', `【${q.options[q.answer]}】`)}</Text>
                  <Text style={[font.sub, { marginTop: 2 }]}>{q.stemZh}</Text>
                  <RichText text={q.explanation} style={styles.explain} />
                  <Text style={[styles.explain, styles.en]}>{q.whyNot}</Text>
                </Card>
              ))}

              {results.part2.length ? <SectionTitle icon="headset-outline" text="Part 2 問答" /> : null}
              {results.part2.map((q) => (
                <Card key={q.id}>
                  <View style={styles.rowBetween}>
                    <Text style={[styles.stem, { flex: 1 }]}>{q.question}</Text>
                    <SpeakIcon text={`${q.question} ${q.options[q.answer]}`} />
                  </View>
                  <Text style={[styles.zh, { fontSize: 15, color: colors.successDark }]}>{q.options[q.answer]}（{q.optionsZh[q.answer]}）</Text>
                  <Text style={styles.explain}>{q.explanation}</Text>
                </Card>
              ))}
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

function SectionTitle({ icon, text }: { icon: React.ComponentProps<typeof Ionicons>['name']; text: string }) {
  return (
    <View style={styles.sectionRow}>
      <Ionicons name={icon} size={15} color={colors.textSub} />
      <Text style={styles.section}>{text}</Text>
    </View>
  );
}

function ExampleRow({ label, en, zh }: { label: string; en: string; zh: string }) {
  return (
    <View style={styles.exRow}>
      <View style={styles.exLabel}>
        <Text style={styles.exLabelText}>{label}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.exEn}>{en}</Text>
        <Text style={styles.exZh}>{zh}</Text>
      </View>
      <SpeakIcon text={en} size={30} />
    </View>
  );
}

function QACard({ qa, onLesson, collapsible }: { qa: QA; onLesson: (id: string) => void; collapsible?: boolean }) {
  const [expanded, setExpanded] = useState(false);
  // 搜尋結果一律展開；只有「常見問答清單」可以收合
  const open = !collapsible || expanded;
  const lesson = qa.lessonId ? GRAMMAR.find((g) => g.id === qa.lessonId) : undefined;
  return (
    <Card>
      <Pressable onPress={() => collapsible && setExpanded((o) => !o)} accessibilityRole="button">
        <View style={styles.rowBetween}>
          <Text style={[font.h3, { flex: 1, paddingRight: 8 }]}>Q：{qa.q}</Text>
          {collapsible ? <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={colors.textMuted} /> : null}
        </View>
      </Pressable>
      {open ? (
        <>
          <Text style={styles.explain}>{qa.answerZh}</Text>
          <View style={{ marginTop: 6 }}>
            <Collapsible label="看英文解說 (English)" openLabel="收起英文解說">
              <Text style={[styles.explain, styles.en, { marginTop: 0 }]}>{qa.answerEn}</Text>
            </Collapsible>
          </View>
          {qa.example ? <ExampleRow label="例句" en={qa.example.en} zh={qa.example.zh} /> : null}
          {lesson ? (
            <Pressable onPress={() => onLesson(lesson.id)} style={{ marginTop: 10 }}>
              <Text style={styles.link}>看文法課：{lesson.titleZh} ›</Text>
            </Pressable>
          ) : null}
        </>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  inputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.slateSoft,
    borderRadius: radius.md,
    paddingHorizontal: 12,
    height: 44,
    borderWidth: 1,
    borderColor: colors.border,
  },
  input: { flex: 1, fontSize: 15, color: colors.text, paddingVertical: 0, minWidth: 0 },
  closeBtn: { paddingHorizontal: 4, paddingVertical: 8 },
  closeText: { fontSize: 15, fontWeight: '600', color: colors.text },
  content: { padding: 16, paddingBottom: 40 },
  title: { fontSize: 26, fontWeight: '700', color: colors.text, letterSpacing: -0.4 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.ink, borderColor: colors.ink },
  chipText: { fontSize: 13.5, fontWeight: '500', color: colors.text },
  section: { fontSize: 13, fontWeight: '600', color: colors.textSub, letterSpacing: 0.2 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  word: { fontSize: 21, fontWeight: '700', color: colors.text },
  pos: { fontSize: 14, fontWeight: '500', color: colors.textSub, fontStyle: 'italic' },
  zh: { fontSize: 16, fontWeight: '700', color: colors.text, marginTop: 4 },
  en: { color: colors.textSub },
  hookText: { fontSize: 14, lineHeight: 21, color: colors.textSub, marginTop: 8 },
  sectionRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 14, marginBottom: 10 },
  stem: { fontSize: 16, lineHeight: 24, fontWeight: '600', color: colors.text },
  explain: { fontSize: 14.5, lineHeight: 22, color: colors.text, marginTop: 8 },
  exRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 },
  exLabel: { backgroundColor: colors.slateSoft, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 3 },
  exLabelText: { fontSize: 11.5, fontWeight: '600', color: colors.textSub },
  exEn: { fontSize: 14.5, lineHeight: 21, color: colors.text, fontWeight: '600' },
  exZh: { fontSize: 13.5, lineHeight: 19, color: colors.textSub },
  link: { fontSize: 14, fontWeight: '600', color: colors.primary },
});
