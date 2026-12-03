import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ActivityIndicator, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { APP_VERSION, checkForUpdates, hasNewApp, openUpdate, useContentSync } from '../contentSync';
import { colors, radius } from '../theme';
import { Card } from './ui';

const pad = (n: number) => String(n).padStart(2, '0');
function when(ts: number | null): string {
  if (!ts) return '尚未檢查';
  const d = new Date(ts);
  return `上次檢查 ${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** 有新版 APK 時出現在「今日」最上面的藍色橫幅 */
export function UpdateBanner() {
  const s = useContentSync();
  if (!hasNewApp(s) || !s.release) return null;
  const web = Platform.OS === 'web';
  return (
    <Pressable
      onPress={() => openUpdate(s)}
      accessibilityRole="button"
      testID="update-banner"
      style={({ pressed }) => [styles.banner, pressed && { opacity: 0.9 }]}
    >
      <Ionicons name={web ? 'refresh' : 'download-outline'} size={20} color="#fff" />
      <View style={{ flex: 1 }}>
        <Text style={styles.bannerTitle}>
          發現新版本 v{s.release.version} · {web ? '重新整理網頁即可更新' : '點此下載更新'}
        </Text>
        <Text style={styles.bannerSub} numberOfLines={1}>
          目前版本 v{APP_VERSION}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color="rgba(255,255,255,0.8)" />
    </Pressable>
  );
}

/** 版本與題庫同步狀態＋「檢查更新」按鈕 */
export function UpdateCard() {
  const s = useContentSync();
  const [msg, setMsg] = useState<string | null>(null);

  const run = async () => {
    setMsg(null);
    const r = await checkForUpdates();
    if (r === 'offline') setMsg('連不上網路，稍後再試');
    else if (r === 'newApp') setMsg(null);
    else if (r === 'newPack') setMsg('題庫已更新，新題目已加入練習');
    else setMsg(`已是最新版 v${APP_VERSION} · 題庫已同步`);
  };

  const packLine = s.packVersion ? `題庫包 v${s.packVersion}${s.packAdded ? ` · 加開 ${s.packAdded} 題` : ''}` : '題庫包尚未下載';

  return (
    <Card style={styles.card}>
      <View style={styles.row}>
        <View style={styles.icon}>
          <Ionicons name="cloud-download-outline" size={20} color={colors.text} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.title} testID="app-version">
            App 版本 v{APP_VERSION}
          </Text>
          <Text style={styles.sub} numberOfLines={1}>
            {packLine}
          </Text>
          <Text style={styles.sub} numberOfLines={1} testID="update-checked">
            {s.checking ? '檢查中…' : when(s.lastChecked)}
          </Text>
        </View>
        <Pressable
          onPress={run}
          disabled={s.checking}
          accessibilityRole="button"
          testID="update-check"
          style={({ pressed }) => [styles.pill, pressed && { opacity: 0.8 }]}
        >
          {s.checking ? <ActivityIndicator size="small" color={colors.text} /> : <Ionicons name="refresh" size={15} color={colors.text} />}
          <Text style={styles.pillText}>檢查更新</Text>
        </Pressable>
      </View>
      {msg ? (
        <View style={styles.msgRow} testID="update-msg">
          <Ionicons name={msg.startsWith('連不上') ? 'cloud-offline-outline' : 'checkmark-circle'} size={16} color={msg.startsWith('連不上') ? colors.textSub : colors.success} />
          <Text style={styles.msg}>{msg}</Text>
        </View>
      ) : null}
      <Text style={styles.note}>新題目會自動下載，不用重裝；App 有新版時會出現藍色提示。</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 14,
  },
  bannerTitle: { fontSize: 14.5, fontWeight: '700', color: '#fff' },
  bannerSub: { fontSize: 12, color: 'rgba(255,255,255,0.8)', marginTop: 1 },
  card: { marginTop: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  icon: { width: 40, height: 40, borderRadius: 12, backgroundColor: colors.slateSoft, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 15.5, fontWeight: '700', color: colors.text },
  sub: { fontSize: 12.5, color: colors.textSub, marginTop: 1 },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 34,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  pillText: { fontSize: 13.5, fontWeight: '600', color: colors.text },
  msgRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 12 },
  msg: { flex: 1, fontSize: 13.5, color: colors.text, fontWeight: '500' },
  note: { fontSize: 12, lineHeight: 18, color: colors.textMuted, marginTop: 10 },
});
