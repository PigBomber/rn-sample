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
import {SideBar} from '../components/SideBar';
import {TabBar} from '../components/TabBar';
import {FAVORITE_ITEMS, FavoriteItem} from '../data';
import {HEADER_HEIGHT, palette, SIDEBAR_WIDTH, TAB_BAR_HEIGHT} from '../theme';
import {ScreenProps, TabItem} from '../types';

const TABS: TabItem[] = [
  {key: 'all', label: '全部'},
  {key: 'article', label: '文章'},
  {key: 'video', label: '视频'},
  {key: 'folder', label: '收藏夹'},
];

// 窗口宽度达到这个值时，页签从底部迁到左侧侧栏
const WIDE_MIN_WINDOW_WIDTH = 840;
// 滚动多远后导航完全收起
const COLLAPSE_DISTANCE = 80;

function FavoriteRow({item}: {item: FavoriteItem}) {
  return (
    <View style={styles.row} testID={`favorite-row-${item.id}`}>
      <Text style={styles.title} numberOfLines={1}>
        {item.title}
      </Text>
      <View style={styles.meta}>
        <Text style={styles.metaText}>{item.owner}</Text>
        <Text style={styles.metaText}>{item.count} 条内容</Text>
      </View>
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

export function FavoritesScreen({onBack}: ScreenProps) {
  const {width: windowWidth} = useWindowDimensions();
  const isWide = windowWidth >= WIDE_MIN_WINDOW_WIDTH;

  const [tab, setTab] = useState('all');
  const lastOffset = useRef(0);
  const collapseOffset = useRef(0);
  const [collapseRatio, setCollapseRatio] = useState(0);
  const navHidden = collapseRatio >= 1;

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    // 宽屏下页签在左侧常驻，不需要跟随滚动收起
    if (isWide) {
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
    if (isWide) {
      return;
    }
    if (event.nativeEvent.contentOffset.y > 0) {
      return;
    }
    collapseOffset.current = 0;
    lastOffset.current = 0;
    setCollapseRatio(0);
  };

  const data = tab === 'all' ? FAVORITE_ITEMS : FAVORITE_ITEMS.filter(item => item.category === tab);

  const list = (
    <FlatList
      testID="favorites-list"
      data={data}
      keyExtractor={item => item.id}
      renderItem={({item}) => <FavoriteRow item={item} />}
      ItemSeparatorComponent={Separator}
      contentContainerStyle={styles.listContent}
      onScroll={handleScroll}
      onScrollEndDrag={handleScrollEndDrag}
      scrollEventThrottle={16}
    />
  );

  // 收起时只收标题栏内容，状态栏避让区域保留
  const barStyle = {
    height: HEADER_HEIGHT * (1 - collapseRatio),
    opacity: 1 - collapseRatio,
  };
  const navStyle = [
    styles.bottomNav,
    {height: TAB_BAR_HEIGHT * (1 - collapseRatio), opacity: 1 - collapseRatio},
  ];

  if (isWide) {
    const sideStyle = [
      styles.sidebar,
      {width: navHidden ? 0 : SIDEBAR_WIDTH, opacity: 1 - collapseRatio},
    ];
    return (
      <View style={[styles.root, styles.rootWide]} testID="favorites">
        <View style={sideStyle} testID="favorites-sidebar">
          <SideBar items={TABS} active={tab} onChange={setTab} />
        </View>
        <View style={styles.main}>
          <View style={styles.header} testID="favorites-header">
            <Header title="收藏" onBack={onBack} rightLabel="新建" barStyle={barStyle} />
          </View>
          {list}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.root} testID="favorites">
      <View style={styles.header} testID="favorites-header">
        <Header title="收藏" onBack={onBack} rightLabel="新建" barStyle={barStyle} />
      </View>
      {list}
      <View style={navStyle} testID="favorites-tabbar">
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
  rootWide: {
    flexDirection: 'row',
  },
  main: {
    flex: 1,
  },
  sidebar: {
    overflow: 'hidden',
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: palette.divider,
  },
  header: {
    overflow: 'hidden',
  },
  bottomNav: {
    overflow: 'hidden',
  },
  listContent: {
    paddingBottom: 16,
  },
  row: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  meta: {
    marginTop: 6,
    flexDirection: 'row',
  },
  metaText: {
    marginRight: 16,
    fontSize: 12,
    color: palette.textSecondary,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginHorizontal: 16,
    backgroundColor: palette.divider,
  },
});
