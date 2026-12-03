import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { speak, stopSpeaking } from '../audio';
import type { Level } from '../data/levels';
import { useStore } from '../store';
import { colors, radius, shadow } from '../theme';
import { canSpell, makeChoices, makeTiles, pickRound, shuffle, type QuizItem, type QuizMode, type Tile } from '../utils/vocabQuiz';
import { ALL_QUIZ_ITEMS, BANK, imageFor, toQuizItem, WORD_QUIZ_ITEMS } from '../vocabBank';
import { ChoiceList } from './ChoiceList';
import { AudioPair, Button, Card, IconBadge, Pill, ProgressBar, type IconName } from './ui';

/** 出題範圍：等級，或某一本單字本（含還沒存的「這篇文章」） */
export type QuizSource = { type: 'level'; level: Level } | { type: 'book'; id: string; title: string; itemIds: string[] };

const MODES: { key: QuizMode; label: string; icon: IconName }[] = [
  { key: 'en2zh', label: '英翻中', icon: 'text-outline' },
  { key: 'zh2en', label: '中翻英', icon: 'language-outline' },
  { key: 'listen', label: '聽力選義', icon: 'headset-outline' },
  { key: 'spell', label: '字母塊拼字', icon: 'grid-outline' },
];

const ROUND = 10;
const KEYS = ['A', 'B', 'C', 'D'];

interface Q {
  item: QuizItem;
  choices: QuizItem[];
}

export function VocabQuiz({
  source,
  onSourceChange,
  tempBook,
}: {
  source: QuizSource;
  onSourceChange: (s: QuizSource) => void;
  /** 貼文抽字還沒存檔的那一批 */
  tempBook: QuizSource | null;
}) {
  const { state, recordAnswer, missWord } = useStore();
  const [mode, setMode] = useState<QuizMode>('en2zh');
  const [nonce, setNonce] = useState(0);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [right, setRight] = useState(0);
  const [missed, setMissed] = useState<QuizItem[]>([]);

  const sourceKey = source.type === 'level' ? `lv${source.level}` : `bk${source.id}:${source.itemIds.length}`;

  const round: Q[] = useMemo(() => {
    let pool: QuizItem[];
    if (source.type === 'level') pool = pickRound(WORD_QUIZ_ITEMS.filter((w) => w.level <= source.level && (mode !== 'spell' || canSpell(w))), source.level, ROUND);
    else
      pool = shuffle(
        source.itemIds
          .map((id) => BANK.byId.get(id))
          .filter((e): e is NonNullable<typeof e> => !!e)
          .map(toQuizItem)
          .filter((w) => mode !== 'spell' || canSpell(w)),
      ).slice(0, ROUND);
    return pool.map((item) => ({ item, choices: makeChoices(item, ALL_QUIZ_ITEMS, mode === 'zh2en' ? 'en' : 'zh') }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sourceKey, mode, nonce]);

  useEffect(() => {
    stopSpeaking();
    setIdx(0);
    setPicked(null);
    setRight(0);
    setMissed([]);
  }, [round]);

  useEffect(() => () => stopSpeaking(), []);

  const total = round.length;
  const finished = total > 0 && idx >= total;
  const q = round[Math.min(idx, total - 1)];

  // 聽力選義：一出題就自動播放
  useEffect(() => {
    if (mode === 'listen' && q && !finished) speak(q.item.en);
  }, [mode, q, finished]);

  const answer = (ok: boolean) => {
    if (!q) return;
    if (ok) {
      setRight((r) => r + 1);
      recordAnswer('vw', q.item.id, true);
    } else {
      setMissed((m) => [...m, q.item]);
      missWord(q.item.id);
    }
  };

  const onPick = (key: string) => {
    if (picked || !q) return;
    setPicked(key);
    const choice = q.choices[KEYS.indexOf(key)];
    answer(choice.id === q.item.id);
    if (mode === 'zh2en') speak(q.item.en);
  };

  const next = () => {
    stopSpeaking();
    setPicked(null);
    setIdx((i) => i + 1);
  };

  const levelPills: Level[] = [550, 750, 900];

  return (
    <View>
      <Text style={styles.label}>出題範圍</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0, marginBottom: 12 }}>
        {levelPills.map((l) => (
          <Pill
            key={l}
            label={`${l} 單字`}
            active={source.type === 'level' && source.level === l}
            onPress={() => onSourceChange({ type: 'level', level: l })}
          />
        ))}
        {tempBook && tempBook.type === 'book' && !state.notebooks.some((n) => n.id === tempBook.id) ? (
          <Pill
            icon="document-text-outline"
            label={`${tempBook.title} ${tempBook.itemIds.length}`}
            active={source.type === 'book' && source.id === tempBook.id}
            onPress={() => onSourceChange(tempBook)}
          />
        ) : null}
        {state.notebooks.map((n) => (
          <Pill
            key={n.id}
            icon="bookmark-outline"
            label={`${n.title.length > 10 ? n.title.slice(0, 10) + '…' : n.title} ${n.itemIds.length}`}
            active={source.type === 'book' && source.id === n.id}
            onPress={() => onSourceChange({ type: 'book', id: n.id, title: n.title, itemIds: n.itemIds })}
          />
        ))}
      </ScrollView>

      <View style={styles.modeGrid}>
        {MODES.map((m) => {
          const active = m.key === mode;
          return (
            <Pressable
              key={m.key}
              testID={`quiz-mode-${m.key}`}
              onPress={() => setMode(m.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              style={({ pressed }) => [styles.modeBtn, active && styles.modeBtnActive, pressed && { opacity: 0.8 }]}
            >
              <Ionicons name={m.icon} size={16} color={active ? colors.primary : colors.textSub} />
              <Text style={[styles.modeText, active && styles.modeTextActive]}>{m.label}</Text>
            </Pressable>
          );
        })}
      </View>

      {total === 0 ? (
        <Card style={{ alignItems: 'center', paddingVertical: 30 }}>
          <IconBadge name="file-tray-outline" tone="neutral" size={48} />
          <Text style={[styles.qZh, { marginTop: 10, fontSize: 16 }]}>這個範圍沒有可以出的題目</Text>
          <Text style={styles.sub}>{mode === 'spell' ? '拼字只考單一英文字，換個範圍或題型試試。' : '換個範圍試試。'}</Text>
        </Card>
      ) : finished ? (
        <Card style={{ alignItems: 'center', paddingVertical: 26 }}>
          <IconBadge name={right === total ? 'trophy-outline' : 'barbell-outline'} tone="blue" size={52} />
          <Text style={styles.bigScore}>
            答對 {right} / {total}
          </Text>
          <Text style={styles.sub}>{missed.length ? '答錯的字已收進錯題本，今天會再出現在「到期複習」。' : '全對！換個題型再挑戰。'}</Text>
          {missed.length ? (
            <View style={{ alignSelf: 'stretch', marginTop: 14 }}>
              {missed.map((m) => (
                <MissRow key={m.id} item={m} />
              ))}
            </View>
          ) : null}
          <Button label="再來一輪" icon="refresh" tone="dark" onPress={() => setNonce((n) => n + 1)} style={{ marginTop: 18, alignSelf: 'stretch' }} />
        </Card>
      ) : q ? (
        <>
          <View style={styles.progRow}>
            <Text style={styles.progText}>
              第 {idx + 1} / {total} 題
            </Text>
            <Text style={styles.progText}>答對 {right}</Text>
          </View>
          <View style={{ marginBottom: 12 }}>
            <ProgressBar value={idx / total} color={colors.ink} />
          </View>

          {mode === 'spell' ? (
            <SpellQuestion key={`${nonce}-${idx}-${q.item.id}`} item={q.item} onDone={(ok) => answer(ok)} onNext={next} last={idx === total - 1} />
          ) : (
            <>
              <QuestionCard mode={mode} item={q.item} revealed={picked !== null} />
              <ChoiceList
                choices={q.choices.map((c, i) => ({ key: KEYS[i], text: mode === 'zh2en' ? c.en : c.zh, sub: mode === 'zh2en' ? c.zh : c.en }))}
                selected={picked}
                answer={KEYS[q.choices.findIndex((c) => c.id === q.item.id)]}
                onSelect={onPick}
              />
              {picked ? (
                <Button
                  label={idx === total - 1 ? '看結果' : '下一題'}
                  icon="arrow-forward"
                  tone="dark"
                  onPress={next}
                  style={{ marginTop: 4 }}
                  testID="quiz-next"
                />
              ) : null}
            </>
          )}
        </>
      ) : null}
    </View>
  );
}

function QuestionCard({ mode, item, revealed }: { mode: QuizMode; item: QuizItem; revealed: boolean }) {
  const img = imageFor(item.id);
  if (mode === 'listen') {
    return (
      <View style={[styles.qCard, { alignItems: 'center' }]}>
        <Pressable onPress={() => speak(item.en)} accessibilityRole="button" accessibilityLabel="播放" style={({ pressed }) => [styles.bigPlay, pressed && { opacity: 0.8 }]}>
          <Ionicons name="volume-high" size={30} color="#fff" />
        </Pressable>
        <View style={styles.speedRow}>
          <Pressable onPress={() => speak(item.en, 'normal')} style={styles.speedBtn} accessibilityRole="button">
            <Text style={styles.speedText}>1.0x</Text>
          </Pressable>
          <Pressable onPress={() => speak(item.en, 'slow')} style={styles.speedBtn} accessibilityRole="button">
            <Text style={styles.speedText}>0.75x</Text>
          </Pressable>
        </View>
        <Text style={[styles.qHint, revealed && styles.qReveal]}>{revealed ? item.en : '聽發音，選出中文意思'}</Text>
      </View>
    );
  }
  if (mode === 'zh2en') {
    return (
      <View style={[styles.qCard, { alignItems: 'center' }]}>
        <Text style={styles.qHint}>選出對應的英文</Text>
        <Text style={styles.qZh}>{item.zh}</Text>
      </View>
    );
  }
  return (
    <View style={styles.qCard}>
      {img ? <Image source={img} style={styles.thumb} resizeMode="cover" accessibilityLabel={`${item.en} 插畫`} /> : null}
      <View style={styles.enRow}>
        <Text style={styles.qEn} numberOfLines={1} adjustsFontSizeToFit>
          {item.en}
        </Text>
        <AudioPair text={item.en} />
      </View>
    </View>
  );
}

function MissRow({ item }: { item: QuizItem }) {
  return (
    <View style={styles.missRow}>
      <View style={{ flex: 1 }}>
        <Text style={styles.missEn}>{item.en}</Text>
        <Text style={styles.missZh}>{item.zh}</Text>
      </View>
      <Pressable onPress={() => speak(item.en)} hitSlop={6} style={styles.missSpeak} accessibilityRole="button" accessibilityLabel={`播放 ${item.en}`}>
        <Ionicons name="volume-medium-outline" size={17} color={colors.primary} />
      </Pressable>
    </View>
  );
}

// ---------------- 字母塊拼字 ----------------
function SpellQuestion({ item, onDone, onNext, last }: { item: QuizItem; onDone: (ok: boolean) => void; onNext: () => void; last: boolean }) {
  const word = item.en.toLowerCase();
  const tiles = useMemo<Tile[]>(() => makeTiles(word), [word]);
  const n = word.length - 1;
  const [slots, setSlots] = useState<(string | null)[]>(() => Array(n).fill(null));
  const [hints, setHints] = useState(0);
  const [status, setStatus] = useState<'play' | 'right' | 'wrong'>('play');

  const used = new Set(slots.filter(Boolean) as string[]);
  const tileByKey = new Map(tiles.map((t) => [t.key, t]));
  const letters = slots.map((k) => (k ? tileByKey.get(k)!.ch : ''));

  const settle = (next: (string | null)[], h: number) => {
    setSlots(next);
    if (next.every(Boolean)) {
      const guess = next.map((k) => tileByKey.get(k!)!.ch).join('');
      const ok = guess === word.slice(1) && h < n;
      setStatus(ok ? 'right' : 'wrong');
      onDone(ok);
      if (ok) speak(item.en);
    }
  };

  const tapTile = (t: Tile) => {
    if (status !== 'play' || used.has(t.key)) return;
    const i = slots.findIndex((s, k) => k >= hints && !s);
    if (i < 0) return;
    const next = [...slots];
    next[i] = t.key;
    settle(next, hints);
  };
  const tapSlot = (i: number) => {
    if (status !== 'play' || i < hints || !slots[i]) return;
    const next = [...slots];
    next[i] = null;
    setSlots(next);
  };
  const reset = () => {
    if (status !== 'play') return;
    setSlots(slots.map((s, i) => (i < hints ? s : null)));
  };
  const hint = () => {
    if (status !== 'play' || hints >= n) return;
    const h = hints + 1;
    const next: (string | null)[] = Array(n).fill(null);
    const taken = new Set<string>();
    for (let i = 0; i < h; i++) {
      const t = tiles.find((x) => x.ch === word[i + 1] && !taken.has(x.key))!;
      taken.add(t.key);
      next[i] = t.key;
    }
    // 其他已經放好的字母塊，沒被提示用掉的就留著
    for (let i = h; i < n; i++) if (slots[i] && !taken.has(slots[i]!)) next[i] = slots[i];
    setHints(h);
    settle(next, h);
  };

  const size = Math.min(36, Math.floor(292 / (n + 1)) - 4);

  return (
    <View>
      <View style={[styles.qCard, { alignItems: 'center' }]}>
        <View style={styles.spellHead}>
          <Text style={styles.qZh}>{item.zh}</Text>
          <Pressable onPress={() => speak(item.en, 'slow')} style={styles.missSpeak} accessibilityRole="button" accessibilityLabel="慢速播放">
            <Ionicons name="volume-medium-outline" size={18} color={colors.primary} />
          </Pressable>
        </View>
        <View style={styles.slotRow} testID="spell-slots">
          <View style={[styles.slot, styles.slotFixed, { width: size, height: size + 8 }]}>
            <Text style={[styles.slotText, { fontSize: size * 0.58 }]}>{word[0]}</Text>
          </View>
          {slots.map((k, i) => {
            const ch = letters[i];
            const done = status !== 'play';
            const bad = status === 'wrong' && ch !== word[i + 1];
            const good = done && !bad;
            return (
              <Pressable
                key={i}
                onPress={() => tapSlot(i)}
                accessibilityRole="button"
                accessibilityLabel={ch ? `移除 ${ch}` : '空格'}
                style={[
                  styles.slot,
                  { width: size, height: size + 8 },
                  ch ? styles.slotFilled : null,
                  i < hints ? styles.slotHint : null,
                  good ? styles.slotGood : null,
                  bad ? styles.slotBad : null,
                ]}
              >
                <Text style={[styles.slotText, { fontSize: size * 0.58 }, bad && { color: colors.dangerDark }, good && { color: colors.successDark }]}>
                  {ch}
                </Text>
              </Pressable>
            );
          })}
        </View>
        {status === 'wrong' ? <Text style={styles.answerLine}>正確拼法：{item.en}</Text> : null}
        {status === 'right' ? <Text style={[styles.answerLine, { color: colors.successDark }]}>拼對了！{hints ? `（用了 ${hints} 次提示）` : ''}</Text> : null}
      </View>

      <View style={styles.tileWrap}>
        {tiles.map((t) => {
          const isUsed = used.has(t.key);
          return (
            <Pressable
              key={t.key}
              testID={`tile-${t.key}`}
              onPress={() => tapTile(t)}
              disabled={isUsed || status !== 'play'}
              accessibilityRole="button"
              accessibilityLabel={`字母 ${t.ch}`}
              style={({ pressed }) => [styles.tile, isUsed && styles.tileUsed, pressed && { transform: [{ scale: 0.94 }] }]}
            >
              <Text style={[styles.tileText, isUsed && { color: colors.textMuted }]}>{t.ch}</Text>
            </Pressable>
          );
        })}
      </View>

      {status === 'play' ? (
        <View style={styles.spellActions}>
          <Button label="重拼" icon="refresh-outline" tone="outline" small onPress={reset} style={{ flex: 1 }} testID="spell-reset" />
          <Button label="提示一字" icon="bulb-outline" tone="outline" small onPress={hint} style={{ flex: 1 }} testID="spell-hint" />
        </View>
      ) : (
        <Button label={last ? '看結果' : '下一題'} icon="arrow-forward" tone="dark" onPress={onNext} testID="quiz-next" />
      )}
      <Text style={styles.spellTip}>點字母塊依序填入；點已填的格子可以拿回來</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 12.5, fontWeight: '600', color: colors.textMuted, marginBottom: 8 },
  modeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  modeBtn: {
    width: '48.5%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  modeBtnActive: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  modeText: { fontSize: 14, fontWeight: '500', color: colors.textSub },
  modeTextActive: { color: colors.primaryDark, fontWeight: '600' },
  progRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  progText: { fontSize: 13, fontWeight: '600', color: colors.textSub, fontVariant: ['tabular-nums'] },
  qCard: {
    backgroundColor: colors.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    marginBottom: 12,
    ...shadow,
  },
  thumb: { width: '100%', aspectRatio: 16 / 9, borderRadius: 12, marginBottom: 12, backgroundColor: colors.slateSoft },
  enRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  qEn: { flex: 1, fontSize: 30, fontWeight: '700', color: colors.text, letterSpacing: -0.5 },
  qZh: { fontSize: 24, fontWeight: '700', color: colors.text, textAlign: 'center' },
  qHint: { fontSize: 13, color: colors.textMuted, marginBottom: 6, marginTop: 6 },
  qReveal: { fontSize: 24, fontWeight: '700', color: colors.primary, marginTop: 10 },
  bigPlay: { width: 76, height: 76, borderRadius: 38, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  speedRow: { flexDirection: 'row', gap: 8, marginTop: 12 },
  speedBtn: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card },
  speedText: { fontSize: 13, fontWeight: '600', color: colors.text },
  sub: { fontSize: 14, lineHeight: 21, color: colors.textSub, textAlign: 'center', marginTop: 6 },
  bigScore: { fontSize: 26, fontWeight: '700', color: colors.text, marginTop: 10 },
  missRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 9, borderTopWidth: 1, borderTopColor: colors.divider },
  missEn: { fontSize: 16, fontWeight: '600', color: colors.text },
  missZh: { fontSize: 13.5, color: colors.textSub, marginTop: 1 },
  missSpeak: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  spellHead: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 },
  slotRow: { flexDirection: 'row', gap: 4, justifyContent: 'center' },
  slot: { borderRadius: 8, borderBottomWidth: 2, borderColor: colors.textMuted, backgroundColor: colors.neutralTint, alignItems: 'center', justifyContent: 'center' },
  slotFixed: { backgroundColor: colors.slateSoft, borderColor: colors.text },
  slotFilled: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
  slotHint: { backgroundColor: colors.slateSoft, borderColor: colors.textSub },
  slotGood: { backgroundColor: colors.successSoft, borderColor: colors.success },
  slotBad: { backgroundColor: colors.dangerSoft, borderColor: colors.danger },
  slotText: { fontWeight: '700', color: colors.text },
  answerLine: { fontSize: 14.5, fontWeight: '600', color: colors.dangerDark, marginTop: 12 },
  tileWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginBottom: 14 },
  tile: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow,
  },
  tileUsed: { backgroundColor: colors.slateSoft, borderColor: colors.slateSoft, shadowOpacity: 0, elevation: 0 },
  tileText: { fontSize: 20, fontWeight: '700', color: colors.text },
  spellActions: { flexDirection: 'row', gap: 10 },
  spellTip: { fontSize: 12, color: colors.textMuted, textAlign: 'center', marginTop: 10 },
});
