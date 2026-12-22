import React, {useEffect, useRef, useState} from 'react';
import type {GestureResponderEvent, ListRenderItemInfo} from 'react-native';
import {
  FlatList,
  LayoutAnimation,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {Header} from '../components/Header';
import {NewsItem, NEWS_ITEMS} from '../data';
import {palette} from '../theme';
import {ScreenProps} from '../types';

// 新闻图文分列阈值：父宽达到该值起增加一列
const LANE_THRESHOLDS = [600, 900, 1200, 1500];

function baseColumns(width: number): number {
  return 1 + LANE_THRESHOLDS.filter(threshold => width >= threshold).length;
}

function touchDistance(event: GestureResponderEvent): number {
  const [a, b] = event.nativeEvent.touches;
  return Math.hypot(a.pageX - b.pageX, a.pageY - b.pageY);
}

export function NewsListScreen({onBack}: ScreenProps) {
  const {width} = useWindowDimensions();
  const [columns, setColumns] = useState(() => baseColumns(width));
  const pinchStart = useRef({distance: 0, columns: 1});

  // 窗口宽度变化时回到基准列数
  useEffect(() => {
    setColumns(baseColumns(width));
  }, [width]);

  const onTouchStart = (event: GestureResponderEvent) => {
    if (event.nativeEvent.touches.length !== 2) {
      return;
    }
    pinchStart.current = {distance: touchDistance(event), columns};
  };

  const onTouchMove = (event: GestureResponderEvent) => {
    const {touches} = event.nativeEvent;
    if (touches.length !== 2 || pinchStart.current.distance === 0) {
      return;
    }
    const scale = touchDistance(event) / pinchStart.current.distance;
    // 捏合（scale < 1）列数变多，张开列数变少
    const next = Math.round(pinchStart.current.columns / scale);
    if (next >= 1 && next !== columns) {
      setColumns(next);
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    }
  };

  const renderNews = ({item}: ListRenderItemInfo<NewsItem>) => (
    <View
      style={columns > 1 ? [styles.cell, styles.cellMulti] : styles.cell}
      testID={`news-item-${item.id}`}>
      <View style={[styles.cover, {backgroundColor: item.tint}]} />
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.summary} numberOfLines={2}>
          {item.summary}
        </Text>
        <Text style={styles.meta} numberOfLines={1}>
          {item.source} · {item.time}
        </Text>
      </View>
    </View>
  );

  return (
    <View
      style={styles.root}
      testID="news-screen"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}>
      <Header title="新闻图文" onBack={onBack} testID="news-header" />
      <FlatList
        key={columns}
        style={styles.list}
        contentContainerStyle={styles.content}
        data={NEWS_ITEMS}
        keyExtractor={item => item.id}
        numColumns={columns}
        renderItem={renderNews}
        testID="news-list"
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
    paddingBottom: 24,
  },
  cell: {
    margin: 4,
    marginBottom: 12,
    borderRadius: 10,
    backgroundColor: palette.card,
    overflow: 'hidden',
  },
  cellMulti: {
    flex: 1,
    minWidth: 0,
  },
  cover: {
    width: '100%',
    aspectRatio: 16 / 9,
  },
  body: {
    padding: 10,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 20,
    color: palette.textPrimary,
  },
  summary: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 18,
    color: palette.textSecondary,
  },
  meta: {
    marginTop: 8,
    fontSize: 12,
    color: palette.textSecondary,
  },
});
