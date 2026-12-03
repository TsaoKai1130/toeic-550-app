import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { stopSpeaking } from '../audio';
import { ArticleExtract, type ArticleBook } from '../components/ArticleExtract';
import { VocabPK } from '../components/VocabPK';
import { VocabQuiz, type QuizSource } from '../components/VocabQuiz';
import { AudioPair, Button, Card, Divider, LevelTag, Pill, ScreenTitle, Segmented, SpeakIcon, Tag } from '../components/ui';
import { forLevel, type Level } from '../data/levels';
import { PHRASES } from '../data/phrases';
import { CATEGORIES, VOCAB, type CategoryKey } from '../data/vocab';
import { VOCAB_IMAGES } from '../data/vocabImages';
import { useNav, type VocabFilter } from '../nav';
import { dueIds, SRS_INTERVALS, useStore } from '../store';
import { colors, font, radius, shadow } from '../theme';

const CAT_ICON: Record<CategoryKey, React.ComponentProps<typeof Ionicons>['name']> = {
  office: 'briefcase-outline',
  meeting: 'calendar-outline',
  logistics: 'cube-outline',
  service: 'chatbubbles-outline',
  hr: 'wallet-outline',
  travel: 'airplane-outline',
};

type Mode = 'words' | 'phrases';
type Section = 'cards' | 'quiz' | 'pk' | 'article';

const SECTIONS: { key: Section; label: string }[] = [
  { key: 'cards', label: '單字卡' },
  { key: 'quiz', label: '多元快測' },
  { key: 'pk', label: '7秒 PK' },
  { key: 'article', label: '貼文抽字' },
];

/** 單字與片語共用的卡片資料 */
interface CardItem {
  id: string;
  level: Level;
  front: string;
  pos?: string;
  zh: string;
  hook: string;
  collocations?: { en: string; zh: string }[];
  toeic: { en: string; zh: string };
  daily: { en: string; zh: string };
  tip?: string;
  category?: CategoryKey;
}

const WORD_ITEMS: CardItem[] = VOCAB.map((w) => ({
  id: w.id,
  level: w.level,
  front: w.word,
  pos: w.pos,
  zh: w.zh,
  hook: w.memoryHook,
  collocations: w.phrases,
  toeic: { en: w.example, zh: w.exampleZh },
  daily: { en: w.dailyExample, zh: w.dailyExampleZh },
  tip: w.tip,
  category: w.category,
}));

const PHRASE_ITEMS: CardItem[] = PHRASES.map((p) => ({
  id: p.id,
  level: p.level,
  front: p.phrase,
  zh: p.zh,
  hook: p.memoryTip,
  toeic: { en: p.toeicExample, zh: p.toeicExampleZh },
  daily: { en: p.dailyExample, zh: p.dailyExampleZh },
}));

export function VocabScreen() {
  const { state, setVocab } = useStore();
  const { params } = useNav();

  const [mode, setMode] = useState<Mode>('words');
  const [category, setCategory] = useState<CategoryKey | 'all'>('all');
  const [filter, setFilter] = useState<VocabFilter>('all');
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showTopics, setShowTopics] = useState(false);
  const scale = useRef(new Animated.Value(1)).current;
  const [section, setSection] = useState<Section>('cards');
  const [quizSource, setQuizSource] = useState<QuizSource>({ type: 'level', level: state.level });
  const [tempBook, setTempBook] = useState<QuizSource | null>(null);
  const [zoom, setZoom] = useState<number | null>(null);

  const quizBook = (b: ArticleBook) => {
    const src: QuizSource = { type: 'book', id: b.id, title: b.title, itemIds: b.itemIds };
    setTempBook(src);
    setQuizSource(src);
    stopSpeaking();
    setSection('quiz');
  };

  const reset = () => {
    stopSpeaking();
    setIdx(0);
    setFlipped(false);
  };

  // 從「今日任務」或快查跳過來時，套用指定的主題／篩選
  useEffect(() => {
    if (params.vocabCategory || params.vocabFilter || params.vocabMode) {
      if (params.vocabMode) setMode(params.vocabMode);
      setCategory(params.vocabCategory ?? 'all');
      setFilter(params.vocabFilter ?? 'all');
      reset();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.nonce]);

  // 換等級時回到第一張；快測範圍也跟著等級
  useEffect(() => {
    setQuizSource((src) => (src.type === 'level' ? { type: 'level', level: state.level } : src));
    reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.level]);

  useEffect(() => () => stopSpeaking(), []);

  const due = useMemo(() => dueIds(state), [state]);
  const source = mode === 'words' ? WORD_ITEMS : PHRASE_ITEMS;
  const levelItems = useMemo(() => forLevel(source, state.level), [source, state.level]);
  const wordCount = WORD_ITEMS.filter((it) => it.level <= state.level).length;
  const phraseCount = PHRASE_ITEMS.filter((it) => it.level <= state.level).length;

  const scoped = levelItems.filter(
    (it) => (mode === 'phrases' || category === 'all' || it.category === category),
  );
  const dueCount = scoped.filter((it) => due.has(it.id)).length;
  const list = scoped.filter((it) =>
    filter === 'all' ? true : filter === 'unknown' ? state.vocab[it.id] !== 'known' : due.has(it.id),
  );
  const known = scoped.filter((it) => state.vocab[it.id] === 'known').length;

  const safeIdx = Math.min(idx, Math.max(list.length - 1, 0));
  const item = list[safeIdx];
  const status = item ? state.vocab[item.id] : undefined;
  const srsLevel = item ? (state.srs[item.id]?.level ?? 0) : 0;
  const img = item ? VOCAB_IMAGES[item.id] : undefined;
  const nextDays = SRS_INTERVALS[Math.min(srsLevel + 1, SRS_INTERVALS.length - 1)];

  const flip = () => {
    Animated.timing(scale, { toValue: 0, duration: 110, useNativeDriver: true }).start(() => {
      setFlipped((f) => !f);
      Animated.timing(scale, { toValue: 1, duration: 110, useNativeDriver: true }).start();
    });
  };

  const go = (next: number) => {
    stopSpeaking();
    setFlipped(false);
    setIdx(Math.max(0, Math.min(next, list.length - 1)));
  };

  const mark = (s: 'known' | 'review') => {
    if (!item) return;
    setVocab(item.id, s);
    stopSpeaking();
    setFlipped(false);
    // 在「未熟記／到期」篩選下，按下後這張會離開清單，下一張自動補上
    const leaves = (filter === 'unknown' && s === 'known') || (filter === 'due' && s === 'known');
    if (leaves) setIdx(Math.min(safeIdx, Math.max(list.length - 2, 0)));
    else setIdx(Math.min(safeIdx + 1, list.length - 1));
  };

  const catLabel = category === 'all' ? '主題' : CATEGORIES.find((c) => c.key === category)?.label ?? '主題';

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <ScreenTitle title="單字" showSearch />

      <TopTabs
        value={section}
        onChange={(k) => {
          stopSpeaking();
          setSection(k);
        }}
      />

      {section === 'quiz' ? (
        <VocabQuiz source={quizSource} onSourceChange={setQuizSource} tempBook={tempBook} />
      ) : section === 'pk' ? (
        <VocabPK />
      ) : section === 'article' ? (
        <ArticleExtract onQuiz={quizBook} />
      ) : (
      <>
      <Segmented
        items={[
          { key: 'words', label: `單字 ${wordCount}` },
          { key: 'phrases', label: `片語 ${phraseCount}` },
        ]}
        value={mode}
        onChange={(m) => {
          setMode(m);
          setShowTopics(false);
          reset();
        }}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll} contentContainerStyle={{ paddingRight: 8 }}>
        <Pill label="全部" active={filter === 'all'} onPress={() => { setFilter('all'); reset(); }} />
        <Pill label="未熟記" active={filter === 'unknown'} onPress={() => { setFilter('unknown'); reset(); }} />
        <Pill label={`到期複習 ${dueCount}`} active={filter === 'due'} onPress={() => { setFilter('due'); reset(); }} />
        {mode === 'words' ? (
          <Pill
            label={catLabel}
            icon={showTopics ? 'chevron-up' : 'options-outline'}
            active={category !== 'all'}
            onPress={() => setShowTopics((v) => !v)}
          />
        ) : null}
      </ScrollView>

      {mode === 'words' && showTopics ? (
        <View style={styles.topicWrap}>
          <Pill label="全部主題" active={category === 'all'} onPress={() => { setCategory('all'); setShowTopics(false); reset(); }} />
          {CATEGORIES.map((c) => (
            <Pill
              key={c.key}
              icon={CAT_ICON[c.key]}
              label={c.label}
              active={category === c.key}
              onPress={() => { setCategory(c.key); setShowTopics(false); reset(); }}
            />
          ))}
        </View>
      ) : null}

      {!item ? (
        <Card style={{ alignItems: 'center', paddingVertical: 36 }}>
          <Ionicons name={filter === 'due' ? 'cafe-outline' : 'checkmark-done-outline'} size={36} color={colors.textMuted} />
          <Text style={[font.h3, { marginTop: 10 }]}>
            {filter === 'due' ? '今天沒有要複習的' + (mode === 'words' ? '單字' : '片語') : '這一組全部記住了'}
          </Text>
          <Text style={[font.sub, { marginTop: 6, textAlign: 'center' }]}>
            {filter === 'due' ? '按「記住了」的字會在 1、3、7、14 天後自動回來。' : '切回「全部」可以再看一輪。'}
          </Text>
          <Button label="看全部" tone="ghost" small onPress={() => { setFilter('all'); reset(); }} style={{ marginTop: 18 }} />
        </Card>
      ) : (
        <>
          <View style={styles.metaRow}>
            <Text style={styles.metaText}>
              {safeIdx + 1} / {list.length}
              <Text style={{ color: colors.textMuted }}>　熟記 {known}</Text>
            </Text>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              <LevelTag level={item.level} />
              {due.has(item.id) ? <Tag label="今天複習" tone="blue" /> : null}
              {status === 'known' && !due.has(item.id) ? <Tag label="已記住" tone="green" /> : null}
              {status === 'review' && !due.has(item.id) ? <Tag label="再複習" /> : null}
            </View>
          </View>

          <Animated.View style={{ transform: [{ scaleX: scale }] }}>
            <View style={styles.flash}>
              {!flipped ? (
                <Pressable onPress={flip} accessibilityRole="button" accessibilityLabel="翻面" style={[styles.front, img ? styles.frontWithImg : null]}>
                  {img ? (
                    <Pressable onPress={() => setZoom(img)} accessibilityRole="imagebutton" accessibilityLabel="放大插畫" style={styles.banner} testID="vocab-illustration">
                      <Image source={img} style={styles.bannerImg} resizeMode="cover" />
                      <View style={styles.bannerZoom}>
                        <Ionicons name="expand-outline" size={14} color="#fff" />
                      </View>
                    </Pressable>
                  ) : null}
                  {item.pos ? (
                    <View style={styles.posPill}>
                      <Text style={styles.posText}>{item.pos}</Text>
                    </View>
                  ) : null}
                  <Text style={[styles.word, mode === 'phrases' && styles.phraseWord]}>{item.front}</Text>
                  <AudioPair text={item.front} style={{ marginTop: 18 }} />
                  <Text style={styles.recall}>先在心裡說出中文，再翻面對答案</Text>
                </Pressable>
              ) : (
                <View>
                  <Pressable onPress={flip} accessibilityRole="button" accessibilityLabel="翻回正面">
                    <View style={styles.backHead}>
                      <Text style={styles.backWord}>{item.front}</Text>
                      {item.pos ? (
                        <View style={styles.posPill}>
                          <Text style={styles.posText}>{item.pos}</Text>
                        </View>
                      ) : null}
                    </View>
                    <Text style={styles.zh}>{item.zh}</Text>
                  </Pressable>
                  <AudioPair text={item.front} style={{ marginTop: 12 }} />

                  <Divider />
                  <SectionHead icon="bulb-outline" title="記憶法" />
                  <Text style={styles.bodyText}>{item.hook}</Text>

                  {item.collocations && item.collocations.length ? (
                    <>
                      <Divider />
                      <SectionHead icon="link-outline" title="常見搭配" />
                      {item.collocations.map((c) => (
                        <View key={c.en} style={styles.colRow}>
                          <Text style={styles.colEn}>{c.en}</Text>
                          <Text style={styles.colZh}>{c.zh}</Text>
                        </View>
                      ))}
                    </>
                  ) : null}

                  <Divider />
                  <ExampleRow icon="briefcase-outline" label="多益例句" en={item.toeic.en} zh={item.toeic.zh} />
                  <Divider />
                  <ExampleRow icon="home-outline" label="生活例句" en={item.daily.en} zh={item.daily.zh} />

                  {item.tip ? (
                    <>
                      <Divider />
                      <Text style={styles.tip}>{item.tip}</Text>
                    </>
                  ) : null}
                </View>
              )}
            </View>
          </Animated.View>

          {!flipped ? (
            <Button label="翻面看答案" tone="dark" onPress={flip} testID="vocab-flip" />
          ) : (
            <>
              <View style={styles.actionRow}>
                <Button label="再複習" icon="refresh-outline" tone="outline" onPress={() => mark('review')} style={{ flex: 1 }} />
                <Button label="記住了" icon="checkmark" tone="dark" onPress={() => mark('known')} style={{ flex: 1 }} />
              </View>
              <Text style={styles.srsHint}>記住了 → {nextDays} 天後再出現　再複習 → 今天再看一次</Text>
            </>
          )}

          <View style={styles.navRow}>
            <Pressable onPress={() => go(safeIdx - 1)} disabled={safeIdx === 0} style={[styles.navBtn, safeIdx === 0 && { opacity: 0.3 }]}>
              <Ionicons name="chevron-back" size={18} color={colors.textSub} />
              <Text style={styles.navText}>上一張</Text>
            </Pressable>
            <Pressable
              onPress={() => go(safeIdx + 1)}
              disabled={safeIdx >= list.length - 1}
              style={[styles.navBtn, safeIdx >= list.length - 1 && { opacity: 0.3 }]}
            >
              <Text style={styles.navText}>下一張</Text>
              <Ionicons name="chevron-forward" size={18} color={colors.textSub} />
            </Pressable>
          </View>
        </>
      )}
      </>
      )}

      <Modal visible={zoom !== null} transparent animationType="fade" onRequestClose={() => setZoom(null)}>
        <Pressable style={styles.zoomBg} onPress={() => setZoom(null)} accessibilityLabel="關閉插畫">
          {zoom !== null ? <Image source={zoom} style={styles.zoomImg} resizeMode="contain" /> : null}
          <View style={styles.zoomClose}>
            <Ionicons name="close" size={22} color="#fff" />
          </View>
        </Pressable>
      </Modal>
    </ScrollView>
  );
}

function TopTabs({ value, onChange }: { value: Section; onChange: (k: Section) => void }) {
  return (
    <View style={styles.topTabs} accessibilityRole="tablist">
      {SECTIONS.map((t) => {
        const active = t.key === value;
        return (
          <Pressable
            key={t.key}
            testID={`vocab-tab-${t.key}`}
            onPress={() => onChange(t.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            style={styles.topTab}
          >
            <Text style={[styles.topTabText, active && styles.topTabTextActive]} numberOfLines={1}>
              {t.label}
            </Text>
            <View style={[styles.topTabLine, active && styles.topTabLineActive]} />
          </Pressable>
        );
      })}
    </View>
  );
}

function SectionHead({ icon, title, right }: { icon: React.ComponentProps<typeof Ionicons>['name']; title: string; right?: React.ReactNode }) {
  return (
    <View style={styles.secHead}>
      <Ionicons name={icon} size={15} color={colors.textSub} />
      <Text style={styles.secTitle}>{title}</Text>
      <View style={{ flex: 1 }} />
      {right}
    </View>
  );
}

function ExampleRow({ icon, label, en, zh }: { icon: React.ComponentProps<typeof Ionicons>['name']; label: string; en: string; zh: string }) {
  return (
    <View>
      <SectionHead
        icon={icon}
        title={label}
        right={
          <View style={{ flexDirection: 'row', gap: 6 }}>
            <SpeakIcon text={en} size={30} />
            <SpeakIcon text={en} speed="slow" size={30} />
          </View>
        }
      />
      <Text style={styles.example}>{en}</Text>
      <Text style={styles.exampleZh}>{zh}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 32 },
  filterScroll: { marginBottom: 14, flexGrow: 0 },
  topicWrap: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 8, marginBottom: 14 },
  metaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10, minHeight: 22 },
  metaText: { fontSize: 13, fontWeight: '600', color: colors.textSub, fontVariant: ['tabular-nums'] },
  flash: {
    minHeight: 300,
    backgroundColor: colors.card,
    borderRadius: 24,
    padding: 22,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  front: { minHeight: 256, alignItems: 'center', justifyContent: 'center' },
  frontWithImg: { justifyContent: 'flex-start' },
  banner: { alignSelf: 'stretch', aspectRatio: 16 / 9, borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: colors.border, marginBottom: 16, backgroundColor: colors.slateSoft },
  bannerImg: { width: '100%', height: '100%' },
  bannerZoom: { position: 'absolute', right: 8, bottom: 8, width: 26, height: 26, borderRadius: 13, backgroundColor: 'rgba(17,24,39,0.55)', alignItems: 'center', justifyContent: 'center' },
  zoomBg: { flex: 1, backgroundColor: 'rgba(10,10,12,0.92)', alignItems: 'center', justifyContent: 'center', padding: 12 },
  zoomImg: { width: '100%', aspectRatio: 16 / 9, maxWidth: 900, borderRadius: 12 },
  zoomClose: { position: 'absolute', top: 48, right: 20, width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center' },
  topTabs: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: colors.border, marginBottom: 16 },
  topTab: { flex: 1, alignItems: 'center', paddingTop: 4 },
  topTabText: { fontSize: 14.5, fontWeight: '500', color: colors.textSub, paddingBottom: 9 },
  topTabTextActive: { color: colors.text, fontWeight: '700' },
  topTabLine: { height: 2, alignSelf: 'stretch', marginHorizontal: 12, borderRadius: 1, backgroundColor: 'transparent', marginBottom: -1 },
  topTabLineActive: { backgroundColor: colors.primary },
  posPill: { paddingHorizontal: 9, paddingVertical: 2, borderRadius: 999, backgroundColor: colors.slateSoft },
  posText: { fontSize: 12.5, fontWeight: '600', color: colors.textSub, fontStyle: 'italic' },
  word: { fontSize: 42, fontWeight: '700', color: colors.text, textAlign: 'center', letterSpacing: -0.8, marginTop: 12 },
  phraseWord: { fontSize: 32, letterSpacing: -0.4 },
  recall: { fontSize: 13, color: colors.textMuted, marginTop: 26 },
  backHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  backWord: { fontSize: 24, fontWeight: '700', color: colors.text, letterSpacing: -0.3 },
  zh: { fontSize: 20, fontWeight: '600', color: colors.primary, marginTop: 4 },
  secHead: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  secTitle: { fontSize: 13, fontWeight: '600', color: colors.textSub },
  bodyText: { fontSize: 15.5, lineHeight: 23, color: colors.text },
  colRow: { flexDirection: 'row', alignItems: 'baseline', flexWrap: 'wrap', gap: 10, marginTop: 4 },
  colEn: { fontSize: 15.5, fontWeight: '600', color: colors.text },
  colZh: { fontSize: 14, color: colors.textSub },
  example: { fontSize: 16, lineHeight: 24, color: colors.text, fontWeight: '500' },
  exampleZh: { fontSize: 14, lineHeight: 21, color: colors.textSub, marginTop: 2 },
  tip: { fontSize: 13.5, lineHeight: 20, color: colors.textSub },
  actionRow: { flexDirection: 'row', gap: 10 },
  srsHint: { fontSize: 12, color: colors.textMuted, textAlign: 'center', marginTop: 10 },
  navRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  navBtn: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 4, gap: 2 },
  navText: { fontSize: 14.5, fontWeight: '500', color: colors.textSub },
});
