import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {PageHeader} from '../components/PageHeader';
import {FEED} from '../data';
import {palette} from '../theme';

export function HomeScreen() {
  return (
    <View style={styles.root} testID="screen-home">
      <PageHeader title="首页" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>周末去哪儿</Text>
          <Text style={styles.bannerSubtitle}>城市周边的 12 条徒步路线</Text>
        </View>
        <Text style={styles.section}>为你推荐</Text>
        {FEED.map(item => (
          <View key={item.id} style={styles.card} testID={`feed-${item.id}`}>
            <View style={[styles.cover, {backgroundColor: item.tint}]} />
            <Text style={styles.cardTitle} numberOfLines={2}>
              {item.title}
            </Text>
            <Text style={styles.cardSummary} numberOfLines={2}>
              {item.summary}
            </Text>
            <Text style={styles.cardMeta}>{item.meta}</Text>
          </View>
        ))}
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
  banner: {
    height: 120,
    borderRadius: 12,
    paddingHorizontal: 20,
    justifyContent: 'center',
    backgroundColor: palette.bannerTop,
  },
  bannerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: palette.bannerText,
  },
  bannerSubtitle: {
    marginTop: 6,
    fontSize: 14,
    color: palette.bannerText,
  },
  section: {
    marginVertical: 12,
    fontSize: 16,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  card: {
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: palette.card,
    paddingBottom: 14,
    overflow: 'hidden',
  },
  cover: {
    height: 72,
  },
  cardTitle: {
    marginTop: 12,
    marginHorizontal: 14,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  cardSummary: {
    marginTop: 6,
    marginHorizontal: 14,
    fontSize: 13,
    lineHeight: 19,
    color: palette.textSecondary,
  },
  cardMeta: {
    marginTop: 8,
    marginHorizontal: 14,
    fontSize: 12,
    color: palette.textTertiary,
  },
});
