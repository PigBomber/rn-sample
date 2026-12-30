import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {PageHeader} from '../components/PageHeader';
import {TOPICS} from '../data';
import {palette} from '../theme';

export function DiscoverScreen() {
  return (
    <View style={styles.root} testID="screen-discover">
      <PageHeader title="发现" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.hint}>大家都在看</Text>
        <View style={styles.grid}>
          {TOPICS.map(topic => (
            <View key={topic.id} style={styles.tile} testID={`topic-${topic.id}`}>
              <Text style={styles.tileEmoji} allowFontScaling={false}>
                {topic.emoji}
              </Text>
              <Text style={styles.tileName}>{topic.name}</Text>
              <Text style={styles.tileCount}>{topic.count}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    padding: 12,
  },
  hint: {
    marginVertical: 4,
    fontSize: 13,
    color: palette.textSecondary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  tile: {
    width: '48.5%',
    marginBottom: 12,
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: palette.card,
  },
  tileEmoji: {
    fontSize: 28,
    lineHeight: 34,
  },
  tileName: {
    marginTop: 8,
    fontSize: 15,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  tileCount: {
    marginTop: 2,
    fontSize: 12,
    color: palette.textTertiary,
  },
});
