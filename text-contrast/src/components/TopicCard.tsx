import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {palette} from '../theme';

type TopicCardProps = {
  subscribed: boolean;
  onToggle: () => void;
};

export function TopicCard({subscribed, onToggle}: TopicCardProps) {
  return (
    <View style={styles.card} testID="news-topic">
      <Text style={styles.title} testID="news-topic-title">
        今日话题
      </Text>
      <Text style={styles.text} testID="news-topic-text">
        你所在的城市，夏夜最值得去的地方是哪里？
      </Text>
      <Pressable
        style={styles.button}
        onPress={onToggle}
        accessibilityRole="button"
        accessibilityState={{selected: subscribed}}
        testID="news-subscribe">
        <Text style={styles.buttonText}>{subscribed ? '已订阅' : '订阅话题'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.topicBg,
    borderRadius: 12,
    padding: 16,
    marginTop: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: palette.topicText,
  },
  text: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
    color: palette.topicText,
  },
  button: {
    alignSelf: 'flex-start',
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: palette.buttonBg,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: palette.buttonText,
  },
});
