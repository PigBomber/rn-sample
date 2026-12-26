import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {palette} from '../theme';
import type {FeedItem} from '../types';

export function FeedCard({item}: {item: FeedItem}) {
  return (
    <View style={styles.card} testID={`feed-card-${item.id}`}>
      {item.video ? (
        <View style={[styles.thumb, styles.videoThumb, {backgroundColor: item.tint}]}>
          <View style={styles.playBadge}>
            <View style={styles.playIcon} />
          </View>
        </View>
      ) : null}
      <View style={styles.row}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        {item.video ? null : (
          <View style={[styles.thumb, {backgroundColor: item.tint}]} />
        )}
      </View>
      <Text style={styles.source}>{item.source}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
    backgroundColor: palette.card,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    flex: 1,
    fontSize: 16,
    lineHeight: 23,
    color: palette.textPrimary,
  },
  thumb: {
    width: 96,
    height: 72,
    borderRadius: 8,
    marginLeft: 12,
  },
  videoThumb: {
    width: '100%',
    height: 180,
    marginLeft: 0,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.36)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playIcon: {
    width: 0,
    height: 0,
    borderTopWidth: 10,
    borderBottomWidth: 10,
    borderLeftWidth: 16,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: '#FFFFFF',
    marginLeft: 4,
  },
  source: {
    marginTop: 8,
    fontSize: 12,
    color: palette.textSecondary,
  },
});
