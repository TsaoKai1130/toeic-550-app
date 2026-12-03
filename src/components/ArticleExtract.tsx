import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { speak, stopSpeaking } from '../audio';
import { SAMPLE_PASSAGES } from '../data/samplePassages';
import { dateStr, useStore, type Notebook } from '../store';
import { colors, radius, shadow } from '../theme';
import { extractArticle, type BankEntry, type ExtractResult, type MatchItem } from '../utils/articleExtractor';
import { BANK } from '../vocabBank';
import { AudioPair, Button, Card, LevelTag, Segmented } from './ui';

export interface ArticleBook {
  id: string;
  title: string;
  itemIds: string[];
}

const MAX_TEXT = 6000;

export function ArticleExtract({ onQuiz }: { onQuiz: (book: ArticleBook) => void }) {
  const { state, saveNotebook, deleteNotebook } = useStore();
  const [text, setText] = useState('');
  const [title, setTitle] = useState('');
  const [result, setResult] = useState<ExtractResult | null>(null);
  const [bookId, setBookId] = useState<string>('');
  const [view, setView] = useState<'article' | 'list'>('article');
  const [detail, setDetail] = useState<BankEntry | null>(null);
  const [saved, setSaved] = useState(false);

  const run = (t: string, ttl: string, existingId?: string) => {
    const clean = t.slice(0, MAX_TEXT);
    setText(clean);
    setTitle(ttl);
    setResult(extractArticle(clean, BANK));
    setBookId(existingId ?? `nb-${Date.now()}`);
    setSaved(!!existingId);
    setView('article');
  };

  const autoTitle = (t: string) => {
    const first = t.split('\n').map((l) => l.trim()).find(Boolean) ?? '';
    const s = first.replace(/^subject:\s*/i, '');
    return s.length > 18 ? s.slice(0, 18) + '…' : s || '我的單字本';
  };

  const itemIds = useMemo(() => (result ? [...result.words, ...result.phrases].map((m) => m.entry.id) : []), [result]);

  const save = () => {
    if (!result) return;
    const nb: Notebook = {
      id: bookId,
      title: title.trim() || autoTitle(text),
      date: dateStr(),
      itemIds,
      extra: result.extra.map((x) => x.word),
      text,
    };
    saveNotebook(nb);
    setSaved(true);
  };

  // ---------------- 輸入畫面 ----------------
  if (!result) {
    return (
      <View>
        <Card>
          <Text style={styles.h}>貼一段英文，自動抽出多益單字</Text>
          <Text style={styles.sub}>email、新聞、公告都可以，完全離線，不會上傳。</Text>
          <TextInput
            testID="article-input"
            value={text}
            onChangeText={(t) => setText(t.slice(0, MAX_TEXT))}
            placeholder="在這裡貼上英文文章…"
            placeholderTextColor={colors.textMuted}
            multiline
            style={styles.input}
            textAlignVertical="top"
          />
          <View style={styles.sampleRow}>
            {SAMPLE_PASSAGES.map((p) => (
              <Pressable
                key={p.id}
                testID={`sample-${p.id}`}
                onPress={() => run(p.text, p.title)}
                style={({ pressed }) => [styles.sampleBtn, pressed && { opacity: 0.8 }]}
                accessibilityRole="button"
              >
                <Ionicons name={p.id === 'sample-freight' ? 'boat-outline' : 'megaphone-outline'} size={15} color={colors.textSub} />
                <Text style={styles.sampleText}>{p.label}</Text>
              </Pressable>
            ))}
          </View>
          <Button
            label="抽出單字"
            icon="sparkles-outline"
            tone="dark"
            disabled={text.trim().length < 20}
            onPress={() => run(text, autoTitle(text))}
            testID="article-run"
          />
        </Card>

        <Text style={styles.label}>我的單字本 {state.notebooks.length}</Text>
        {state.notebooks.length === 0 ? (
          <Text style={styles.empty}>抽完字按「存成我的單字本」，就會出現在這裡。</Text>
        ) : (
          state.notebooks.map((n) => (
            <View key={n.id} style={styles.bookRow}>
              <Pressable style={{ flex: 1 }} onPress={() => run(n.text, n.title, n.id)} accessibilityRole="button">
                <Text style={styles.bookTitle} numberOfLines={1}>
                  {n.title}
                </Text>
                <Text style={styles.bookMeta}>
                  {n.date}・{n.itemIds.length} 個多益字・延伸字 {n.extra.length}
                </Text>
              </Pressable>
              <Pressable onPress={() => onQuiz({ id: n.id, title: n.title, itemIds: n.itemIds })} style={styles.iconBtn} accessibilityRole="button" accessibilityLabel="考這本">
                <Ionicons name="play-outline" size={17} color={colors.primary} />
              </Pressable>
              <Pressable onPress={() => deleteNotebook(n.id)} style={styles.iconBtn} accessibilityRole="button" accessibilityLabel="刪除">
                <Ionicons name="trash-outline" size={16} color={colors.textSub} />
              </Pressable>
            </View>
          ))
        )}
      </View>
    );
  }

  // ---------------- 結果畫面 ----------------
  const totalHits = result.words.length + result.phrases.length;
  return (
    <View>
      <View style={styles.resHead}>
        <Pressable
          onPress={() => {
            stopSpeaking();
            setResult(null);
            setDetail(null);
          }}
          style={styles.back}
          accessibilityRole="button"
          accessibilityLabel="回上一步"
        >
          <Ionicons name="chevron-back" size={18} color={colors.textSub} />
          <Text style={styles.backText}>重新貼</Text>
        </Pressable>
        <Text style={styles.resTitle} numberOfLines={1}>
          {title}
        </Text>
      </View>
      <View style={styles.statRow}>
        <Stat n={result.words.length} label="多益單字" />
        <Stat n={result.phrases.length} label="片語" />
        <Stat n={result.extra.length} label="延伸字" />
      </View>

      <Segmented
        compact
        items={[
          { key: 'article', label: '看文章', testID: 'article-view-text' },
          { key: 'list', label: '看單字', testID: 'article-view-list' },
        ]}
        value={view}
        onChange={(v) => setView(v)}
        style={{ marginBottom: 12 }}
      />

      {view === 'article' ? (
        <Card>
          <Text style={styles.hint}>藍底的字是多益題庫裡的字，點一下看意思</Text>
          <Text style={styles.passage} testID="article-passage">
            {result.segments.map((s, i) =>
              s.id ? (
                <Text key={i} style={styles.hl} onPress={() => setDetail(BANK.byId.get(s.id!) ?? null)} suppressHighlighting>
                  {s.text}
                </Text>
              ) : (
                <Text key={i}>{s.text}</Text>
              ),
            )}
          </Text>
        </Card>
      ) : (
        <View>
          {totalHits === 0 ? <Text style={styles.empty}>這段文字沒有對到題庫的字，看看下面的延伸字。</Text> : null}
          {result.words.length ? <Group title="多益單字" items={result.words} onOpen={setDetail} /> : null}
          {result.phrases.length ? <Group title="片語" items={result.phrases} onOpen={setDetail} /> : null}
          {result.extra.length ? (
            <Card>
              <Text style={styles.groupTitle}>文章延伸字</Text>
              <Text style={styles.hint}>題庫外、6 個字母以上的字，點一下聽發音</Text>
              <View style={styles.extraWrap}>
                {result.extra.map((x) => (
                  <Pressable key={x.word} onPress={() => speak(x.word)} style={styles.extraChip} accessibilityRole="button">
                    <Ionicons name="volume-medium-outline" size={13} color={colors.textSub} />
                    <Text style={styles.extraText}>{x.word}</Text>
                  </Pressable>
                ))}
              </View>
            </Card>
          ) : null}
        </View>
      )}

      <Card>
        <Text style={styles.label2}>單字本名稱</Text>
        <TextInput value={title} onChangeText={setTitle} style={styles.titleInput} placeholder="例如：貨櫃延誤 Email" placeholderTextColor={colors.textMuted} />
        <View style={styles.actRow}>
          <Button
            label={saved ? '已存好' : '存成我的單字本'}
            icon={saved ? 'checkmark' : 'bookmark-outline'}
            tone="outline"
            small
            disabled={totalHits === 0}
            onPress={save}
            style={{ flex: 1 }}
            testID="article-save"
          />
          <Button
            label="直接考這批單字"
            icon="play"
            tone="dark"
            small
            disabled={totalHits === 0}
            onPress={() => onQuiz({ id: bookId, title: title.trim() || '這篇文章', itemIds })}
            style={{ flex: 1 }}
            testID="article-quiz"
          />
        </View>
      </Card>

      <DetailSheet entry={detail} onClose={() => setDetail(null)} />
    </View>
  );
}

function Stat({ n, label }: { n: number; label: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statN}>{n}</Text>
      <Text style={styles.statL}>{label}</Text>
    </View>
  );
}

/** 文章裡跟原形不一樣的寫法（不分大小寫、去重複） */
function otherForms(m: MatchItem): string[] {
  const base = m.entry.en.toLowerCase();
  return [...new Set(m.forms.map((f) => f.toLowerCase()))].filter((f) => f !== base);
}

function Group({ title, items, onOpen }: { title: string; items: MatchItem[]; onOpen: (e: BankEntry) => void }) {
  return (
    <Card>
      <Text style={styles.groupTitle}>
        {title} {items.length}
      </Text>
      {items.map((m) => (
        <Pressable key={m.entry.id} onPress={() => onOpen(m.entry)} style={styles.wordRow} accessibilityRole="button">
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Text style={styles.wordEn}>{m.entry.en}</Text>
              <LevelTag level={m.entry.level} />
            </View>
            <Text style={styles.wordZh} numberOfLines={1}>
              {m.entry.zh}
              {otherForms(m).length ? `　文中：${otherForms(m).join('、')}` : ''}
            </Text>
          </View>
          <Pressable onPress={() => speak(m.entry.en)} style={styles.iconBtn} hitSlop={6} accessibilityRole="button" accessibilityLabel={`播放 ${m.entry.en}`}>
            <Ionicons name="volume-medium-outline" size={17} color={colors.primary} />
          </Pressable>
        </Pressable>
      ))}
    </Card>
  );
}

function DetailSheet({ entry, onClose }: { entry: BankEntry | null; onClose: () => void }) {
  return (
    <Modal visible={!!entry} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="關閉">
        {entry ? (
          <Pressable style={styles.sheet} onPress={() => undefined} testID="article-detail">
            <View style={styles.sheetHead}>
              <View style={{ flex: 1 }}>
                <Text style={styles.sheetEn}>{entry.en}</Text>
                <Text style={styles.sheetZh}>{entry.zh}</Text>
              </View>
              <Pressable onPress={onClose} hitSlop={8} accessibilityRole="button" accessibilityLabel="關閉">
                <Ionicons name="close" size={22} color={colors.textSub} />
              </Pressable>
            </View>
            <AudioPair text={entry.en} style={{ marginTop: 10 }} />
            <View style={styles.sheetSec}>
              <View style={styles.secHead}>
                <Ionicons name="bulb-outline" size={14} color={colors.textSub} />
                <Text style={styles.secTitle}>記憶法</Text>
              </View>
              <Text style={styles.sheetBody}>{entry.hook}</Text>
            </View>
            <View style={styles.sheetSec}>
              <View style={styles.secHead}>
                <Ionicons name="briefcase-outline" size={14} color={colors.textSub} />
                <Text style={styles.secTitle}>例句</Text>
                <View style={{ flex: 1 }} />
                <Pressable onPress={() => speak(entry.example)} style={styles.iconBtnSm} accessibilityRole="button" accessibilityLabel="播放例句">
                  <Ionicons name="volume-medium-outline" size={15} color={colors.primary} />
                </Pressable>
              </View>
              <Text style={styles.sheetEx}>{entry.example}</Text>
              <Text style={styles.sheetExZh}>{entry.exampleZh}</Text>
            </View>
          </Pressable>
        ) : null}
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  h: { fontSize: 17, fontWeight: '700', color: colors.text },
  sub: { fontSize: 13.5, color: colors.textSub, marginTop: 4, marginBottom: 12 },
  input: {
    minHeight: 150,
    maxHeight: 260,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: 12,
    fontSize: 15,
    lineHeight: 22,
    color: colors.text,
    backgroundColor: colors.neutralTint,
  },
  sampleRow: { flexDirection: 'row', gap: 8, marginVertical: 12 },
  sampleBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 9,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  sampleText: { fontSize: 13.5, fontWeight: '600', color: colors.text },
  label: { fontSize: 12.5, fontWeight: '600', color: colors.textMuted, marginBottom: 8, marginTop: 2 },
  label2: { fontSize: 12.5, fontWeight: '600', color: colors.textMuted, marginBottom: 6 },
  empty: { fontSize: 13.5, color: colors.textMuted, marginBottom: 12 },
  bookRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: 12,
    marginBottom: 8,
  },
  bookTitle: { fontSize: 15, fontWeight: '600', color: colors.text },
  bookMeta: { fontSize: 12.5, color: colors.textSub, marginTop: 2 },
  iconBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  iconBtnSm: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  resHead: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  back: { flexDirection: 'row', alignItems: 'center', paddingVertical: 4 },
  backText: { fontSize: 14, color: colors.textSub, fontWeight: '500' },
  resTitle: { flex: 1, fontSize: 15, fontWeight: '600', color: colors.text, textAlign: 'right' },
  statRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  stat: { flex: 1, backgroundColor: colors.card, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, paddingVertical: 10, alignItems: 'center' },
  statN: { fontSize: 22, fontWeight: '700', color: colors.text, fontVariant: ['tabular-nums'] },
  statL: { fontSize: 12, color: colors.textSub, marginTop: 1 },
  hint: { fontSize: 12.5, color: colors.textMuted, marginBottom: 10 },
  passage: { fontSize: 15.5, lineHeight: 26, color: colors.text },
  hl: {
    color: colors.primaryDark,
    backgroundColor: colors.primarySoft,
    textDecorationLine: 'underline',
    textDecorationColor: colors.primary,
    fontWeight: '600',
  },
  groupTitle: { fontSize: 14, fontWeight: '600', color: colors.textSub, marginBottom: 4 },
  wordRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 9, borderTopWidth: 1, borderTopColor: colors.divider },
  wordEn: { fontSize: 16, fontWeight: '600', color: colors.text },
  wordZh: { fontSize: 13.5, color: colors.textSub, marginTop: 2 },
  extraWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  extraChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.slateSoft,
  },
  extraText: { fontSize: 13.5, color: colors.text, fontWeight: '500' },
  titleInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 15,
    color: colors.text,
    backgroundColor: colors.neutralTint,
    marginBottom: 12,
  },
  actRow: { flexDirection: 'row', gap: 10 },
  backdrop: { flex: 1, backgroundColor: 'rgba(17,24,39,0.35)', justifyContent: 'flex-end', padding: 12 },
  sheet: { backgroundColor: colors.card, borderRadius: 22, padding: 20, ...shadow, maxWidth: 520, width: '100%', alignSelf: 'center' },
  sheetHead: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  sheetEn: { fontSize: 26, fontWeight: '700', color: colors.text, letterSpacing: -0.4 },
  sheetZh: { fontSize: 17, fontWeight: '600', color: colors.primary, marginTop: 2 },
  sheetSec: { marginTop: 14, paddingTop: 12, borderTopWidth: 1, borderTopColor: colors.divider },
  secHead: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  secTitle: { fontSize: 13, fontWeight: '600', color: colors.textSub },
  sheetBody: { fontSize: 15, lineHeight: 22, color: colors.text },
  sheetEx: { fontSize: 15.5, lineHeight: 23, color: colors.text, fontWeight: '500' },
  sheetExZh: { fontSize: 14, lineHeight: 21, color: colors.textSub, marginTop: 2 },
});
