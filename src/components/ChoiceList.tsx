import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

export interface Choice {
  key: string;
  text: string;
  /** 小字（例如中文翻譯），只在作答後顯示 */
  sub?: string;
}

/** 通用選項列表：作答後鎖定，並標示正確（綠）與選錯（紅）。 */
export function ChoiceList({
  choices,
  selected,
  answer,
  onSelect,
  hideText,
}: {
  choices: Choice[];
  selected: string | null;
  answer: string;
  onSelect: (key: string) => void;
  /** Part 2 聽力模式：作答前不顯示選項文字 */
  hideText?: boolean;
}) {
  const locked = selected !== null;
  return (
    <View>
      {choices.map((c) => {
        const isAnswer = c.key === answer;
        const isPicked = c.key === selected;
        const good = locked && isAnswer;
        const bad = locked && isPicked && !isAnswer;
        const showText = !hideText || locked;
        return (
          <Pressable
            key={c.key}
            disabled={locked}
            onPress={() => onSelect(c.key)}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.row,
              good && styles.rowGood,
              bad && styles.rowBad,
              locked && !good && !bad && { opacity: 0.55 },
              pressed && { backgroundColor: colors.neutralTint },
            ]}
          >
            <View style={[styles.badge, good && styles.badgeGood, bad && styles.badgeBad]}>
              <Text style={[styles.badgeText, (good || bad) && { color: '#fff' }]}>{c.key}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.text, !showText && styles.hidden]}>{showText ? c.text : '先用耳朵聽'}</Text>
              {locked && c.sub ? <Text style={styles.sub}>{c.sub}</Text> : null}
            </View>
            {good ? <Ionicons name="checkmark" size={20} color={colors.success} /> : null}
            {bad ? <Ionicons name="close" size={20} color={colors.danger} /> : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    borderRadius: 14,
    paddingVertical: 13,
    paddingHorizontal: 14,
    marginBottom: 10,
    minHeight: 54,
  },
  rowGood: { backgroundColor: colors.successSoft, borderColor: colors.successLine },
  rowBad: { backgroundColor: colors.dangerSoft, borderColor: colors.dangerLine },
  badge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeGood: { backgroundColor: colors.success, borderColor: colors.success },
  badgeBad: { backgroundColor: colors.danger, borderColor: colors.danger },
  badgeText: { fontSize: 14, fontWeight: '600', color: colors.text },
  text: { fontSize: 16, lineHeight: 22, color: colors.text },
  hidden: { color: colors.textMuted, fontSize: 14 },
  sub: { fontSize: 13, lineHeight: 19, color: colors.textSub, marginTop: 2 },
});
