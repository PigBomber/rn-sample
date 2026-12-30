import React from 'react';
import {Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View} from 'react-native';
import {Header} from '../components/Header';
import {palette} from '../theme';
import type {Route} from '../types';

type Scenario = {
  key: Exclude<Route, 'home'>;
  title: string;
  summary: string;
};

const SCENARIOS: Scenario[] = [
  {key: 'reading', title: '阅读', summary: '资讯列表与文章阅读'},
  {key: 'music', title: '音乐播放', summary: '正在播放、歌词与播放列表'},
];

export function HomeScreen({
  onOpen,
}: {
  onOpen: (route: Exclude<Route, 'home'>) => void;
}) {
  return (
    <View style={styles.root} testID="home">
      <SafeAreaView style={styles.safe}>
        <Header title="RN 开合流畅 Demo" testID="home-header" />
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
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
  },
  safe: {
    flex: 1,
    backgroundColor: palette.page,
    paddingLeft: 0,
    paddingRight: 0,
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
