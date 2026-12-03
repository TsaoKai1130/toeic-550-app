import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { stopSpeaking } from './src/audio';
import { initContentSync } from './src/contentSync';
import { NavContext, type NavParams, type TabKey } from './src/nav';
import { SearchModal } from './src/components/SearchModal';
import { GrammarScreen } from './src/screens/GrammarScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { MistakesScreen } from './src/screens/MistakesScreen';
import { PracticeScreen } from './src/screens/PracticeScreen';
import { VocabScreen } from './src/screens/VocabScreen';
import { StoreProvider, useStore } from './src/store';
import { colors } from './src/theme';

type IconName = keyof typeof Ionicons.glyphMap;

const TABS: { key: TabKey; label: string; icon: IconName; iconActive: IconName }[] = [
  { key: 'home', label: '今日', icon: 'calendar-outline', iconActive: 'calendar' },
  { key: 'vocab', label: '單字', icon: 'albums-outline', iconActive: 'albums' },
  { key: 'grammar', label: '文法', icon: 'school-outline', iconActive: 'school' },
  { key: 'practice', label: '練習', icon: 'checkbox-outline', iconActive: 'checkbox' },
  { key: 'mistakes', label: '錯題', icon: 'alert-circle-outline', iconActive: 'alert-circle' },
];

function TabBar({ tab, onPress, badge }: { tab: TabKey; onPress: (t: TabKey) => void; badge: number }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.tabBar, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      {TABS.map((t) => {
        const active = t.key === tab;
        return (
          <Pressable
            key={t.key}
            testID={`tab-${t.key}`}
            style={styles.tabItem}
            onPress={() => onPress(t.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
          >
            <View>
              <Ionicons
                name={active ? t.iconActive : t.icon}
                size={25}
                color={active ? colors.text : colors.textMuted}
              />
              {t.key === 'mistakes' && badge > 0 ? (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{badge > 99 ? '99+' : badge}</Text>
                </View>
              ) : null}
            </View>
            <Text style={[styles.tabLabel, active && { color: colors.text, fontWeight: '600' }]}>{t.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function Shell() {
  const { ready, state } = useStore();
  const [tab, setTab] = useState<TabKey>('home');
  const [params, setParams] = useState<NavParams>({ nonce: 0 });

  const navigate = useCallback((next: TabKey, p?: Omit<NavParams, 'nonce'>) => {
    stopSpeaking();
    setParams((prev) => ({ ...p, nonce: prev.nonce + 1 }));
    setTab(next);
  }, []);

  const [search, setSearch] = useState<{ open: boolean; query: string; key: number }>({ open: false, query: '', key: 0 });
  const openSearch = useCallback((query?: string) => {
    stopSpeaking();
    setSearch((prev) => ({ open: true, query: query ?? '', key: prev.key + 1 }));
  }, []);
  const closeSearch = useCallback(() => {
    stopSpeaking();
    setSearch((prev) => ({ ...prev, open: false }));
  }, []);

  const [focus, setFocus] = useState(false);
  const nav = useMemo(
    () => ({ tab, params, navigate, openSearch, focus, setFocus }),
    [tab, params, navigate, openSearch, focus],
  );

  if (!ready) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  // 五個畫面都保持掛載，切換分頁時作答狀態才不會消失（用 display 切換顯示）
  const screens: { key: TabKey; node: React.ReactNode }[] = [
    { key: 'home', node: <HomeScreen /> },
    { key: 'vocab', node: <VocabScreen /> },
    { key: 'grammar', node: <GrammarScreen /> },
    { key: 'practice', node: <PracticeScreen /> },
    { key: 'mistakes', node: <MistakesScreen /> },
  ];

  return (
    <NavContext.Provider value={nav}>
      <SafeAreaView style={styles.root} edges={['top', 'left', 'right']}>
        <View style={{ flex: 1 }}>
          {screens.map((s) => (
            <View key={s.key} style={[styles.screen, tab !== s.key && styles.hidden]}>
              {s.node}
            </View>
          ))}
        </View>
        {focus && tab === 'grammar' ? null : <TabBar tab={tab} onPress={(t) => navigate(t)} badge={state.mistakes.length} />}
      </SafeAreaView>
      <SearchModal key={search.key} visible={search.open} initialQuery={search.query} onClose={closeSearch} />
    </NavContext.Provider>
  );
}

export default function App() {
  React.useEffect(() => {
    initContentSync();
  }, []);
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <StoreProvider>
        <Shell />
      </StoreProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  screen: { flex: 1 },
  hidden: { display: 'none' },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 8,
  },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 },
  tabLabel: { fontSize: 11.5, fontWeight: '500', color: colors.textMuted },
  badge: {
    position: 'absolute',
    top: -4,
    right: -10,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: { fontSize: 10, fontWeight: '800', color: '#fff' },
});
