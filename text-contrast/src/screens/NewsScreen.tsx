import React, {useEffect, useState} from 'react';
import {Pressable, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, View} from 'react-native';
import {Header} from '../components/Header';
import {HeroBanner} from '../components/HeroBanner';
import {NewsCard} from '../components/NewsCard';
import {SearchBar} from '../components/SearchBar';
import {TopicCard} from '../components/TopicCard';
import {CATEGORIES, NEWS_ITEMS} from '../data';
import {palette} from '../theme';
import type {NewsCategory} from '../types';

type NewsScreenProps = {
  onBack: () => void;
  onOpenArticle: () => void;
};

export function NewsScreen({onBack, onOpenArticle}: NewsScreenProps) {
  const [category, setCategory] = useState<NewsCategory>('recommend');
  const [subscribed, setSubscribed] = useState(false);

  // 资讯页固定浅色，显式使用深色状态栏内容
  useEffect(() => {
    StatusBar.setBarStyle('dark-content', true);
  }, []);

  const items =
    category === 'recommend'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter(item => item.category === category);

  return (
    <View style={styles.root} testID="news-screen">
      <SafeAreaView style={styles.safe}>
        <Header title="资讯" onBack={onBack} testID="news-header" />
        <ScrollView testID="news-scroll" contentContainerStyle={styles.content}>
          <SearchBar />
          <HeroBanner onPress={onOpenArticle} />
          <View style={styles.chips}>
            {CATEGORIES.map(entry => {
              const active = entry.key === category;
              return (
                <Pressable
                  key={entry.key}
                  style={[styles.chip, active && styles.chipActive]}
                  onPress={() => setCategory(entry.key)}
                  accessibilityRole="button"
                  accessibilityState={{selected: active}}
                  testID={`news-chip-${entry.key}`}>
                  <Text style={active ? styles.chipActiveText : styles.chipText}>
                    {entry.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          {items.map(item => (
            <NewsCard key={item.id} item={item} onPress={onOpenArticle} />
          ))}
          <TopicCard
            subscribed={subscribed}
            onToggle={() => setSubscribed(value => !value)}
          />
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
    // 横屏时 core SafeAreaView 会把摄像头孔避让区当成整高的左右 inset，页面会窄一截；显式写 0 让它通栏
    paddingLeft: 0,
    paddingRight: 0,
  },
  content: {
    paddingHorizontal: 12,
    paddingBottom: 28,
  },
  chips: {
    flexDirection: 'row',
    columnGap: 8,
    marginVertical: 12,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 16,
    backgroundColor: palette.tagBg,
  },
  chipActive: {
    backgroundColor: palette.tagActiveBg,
  },
  chipText: {
    fontSize: 13,
    color: palette.tagText,
  },
  chipActiveText: {
    fontSize: 13,
    fontWeight: '600',
    color: palette.tagActiveText,
  },
});
