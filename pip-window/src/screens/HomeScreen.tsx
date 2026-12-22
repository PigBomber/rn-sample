import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {Header} from '../components/Header';
import {palette} from '../theme';
import {Route} from '../types';

type HomeScreenProps = {
  onOpen: (route: Exclude<Route, 'home'>) => void;
};

export function HomeScreen({onOpen}: HomeScreenProps) {
  return (
    <View style={styles.root} testID="home">
      <Header title="RN 画中画适配 Demo" />
      <View style={styles.content}>
        <Pressable
          style={styles.card}
          onPress={() => onOpen('video')}
          accessibilityRole="button"
          accessibilityLabel="视频播放"
          testID="home-video">
          <Text style={styles.cardTitle}>视频播放</Text>
        </Pressable>
      </View>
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
