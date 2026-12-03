import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { speak, stopSpeaking } from '../audio';
import { colors } from '../theme';
import { diffSpeech, speechTip, type DiffResult } from '../utils/speechDiff';
import { errorMessage, getRecognizer } from '../utils/speechRecognition';
import { Button, Divider } from './ui';

/**
 * 免費麥克風逐字糾正：唸一句英文 → 每個字變成綠色（唸對）或紅色（漏掉／唸錯）。
 * 點紅色的字會用 0.75x 慢速只唸那一個字。
 */
export function SpeechCheckPanel({
  target,
  label = '唸給我聽',
  onResult,
}: {
  target: string;
  label?: string;
  onResult?: (r: DiffResult) => void;
}) {
  const recognizer = useMemo(() => getRecognizer(), []);
  const [listening, setListening] = useState(false);
  const [result, setResult] = useState<DiffResult | null>(null);
  const [error, setError] = useState('');
  const cancelRef = useRef<(() => void) | null>(null);
  const gotResult = useRef(false);

  // 換句子就清掉上一次的結果
  useEffect(() => {
    setResult(null);
    setError('');
    setListening(false);
    cancelRef.current?.();
    cancelRef.current = null;
  }, [target]);

  useEffect(() => () => cancelRef.current?.(), []);

  const start = () => {
    stopSpeaking();
    setError('');
    setResult(null);
    gotResult.current = false;
    setListening(true);
    cancelRef.current = recognizer.start({
      onResult: (text) => {
        gotResult.current = true;
        const r = diffSpeech(target, text);
        setResult(r);
        onResult?.(r);
      },
      onError: (code) => {
        const msg = errorMessage(code);
        if (msg) setError(msg);
      },
      onEnd: () => {
        setListening(false);
        if (!gotResult.current) setError((e) => e || '沒有聽到聲音，靠近麥克風再試一次。');
      },
    });
  };

  const stop = () => {
    cancelRef.current?.();
    cancelRef.current = null;
    setListening(false);
  };

  if (!recognizer.supported) {
    return (
      <View style={styles.note} testID="sc-unsupported">
        <Ionicons name="mic-off-outline" size={16} color={colors.textMuted} style={{ marginTop: 2 }} />
        <Text style={styles.noteText}>{recognizer.note}</Text>
      </View>
    );
  }

  return (
    <View testID="sc-panel">
      <Button
        label={listening ? '聽你唸中…點一下停止' : result ? '再唸一次' : label}
        icon={listening ? 'stop-circle-outline' : 'mic-outline'}
        tone={listening ? 'dark' : 'outline'}
        onPress={listening ? stop : start}
        testID="sc-start"
      />
      {error ? (
        <Text style={styles.error} testID="sc-error">
          {error}
        </Text>
      ) : null}
      {result ? (
        <View testID="sc-result">
          <Divider />
          <View style={styles.pills}>
            {result.tokens.map((t, i) => (
              <Pressable
                key={`${t.text}-${i}`}
                disabled={t.ok}
                onPress={() => speak(t.text, 'slow')}
                accessibilityRole={t.ok ? 'text' : 'button'}
                accessibilityLabel={t.ok ? `${t.text} 唸對了` : `${t.text} 沒唸對，點一下聽慢速示範`}
                testID={t.ok ? 'sc-word-ok' : 'sc-word-miss'}
                style={({ pressed }) => [styles.pill, t.ok ? styles.pillOk : styles.pillBad, pressed && { opacity: 0.7 }]}
              >
                <Text style={[styles.pillText, { color: t.ok ? colors.successDark : colors.dangerDark }]}>{t.text}</Text>
                {!t.ok ? <Ionicons name="volume-low-outline" size={14} color={colors.dangerDark} /> : null}
              </Pressable>
            ))}
          </View>
          <Text style={styles.score} testID="sc-score">
            唸對 {result.correct} / {result.total} 個字
          </Text>
          <Text style={styles.heard} testID="sc-heard">
            系統聽到：{result.heard || '（沒有聲音）'}
          </Text>
          <Text style={styles.tip}>{speechTip(result)}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  note: { flexDirection: 'row', gap: 8, paddingVertical: 4 },
  noteText: { flex: 1, fontSize: 13, lineHeight: 19, color: colors.textSub },
  error: { fontSize: 13.5, color: colors.dangerDark, marginTop: 10, textAlign: 'center' },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, borderWidth: 1 },
  pillOk: { backgroundColor: colors.successSoft, borderColor: colors.successLine },
  pillBad: { backgroundColor: colors.dangerSoft, borderColor: colors.dangerLine },
  pillText: { fontSize: 17, fontWeight: '600' },
  score: { fontSize: 15, fontWeight: '700', color: colors.text, marginTop: 14 },
  heard: { fontSize: 13.5, lineHeight: 20, color: colors.textSub, marginTop: 4 },
  tip: { fontSize: 13.5, lineHeight: 20, color: colors.textSub, marginTop: 6 },
});
