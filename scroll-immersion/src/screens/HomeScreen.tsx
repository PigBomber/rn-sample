import React from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {Header} from '../components/Header';
import {palette} from '../theme';
import {Route} from '../types';

type Scenario = {
  key: Exclude<Route, 'home'>;
  title: string;
};

const SCENARIOS: Scenario[] = [
  {key: 'messages', title: '消息列表'},
  {key: 'feed', title: '资讯流'},
  {key: 'favorites', title: '收藏'},
];

type HomeScreenProps = {
  onOpen: (route: Exclude<Route, 'home'>) => void;
};

export function HomeScreen({onOpen}: HomeScreenProps) {
  return (
    <View style={styles.root} testID="home">
      <Header title="RN 滑动沉浸 Demo" />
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
});
