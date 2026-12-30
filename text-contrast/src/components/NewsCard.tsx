import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {palette} from '../theme';
import type {NewsItem} from '../types';

type NewsCardProps = {
  item: NewsItem;
  onPress: () => void;
};

export function NewsCard({item, onPress}: NewsCardProps) {
  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={item.title}
      testID={`news-card-${item.id}`}>
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2} testID={`news-title-${item.id}`}>
          {item.title}
        </Text>
        <Text style={styles.summary} numberOfLines={2} testID={`news-summary-${item.id}`}>
          {item.summary}
        </Text>
        <View style={styles.metaRow}>
          <Text style={styles.meta} testID={`news-meta-${item.id}`}>
            {item.source} · {item.time}
          </Text>
          <Text style={styles.like} allowFontScaling={false} testID={`news-like-${item.id}`}>
            ♡ {item.likes}
          </Text>
        </View>
      </View>
      <View style={[styles.thumb, {backgroundColor: item.tint}]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: palette.card,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  body: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  summary: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
    color: palette.textBody,
  },
  metaRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  meta: {
    fontSize: 12,
    color: palette.textMeta,
  },
  like: {
    fontSize: 12,
    color: palette.textMuted,
  },
  thumb: {
    width: 96,
    height: 72,
    borderRadius: 8,
  },
});
