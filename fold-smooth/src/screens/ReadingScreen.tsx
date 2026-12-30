import React, {useEffect, useRef, useState} from 'react';
import {
  Animated,
  Easing,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import {Header} from '../components/Header';
import {READING_ARTICLES} from '../data';
import {buildReadingFeed, type ReadingFeed, type ReadingFeedItem} from '../readingModel';
import {HEADER_HEIGHT, readerPalette as palette} from '../theme';

const TICKER_DISTANCE = 640;
const WIDE_BREAKPOINT = 600;
const LOAD_DELAY_MS = 260;

function useReadingFeed(width: number): ReadingFeed | null {
  const [feed, setFeed] = useState<ReadingFeed | null>(null);
  useEffect(() => {
    let active = true;
    setFeed(null);
    const timer = setTimeout(() => {
      if (!active) return;
      setFeed(buildReadingFeed(width));
    }, LOAD_DELAY_MS);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [width]);
  return feed;
}

function HeadlineTicker({text}: {text: string}) {
  const shift = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    shift.setValue(0);
    const loop = Animated.loop(
      Animated.timing(shift, {
        toValue: 1,
        duration: 11000,
        easing: Easing.linear,
        useNativeDriver: false,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [shift]);

  const translateX = shift.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -TICKER_DISTANCE],
  });

  return (
    <View style={styles.ticker} testID="reading-ticker">
      <View style={styles.tickerBadge}>
        <Text style={styles.tickerBadgeText} allowFontScaling={false}>
          快讯
        </Text>
      </View>
      <View style={styles.tickerWindow}>
        <Animated.Text
          style={[styles.tickerText, {transform: [{translateX}]}]}
          numberOfLines={1}
          allowFontScaling={false}>
          {text}
        </Animated.Text>
      </View>
    </View>
  );
}

function ReadingSkeleton() {
  return (
    <View style={styles.skeleton} testID="reading-skeleton">
      {[0, 1, 2, 3].map(index => (
        <View key={index} style={styles.skeletonCard}>
          <View style={[styles.skeletonBlock, styles.skeletonTag]} />
          <View style={[styles.skeletonBlock, styles.skeletonTitle]} />
          <View style={[styles.skeletonBlock, styles.skeletonLineWide]} />
          <View style={[styles.skeletonBlock, styles.skeletonLine]} />
        </View>
      ))}
    </View>
  );
}

function ArticleRow({
  item,
  active,
  dense,
  onPress,
}: {
  item: ReadingFeedItem;
  active?: boolean;
  dense?: boolean;
  onPress: () => void;
}) {
  const glyph =
    item.category === '科技' ? '◈' : item.category === '影像' ? '▣' : item.category === '文化' ? '◆' : '●';
  return (
    <Pressable
      style={[styles.row, active && styles.rowActive]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={item.title}
      testID={`reading-item-${item.id}`}>
      <View style={[styles.thumb, {backgroundColor: item.tint}]}>
        <Text style={styles.thumbGlyph} allowFontScaling={false}>
          {glyph}
        </Text>
      </View>
      <View style={styles.rowBody}>
        <Text style={styles.rowTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.rowExcerpt} numberOfLines={dense ? 1 : 2}>
          {item.excerpt}
        </Text>
        <View style={styles.rowMeta}>
          <Text style={styles.rowMetaText} numberOfLines={1}>
            {item.source} · {item.readMinutes} 分钟
          </Text>
          <Text style={styles.rowMetaText} allowFontScaling={false}>
            ♡ {item.likes}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

function ArticleDetail({
  item,
  onBackToList,
}: {
  item: ReadingFeedItem;
  onBackToList?: () => void;
}) {
  const [favorite, setFavorite] = useState(false);
  const article = READING_ARTICLES.find(entry => entry.id === item.id) ?? READING_ARTICLES[0];

  return (
    <View style={styles.detail} testID="reading-detail">
      {onBackToList ? (
        <Pressable
          style={styles.detailBack}
          onPress={onBackToList}
          accessibilityRole="button"
          accessibilityLabel="返回列表"
          testID="reading-back-to-list">
          <Text style={styles.detailBackText}>‹ 返回列表</Text>
        </Pressable>
      ) : null}
      <ScrollView testID="reading-article-scroll" contentContainerStyle={styles.articleContent}>
        <Text style={styles.articleCategory}>{item.category}</Text>
        <Text style={styles.articleTitle}>{article.title}</Text>
        <View style={styles.articleMetaRow}>
          <Text style={styles.articleMeta} numberOfLines={1}>
            {article.source} · {article.time} · {item.readMinutes} 分钟阅读
          </Text>
          <Pressable
            style={styles.favorite}
            onPress={() => setFavorite(value => !value)}
            accessibilityRole="button"
            accessibilityLabel={favorite ? '取消收藏' : '收藏'}
            testID="reading-favorite">
            <Text style={[styles.favoriteText, favorite && styles.favoriteTextActive]}>
              {favorite ? '★ 已收藏' : '☆ 收藏'}
            </Text>
          </Pressable>
        </View>
        {article.body.map((paragraph, index) => (
          <Text key={`${article.id}-${index}`} style={styles.articleParagraph}>
            {paragraph}
          </Text>
        ))}
        <View style={styles.keywordRow}>
          {item.keywords.slice(0, 4).map(word => (
            <Text key={word} style={styles.keyword}>
              #{word}
            </Text>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

function CompactReading({width}: {width: number}) {
  const feed = useReadingFeed(width);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (!feed) {
    return <ReadingSkeleton />;
  }

  const selected = selectedId ? feed.items.find(item => item.id === selectedId) : undefined;
  if (selected) {
    return <ArticleDetail item={selected} onBackToList={() => setSelectedId(null)} />;
  }

  return (
    <View style={styles.fill} testID="reading-compact">
      <HeadlineTicker text={feed.ticker} />
      <ScrollView testID="reading-list" contentContainerStyle={styles.listContent}>
        {feed.items.map(item => (
          <ArticleRow key={item.id} item={item} onPress={() => setSelectedId(item.id)} />
        ))}
      </ScrollView>
    </View>
  );
}

function WideReading({width}: {width: number}) {
  const feed = useReadingFeed(width);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (!feed) {
    return <ReadingSkeleton />;
  }

  const active = feed.items.find(item => item.id === selectedId) ?? feed.items[0];
  const listWidth = Math.max(240, Math.min(330, Math.round(width * 0.4)));

  return (
    <View style={styles.wide} testID="reading-wide">
      <View style={[styles.wideList, {width: listWidth}]}>
        <HeadlineTicker text={feed.ticker} />
        <ScrollView testID="reading-list" contentContainerStyle={styles.listContent}>
          {feed.items.map(item => (
            <ArticleRow
              key={item.id}
              item={item}
              dense
              active={item.id === active.id}
              onPress={() => setSelectedId(item.id)}
            />
          ))}
        </ScrollView>
      </View>
      <View style={styles.wideDivider} />
      <View style={styles.wideDetail}>
        <ArticleDetail key={active.id} item={active} />
      </View>
    </View>
  );
}

export function ReadingScreen({onBack}: {onBack: () => void}) {
  const {width} = useWindowDimensions();
  const wide = width >= WIDE_BREAKPOINT;

  return (
    <View style={styles.root} testID="reading-screen">
      <SafeAreaView style={styles.safe}>
        <Header
          title="阅读"
          onBack={onBack}
          titleColor={palette.textPrimary}
          barColor={palette.bar}
          actionColor={palette.primary}
          testID="reading-header"
        />
        {wide ? <WideReading width={width} /> : <CompactReading width={width} />}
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
    paddingLeft: 0,
    paddingRight: 0,
  },
  fill: {
    flex: 1,
  },
  ticker: {
    height: 36,
    marginHorizontal: 12,
    marginTop: 4,
    marginBottom: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: palette.tickerBg,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  tickerBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: palette.accent,
    marginRight: 8,
  },
  tickerBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  tickerWindow: {
    flex: 1,
    height: 24,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  tickerText: {
    width: TICKER_DISTANCE,
    fontSize: 13,
    color: palette.tickerText,
  },
  skeleton: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 8,
  },
  skeletonCard: {
    marginBottom: 12,
    padding: 14,
    borderRadius: 12,
    backgroundColor: palette.card,
  },
  skeletonBlock: {
    borderRadius: 4,
    backgroundColor: palette.skeleton,
  },
  skeletonTag: {
    width: 64,
    height: 14,
  },
  skeletonTitle: {
    width: '82%',
    height: 20,
    marginTop: 12,
  },
  skeletonLineWide: {
    width: '96%',
    height: 14,
    marginTop: 12,
    backgroundColor: palette.skeletonSoft,
  },
  skeletonLine: {
    width: '68%',
    height: 14,
    marginTop: 8,
    backgroundColor: palette.skeletonSoft,
  },
  listContent: {
    paddingHorizontal: 12,
    paddingBottom: 20,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 10,
    padding: 12,
    borderRadius: 12,
    backgroundColor: palette.card,
  },
  rowActive: {
    backgroundColor: palette.primarySoft,
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  thumbGlyph: {
    fontSize: 22,
    color: '#4A4137',
  },
  rowBody: {
    flex: 1,
    minWidth: 0,
  },
  rowTitle: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  rowExcerpt: {
    marginTop: 4,
    fontSize: 12,
    lineHeight: 18,
    color: palette.textSecondary,
  },
  rowMeta: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowMetaText: {
    fontSize: 11,
    color: palette.textMuted,
  },
  detail: {
    flex: 1,
  },
  detailBack: {
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  detailBackText: {
    fontSize: 14,
    color: palette.primary,
  },
  articleContent: {
    paddingHorizontal: 18,
    paddingBottom: 28,
  },
  articleCategory: {
    fontSize: 12,
    fontWeight: '600',
    color: palette.primary,
  },
  articleTitle: {
    marginTop: 8,
    fontSize: 22,
    lineHeight: 30,
    fontWeight: '700',
    color: palette.textPrimary,
  },
  articleMetaRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  articleMeta: {
    flex: 1,
    marginRight: 10,
    fontSize: 12,
    color: palette.textMuted,
  },
  favorite: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    backgroundColor: palette.primarySoft,
  },
  favoriteText: {
    fontSize: 12,
    color: palette.primary,
  },
  favoriteTextActive: {
    fontWeight: '700',
  },
  articleParagraph: {
    marginTop: 14,
    fontSize: 15,
    lineHeight: 26,
    color: palette.textPrimary,
  },
  keywordRow: {
    marginTop: 18,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  keyword: {
    marginRight: 8,
    marginBottom: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    overflow: 'hidden',
    fontSize: 12,
    color: palette.primary,
    backgroundColor: palette.primarySoft,
  },
  wide: {
    flex: 1,
    flexDirection: 'row',
  },
  wideList: {
    flexGrow: 0,
    flexShrink: 0,
  },
  wideDivider: {
    width: StyleSheet.hairlineWidth,
    backgroundColor: palette.divider,
  },
  wideDetail: {
    flex: 1,
    minWidth: 0,
  },
});
