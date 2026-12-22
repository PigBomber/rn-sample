import React, {useState} from 'react';
import type {ListRenderItemInfo} from 'react-native';
import {Dimensions, FlatList, StyleSheet, Text, View} from 'react-native';
import {Header} from '../components/Header';
import {Wallpaper, WALLPAPERS} from '../data';
import {palette} from '../theme';
import {ScreenProps} from '../types';

// 卡片最小宽度
const CARD_MIN_WIDTH = 160;
const MIN_COLUMNS = 2;
const MAX_COLUMNS = 6;

function columnsFor(width: number): number {
  const columns = Math.floor(width / CARD_MIN_WIDTH);
  return Math.max(MIN_COLUMNS, Math.min(MAX_COLUMNS, columns));
}

export function WallpaperGridScreen({onBack}: ScreenProps) {
  // 只在进入页面时取一次窗口宽度
  const [columns] = useState(() => columnsFor(Dimensions.get('window').width));

  const renderWallpaper = ({item}: ListRenderItemInfo<Wallpaper>) => (
    <View style={styles.cell} testID={`wallpaper-item-${item.id}`}>
      <View style={[styles.cover, {backgroundColor: item.tint}]} />
      <Text style={styles.title} numberOfLines={1}>
        {item.title}
      </Text>
    </View>
  );

  return (
    <View style={styles.root} testID="wallpaper-screen">
      <Header title="壁纸宫格" onBack={onBack} testID="wallpaper-header" />
      <FlatList
        key={columns}
        style={styles.list}
        contentContainerStyle={styles.content}
        data={WALLPAPERS}
        keyExtractor={item => item.id}
        numColumns={columns}
        renderItem={renderWallpaper}
        testID="wallpaper-grid"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
  },
  list: {
    flex: 1,
  },
  content: {
    padding: 4,
  },
  cell: {
    flex: 1,
    minWidth: 0,
    margin: 4,
    paddingBottom: 8,
    borderRadius: 10,
    backgroundColor: palette.card,
    overflow: 'hidden',
  },
  cover: {
    width: '100%',
    aspectRatio: 1,
  },
  title: {
    marginTop: 8,
    marginHorizontal: 8,
    fontSize: 12,
    color: palette.textPrimary,
  },
});
