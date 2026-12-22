import React, {useRef, useState} from 'react';
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import {Header} from '../components/Header';
import {TabBar} from '../components/TabBar';
import {FeedItem, FEED_ITEMS} from '../data';
import {HEADER_HEIGHT, palette, TAB_BAR_HEIGHT} from '../theme';
import {ScreenProps, TabItem} from '../types';

const TABS: TabItem[] = [
  {key: 'recommend', label: '推荐'},
  {key: 'follow', label: '关注'},
  {key: 'video', label: '视频'},
  {key: 'hot', label: '热点'},
];

// 窗口高度不超过这个值时开启滑动沉浸
const IMMERSION_MAX_WINDOW_HEIGHT = 700;
// 滚动多远后标题栏完全收起
const COLLAPSE_DISTANCE = 80;

function FeedRow({item}: {item: FeedItem}) {
  return (
    <View style={styles.row} testID={`feed-row-${item.id}`}>
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.summary} numberOfLines={2}>
          {item.summary}
        </Text>
        <Text style={styles.source}>{item.source}</Text>
      </View>
      <View style={[styles.cover, {backgroundColor: item.tint}]} />
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

export function FeedScreen({onBack}: ScreenProps) {
  const {height: windowHeight} = useWindowDimensions();
  const immersionEnabled = windowHeight < IMMERSION_MAX_WINDOW_HEIGHT;

  const [tab, setTab] = useState('recommend');
  const lastOffset = useRef(0);
  const collapseOffset = useRef(0);
  const [collapseRatio, setCollapseRatio] = useState(0);
  // 标题栏浮在列表上方，列表顶部留出与它相同的高度
  const [headerHeight, setHeaderHeight] = useState(HEADER_HEIGHT);

  // 用相邻两次滚动事件的位移累加，换算成 0~1 的收起进度
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (!immersionEnabled) {
      return;
    }
    const offset = event.nativeEvent.contentOffset.y;
    collapseOffset.current = Math.min(
      COLLAPSE_DISTANCE,
      collapseOffset.current + (offset - lastOffset.current),
    );
    lastOffset.current = offset;
    setCollapseRatio(Math.max(collapseOffset.current, 0) / COLLAPSE_DISTANCE);
  };

  const handleScrollEndDrag = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (!immersionEnabled) {
      return;
    }
    if (event.nativeEvent.contentOffset.y > 0) {
      return;
    }
    collapseOffset.current = 0;
    lastOffset.current = 0;
    setCollapseRatio(0);
  };

  const data = tab === 'recommend' ? FEED_ITEMS : FEED_ITEMS.filter(item => item.category === tab);

  return (
    <View style={styles.root} testID="feed">
      <FlatList
        testID="feed-list"
        data={data}
        keyExtractor={item => item.id}
        renderItem={({item}) => <FeedRow item={item} />}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={[styles.listContent, {paddingTop: headerHeight}]}
        onScroll={handleScroll}
        onScrollEndDrag={handleScrollEndDrag}
        scrollEventThrottle={16}
      />
      <View
        style={[styles.header, {opacity: 1 - collapseRatio}]}
        testID="feed-header"
        onLayout={event => setHeaderHeight(event.nativeEvent.layout.height)}>
        <Header title="资讯" onBack={onBack} rightLabel="搜索" />
      </View>
      <View style={styles.tabBar} testID="feed-tabbar">
        <TabBar items={TABS} active={tab} onChange={setTab} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.card,
  },
  listContent: {
    paddingBottom: TAB_BAR_HEIGHT,
  },
  row: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  body: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
    color: palette.textPrimary,
  },
  summary: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
    color: palette.textSecondary,
  },
  source: {
    marginTop: 6,
    fontSize: 12,
    color: palette.textSecondary,
  },
  cover: {
    width: 96,
    height: 72,
    marginLeft: 12,
    borderRadius: 6,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginHorizontal: 16,
    backgroundColor: palette.divider,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});
