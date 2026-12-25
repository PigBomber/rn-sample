import React, {useCallback, useEffect, useRef, useState} from 'react';
import type {NativeScrollEvent, NativeSyntheticEvent} from 'react-native';
import {Image, Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {getBannerMetrics, nextPage, padForPages} from '../logic/layout';
import {BANNER_AUTOPLAY_MS, IMAGE_FILL, palette} from '../theme';
import {BannerItem} from '../types';

const bannerOverlay = require('../assets/gradients/banner_overlay.png');

type ActivityBannerProps = {
  banners: BannerItem[];
  isMD: boolean;
  windowWidth: number;
  onPress: () => void;
  testID?: string;
};

export function ActivityBanner({banners, isMD, windowWidth, onPress, testID}: ActivityBannerProps) {
  const cols = isMD ? 2 : 1;
  const {cardWidth, cardHeight, pageInterval, pageCount} = getBannerMetrics(
    windowWidth,
    isMD,
    banners.length,
  );
  // 循环播放：最后一页不足两张时把开头的卡片接在后面
  const cards = padForPages(banners, cols);
  const scrollRef = useRef<ScrollView>(null);
  const [page, setPage] = useState(0);
  const [dragging, setDragging] = useState(false);

  // 窗口宽度变了（转屏、折展）分页距离跟着变，回到第一页
  useEffect(() => {
    setPage(0);
    scrollRef.current?.scrollTo({x: 0, animated: false});
  }, [pageInterval]);

  // 每 10 秒翻一页，末页回到第一页；手指拖着的时候不翻，松手后重新计时
  useEffect(() => {
    if (dragging || pageCount <= 1) {
      return;
    }
    const timer = setInterval(() => {
      scrollRef.current?.scrollTo({
        x: nextPage(page, pageCount) * pageInterval,
        animated: true,
      });
    }, BANNER_AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [dragging, page, pageCount, pageInterval]);

  // 松手时先按当前位置算一次并恢复自动播放，惯性停下后再按最终位置校正
  const handleScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      setDragging(false);
      const current = Math.round(event.nativeEvent.contentOffset.x / pageInterval);
      setPage(Math.min(pageCount - 1, Math.max(0, current)));
    },
    [pageCount, pageInterval],
  );

  return (
    <View style={{height: cardHeight}} testID={testID}>
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToAlignment="start"
        snapToInterval={pageInterval}
        decelerationRate="fast"
        onScrollBeginDrag={() => setDragging(true)}
        onScrollEndDrag={handleScrollEnd}
        onMomentumScrollEnd={handleScrollEnd}>
        {cards.map((banner, index) => (
          <Pressable
            key={index}
            style={[styles.card, {width: cardWidth, height: cardHeight, marginRight: isMD ? 12 : 0}]}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={banner.title}
            testID={index < banners.length ? `home-banner-${index}` : `home-banner-${index - banners.length}-wrap`}>
            <Image source={banner.image} style={IMAGE_FILL} resizeMode="stretch" />
            <Image source={bannerOverlay} style={IMAGE_FILL} resizeMode="stretch" />
            <View style={styles.copy}>
              <View style={styles.titleRow}>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>活动</Text>
                </View>
                <Text style={styles.title} numberOfLines={1}>
                  {banner.title}
                </Text>
              </View>
              <Text style={styles.desc} numberOfLines={1}>
                {banner.desc}
              </Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
      <View style={styles.dots} pointerEvents="none">
        {Array.from({length: pageCount}, (_, index) => (
          <View key={index} style={[styles.dot, index === page && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    justifyContent: 'flex-end',
    borderRadius: 20,
    overflow: 'hidden',
  },
  copy: {
    paddingLeft: 16,
    paddingBottom: 16,
    rowGap: 5,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 8,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    backgroundColor: palette.card,
  },
  tagText: {
    fontSize: 11,
    color: palette.primary,
  },
  title: {
    flexShrink: 1,
    fontSize: 20,
    fontWeight: '700',
    color: palette.card,
  },
  desc: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.95)',
  },
  dots: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    columnGap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  dotActive: {
    width: 12,
  },
});
