import React from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {Header} from '../components/Header';
import {palette} from '../theme';
import {Route} from '../types';

type Scenario = {
  key: Exclude<Route, 'home'>;
  title: string;
  summary: string;
};

const SCENARIOS: Scenario[] = [
  {key: 'transfer', title: '转账', summary: '金额输入 · 安全数字键盘'},
  {key: 'board', title: '留言板', summary: '发送留言 · 英文全键盘'},
];

export function HomeScreen({
  onOpen,
}: {
  onOpen: (route: Exclude<Route, 'home'>) => void;
}) {
  return (
    <View style={styles.root} testID="home">
      <Header title="RN 键盘易操作 Demo" />
      <ScrollView contentContainerStyle={styles.content}>
        {SCENARIOS.map(scenario => (
          <Pressable
            key={scenario.key}
            style={styles.card}
            onPress={() => onOpen(scenario.key)}
            accessibilityRole="button"
            accessibilityLabel={scenario.title}
            testID={`home-${scenario.key}`}>
            <Text style={styles.cardTitle}>{scenario.title}</Text>
            <Text style={styles.cardSummary}>{scenario.summary}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
  },
  content: {
    padding: 12,
  },
  card: {
    marginBottom: 12,
    paddingVertical: 18,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: palette.card,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  cardSummary: {
    marginTop: 4,
    fontSize: 13,
    color: palette.textSecondary,
  },
});
