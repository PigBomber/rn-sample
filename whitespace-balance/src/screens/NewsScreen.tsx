import React from 'react';
import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {Header} from '../components/Header';
import {NEWS, NewsItem, newsTint} from '../data';
import {palette} from '../theme';
import {ScreenProps} from '../types';

function NewsCard({item, index}: {item: NewsItem; index: number}) {
  return (
    <View style={styles.card} testID={`news-card-${item.id}`}>
      <View style={[styles.cover, {backgroundColor: newsTint(index)}]} />
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        <View style={styles.meta}>
          <Text style={styles.source}>{item.source}</Text>
          <Text style={styles.time}>{item.time}</Text>
        </View>
      </View>
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

export function NewsScreen({onBack}: ScreenProps) {
  return (
    <SafeAreaView style={styles.root} testID="news">
      <Header title="新闻" onBack={onBack} ownsTopInset={false} testID="news-header" />
      <FlatList
        testID="news-list"
        data={NEWS}
        keyExtractor={item => item.id}
        renderItem={({item, index}) => <NewsCard item={item} index={index} />}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
    // 横屏时 core SafeAreaView 把摄像头孔的避让区当成整高的左右 inset，标题栏和列表会窄一截；显式写 0 让页面通栏
    paddingLeft: 0,
    paddingRight: 0,
  },
  listContent: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  // 卡片最宽按手机屏设计，窗口再宽也不放大
  card: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: palette.card,
  },
  cover: {
    width: '100%',
    aspectRatio: 16 / 9,
  },
  body: {
    padding: 12,
  },
  title: {
    fontSize: 16,
    lineHeight: 22,
    color: palette.textPrimary,
  },
  meta: {
    flexDirection: 'row',
    marginTop: 6,
  },
  source: {
    fontSize: 12,
    color: palette.textSecondary,
  },
  time: {
    marginLeft: 12,
    fontSize: 12,
    color: palette.textSecondary,
  },
  separator: {
    height: 12,
  },
});
