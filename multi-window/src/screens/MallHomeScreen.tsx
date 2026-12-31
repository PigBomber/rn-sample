import React, {useEffect, useState} from 'react';
import {Image, SafeAreaView, ScrollView, StyleSheet, Text, useWindowDimensions, View} from 'react-native';
import {FlashSaleStrip} from '../components/FlashSaleStrip';
import {HomeHeader} from '../components/HomeHeader';
import {ProductCard} from '../components/ProductCard';
import {QuickEntries} from '../components/QuickEntries';
import {TabBar} from '../components/TabBar';
import {BANNER, BANNER_HEIGHT, CARD_WIDTH, loadFeed} from '../data';
import {palette} from '../theme';
import type {Product} from '../types';

type Props = {
  cartCount: number;
  onOpenProduct: (id: string) => void;
  onTabSelect: (tab: string) => void;
};

function FeedSkeleton() {
  return (
    <View style={styles.grid} testID="feed-skeleton">
      {[0, 1, 2, 3, 4, 5].map(index => (
        <View key={index} style={styles.skeletonCard}>
          <View style={styles.skeletonCover} />
          <View style={styles.skeletonLine} />
          <View style={[styles.skeletonLine, styles.skeletonLineShort]} />
        </View>
      ))}
    </View>
  );
}

export function MallHomeScreen({cartCount, onOpenProduct, onTabSelect}: Props) {
  const {width, height} = useWindowDimensions();
  const [feed, setFeed] = useState<Product[] | null>(null);

  useEffect(() => {
    setFeed(null);
    let cancelled = false;
    loadFeed().then(list => {
      if (!cancelled) {
        setFeed(list);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [width, height]);

  return (
    <SafeAreaView style={styles.root} testID="mall-home">
      <HomeHeader />
      <Image source={BANNER} style={styles.banner} resizeMode="stretch" testID="mall-banner" />
      <QuickEntries />
      <View style={styles.feedHead}>
        <Text style={styles.feedTitle}>为你推荐</Text>
      </View>
      <ScrollView style={styles.feed} contentContainerStyle={styles.feedContent} testID="mall-home-feed">
        <FlashSaleStrip onPress={() => {}} />
        {feed === null ? (
          <FeedSkeleton />
        ) : (
          <View style={styles.grid} testID="product-grid">
            {feed.map(product => (
              <ProductCard key={product.id} product={product} onPress={() => onOpenProduct(product.id)} />
            ))}
          </View>
        )}
        <Text style={styles.footer}>已经到底啦</Text>
      </ScrollView>
      <TabBar cartCount={cartCount} onSelect={onTabSelect} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
  },
  banner: {
    width: '100%',
    height: BANNER_HEIGHT,
  },
  feedHead: {
    height: 32,
    justifyContent: 'center',
    paddingLeft: 12,
    marginTop: 8,
  },
  feedTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: palette.textPrimary,
  },
  feed: {
    flex: 1,
  },
  feedContent: {
    paddingBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
  },
  skeletonCard: {
    width: CARD_WIDTH,
    backgroundColor: palette.card,
    borderRadius: 8,
    marginBottom: 12,
    paddingBottom: 10,
    overflow: 'hidden',
  },
  skeletonCover: {
    width: CARD_WIDTH,
    height: CARD_WIDTH,
    backgroundColor: palette.skeleton,
  },
  skeletonLine: {
    height: 12,
    borderRadius: 4,
    backgroundColor: palette.skeleton,
    marginTop: 10,
    marginHorizontal: 8,
  },
  skeletonLineShort: {
    width: '50%',
  },
  footer: {
    textAlign: 'center',
    fontSize: 12,
    color: palette.textTertiary,
    marginTop: 8,
  },
});
