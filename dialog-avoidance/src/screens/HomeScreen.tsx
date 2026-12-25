import React, {useState} from 'react';
import {Image, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View} from 'react-native';
import {ActivityBanner} from '../components/ActivityBanner';
import {SectionCard} from '../components/SectionCard';
import {WelfareBlock} from '../components/WelfareBlock';
import {BANNERS, SECTION_ITEMS, TREND_TABS, WELFARE_ITEMS} from '../data';
import {getIsMD, groupSections} from '../logic/layout';
import {palette} from '../theme';
import {TrendKey} from '../types';

const searchIcon = require('../assets/icons/search.png');

type HomeScreenProps = {
  onOpenActivity: () => void;
  testID?: string;
};

export function HomeScreen({onOpenActivity, testID}: HomeScreenProps) {
  const {width: windowWidth} = useWindowDimensions();
  const isMD = getIsMD(windowWidth);
  const [trend, setTrend] = useState<TrendKey>('recommend');
  const sections = groupSections(SECTION_ITEMS);

  return (
    <View style={styles.root} testID={testID}>
      <View style={styles.header} testID="home-header">
        <View style={styles.trendRow}>
          {TREND_TABS.map(tab => {
            const active = trend === tab.key;
            return (
              <Pressable
                key={tab.key}
                onPress={() => setTrend(tab.key)}
                accessibilityRole="tab"
                accessibilityLabel={tab.label}
                accessibilityState={{selected: active}}
                testID={`home-trend-${tab.key}`}>
                <Text style={[styles.trendTab, active && styles.trendTabActive]}>{tab.label}</Text>
              </Pressable>
            );
          })}
          <View style={styles.spacer} />
          <Text style={styles.greeting}>Hi，欢迎回来</Text>
        </View>
        <Pressable
          style={styles.search}
          onPress={onOpenActivity}
          accessibilityRole="button"
          accessibilityLabel="搜索你想要的商品"
          testID="home-search">
          <Image source={searchIcon} style={styles.searchIcon} />
          <Text style={styles.searchText}>搜索你想要的商品</Text>
        </Pressable>
      </View>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        testID="home-scroll">
        <ActivityBanner
          banners={BANNERS}
          isMD={isMD}
          windowWidth={windowWidth}
          onPress={onOpenActivity}
          testID="home-banner"
        />
        <WelfareBlock items={WELFARE_ITEMS} isMD={isMD} onPress={onOpenActivity} testID="home-recommend" />
        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>甄选推荐</Text>
            <Pressable
              onPress={onOpenActivity}
              accessibilityRole="button"
              accessibilityLabel="更多"
              testID="home-section-more">
              <Text style={styles.more}>{'更多 >'}</Text>
            </Pressable>
          </View>
          {sections.map((group, groupIndex) => (
            <View key={groupIndex} style={styles.sectionRow} testID={`home-section-row-${groupIndex}`}>
              {group.map((item, itemIndex) => (
                <SectionCard
                  key={item.name}
                  item={item}
                  onPress={onOpenActivity}
                  testID={`home-card-${groupIndex * 2 + itemIndex}`}
                />
              ))}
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
  header: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: palette.card,
  },
  trendRow: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 30,
  },
  trendTab: {
    fontSize: 16,
    color: palette.textSecondary,
  },
  trendTabActive: {
    fontSize: 21,
    fontWeight: '700',
    color: palette.textPrimary,
  },
  spacer: {
    flex: 1,
  },
  greeting: {
    fontSize: 12,
    color: palette.textSecondary,
  },
  search: {
    height: 40,
    marginTop: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 8,
    backgroundColor: palette.searchBackground,
  },
  searchIcon: {
    width: 16,
    height: 16,
  },
  searchText: {
    fontSize: 13,
    color: palette.textTertiary,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 92,
    rowGap: 16,
  },
  section: {
    rowGap: 12,
  },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  sectionTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
    color: palette.textPrimary,
  },
  more: {
    fontSize: 12,
    color: palette.textTertiary,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    columnGap: 12,
  },
});
