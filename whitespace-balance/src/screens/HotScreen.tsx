import React from 'react';
import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {Header} from '../components/Header';
import {NEWS, NewsItem, newsTint} from '../data';
import {palette} from '../theme';
import {ScreenProps} from '../types';

function HotCard({item, index}: {item: NewsItem; index: number}) {
  return (
    <View style={styles.card} testID={`hot-card-${item.id}`}>
      <View style={[styles.cover, {backgroundColor: newsTint(index)}]} />
      <Text style={styles.title} numberOfLines={2}>
        {item.title}
      </Text>
      <Text style={styles.source} numberOfLines={1}>
        {item.source}
      </Text>
    </View>
  );
}

export function HotScreen({onBack}: ScreenProps) {
  return (
    <SafeAreaView style={styles.root} testID="hot">
      <Header title="热点" onBack={onBack} ownsTopInset={false} testID="hot-header" />
      <FlatList
        testID="hot-list"
        data={NEWS}
        numColumns={2}
        keyExtractor={item => item.id}
        renderItem={({item, index}) => <HotCard item={item} index={index} />}
        columnWrapperStyle={styles.row}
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
  // 两列按手机设计宽写死：164 × 2 + 间距 8 + 两侧 12 = 360
  row: {
    justifyContent: 'flex-start',
    paddingHorizontal: 12,
    paddingBottom: 10,
  },
  card: {
    width: 164,
    marginRight: 8,
    borderRadius: 10,
    paddingBottom: 10,
    overflow: 'hidden',
    backgroundColor: palette.card,
  },
  cover: {
    width: '100%',
    aspectRatio: 4 / 3,
  },
  title: {
    marginTop: 8,
    marginHorizontal: 10,
    fontSize: 14,
    lineHeight: 20,
    color: palette.textPrimary,
  },
  source: {
    marginTop: 4,
    marginHorizontal: 10,
    fontSize: 12,
    color: palette.textSecondary,
  },
});
