import React, {useState} from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {Header} from '../components/Header';
import {FEED_TABS, PRODUCTS, Product} from '../data';
import {palette} from '../theme';
import {ScreenProps} from '../types';

/** 页签宽度小于这个值时，页签文字跟着缩小 */
const NARROW_TAB_WIDTH = 84;

export function FeedScreen({onBack}: ScreenProps) {
  const {width} = useWindowDimensions();
  const [tab, setTab] = useState(0);
  const tabWidth = width / FEED_TABS.length;
  const tabFontSize = tabWidth < NARROW_TAB_WIDTH ? 10 : 12;
  const products =
    tab === 0 ? PRODUCTS : PRODUCTS.filter(item => item.category === tab);

  return (
    <SafeAreaView style={styles.root} testID="feed">
      <Header
        title="猜你喜欢"
        onBack={onBack}
        insetOwner={false}
        testID="feed-header"
      />
      <View style={styles.tabs} testID="feed-tabs">
        {FEED_TABS.map((label, index) => {
          const active = index === tab;
          return (
            <Pressable
              key={label}
              style={styles.tab}
              onPress={() => setTab(index)}
              accessibilityRole="tab"
              accessibilityState={{selected: active}}
              testID={`feed-tab-${index}`}>
              <Text
                numberOfLines={1}
                style={[styles.tabText, {fontSize: tabFontSize}]}>
                {label}
              </Text>
              <View style={[styles.indicator, {opacity: active ? 1 : 0}]} />
            </Pressable>
          );
        })}
      </View>
      <ScrollView contentContainerStyle={styles.list} testID="feed-list">
        <View style={styles.column}>
          <View style={styles.notice} testID="feed-notice">
            <Text numberOfLines={1} style={styles.noticeText}>
              限时秒杀 · 满 299 减 30，今日 24 点结束
            </Text>
          </View>
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ProductCard({product}: {product: Product}) {
  const [integer, cent] = product.price.toFixed(2).split('.');
  const prefix = `feed-card-${product.id}`;
  return (
    <View style={styles.card} testID={prefix}>
      <View style={styles.coverWrap}>
        <View style={[styles.cover, {backgroundColor: product.color}]}>
          <View style={styles.coverDot} />
        </View>
      </View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2} testID={`${prefix}-title`}>
          {product.title}
        </Text>
        <View style={styles.tagRow} testID={`${prefix}-tags`}>
          {product.tags.map(tag => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
        <View style={styles.priceRow}>
          <View style={styles.priceGroup} testID={`${prefix}-price`}>
            <Text style={styles.priceSymbol}>¥</Text>
            <Text style={styles.priceInteger}>{integer}</Text>
            <Text style={styles.priceCent}>.{cent}</Text>
          </View>
          <Text style={styles.sales} testID={`${prefix}-sold`}>
            已售 {product.sold}
          </Text>
        </View>
        <View style={styles.shopRow}>
          <Text style={styles.shop} numberOfLines={1} testID={`${prefix}-shop`}>
            {product.shop}
          </Text>
          <Text style={styles.shopLink}>进店</Text>
          <View style={styles.spacer} />
          <Text style={styles.reviews} testID={`${prefix}-reviews`}>
            {product.reviews}
          </Text>
        </View>
        <View style={styles.bottomRow}>
          <View style={styles.coupon} testID={`${prefix}-coupon`}>
            <Text style={styles.couponText}>{product.coupon}</Text>
          </View>
          <View style={styles.spacer} />
          <Pressable
            style={styles.similar}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityLabel="找相似"
            testID={`${prefix}-similar`}>
            <Text style={styles.similarText}>找相似</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // 页面根是唯一的上下 inset owner；左右显式写 0，横屏时不给摄像头孔留侧边避让
  root: {
    flex: 1,
    paddingLeft: 0,
    paddingRight: 0,
    backgroundColor: palette.page,
  },
  tabs: {
    flexDirection: 'row',
    height: 40,
    backgroundColor: palette.bar,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: palette.divider,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabText: {
    color: palette.textPrimary,
  },
  indicator: {
    position: 'absolute',
    bottom: 0,
    width: 20,
    height: 2,
    borderRadius: 1,
    backgroundColor: palette.primary,
  },
  list: {
    padding: 12,
  },
  column: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
  },
  notice: {
    height: 28,
    justifyContent: 'center',
    paddingHorizontal: 12,
    marginBottom: 10,
    borderRadius: 6,
    backgroundColor: palette.tint,
  },
  noticeText: {
    fontSize: 10,
    color: palette.primary,
  },
  card: {
    flexDirection: 'row',
    marginBottom: 10,
    padding: 12,
    borderRadius: 12,
    backgroundColor: palette.card,
  },
  coverWrap: {
    marginRight: 12,
  },
  cover: {
    width: 112,
    height: 112,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverDot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.55)',
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    lineHeight: 20,
    color: palette.textPrimary,
    marginBottom: 6,
  },
  tagRow: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  tag: {
    height: 16,
    justifyContent: 'center',
    paddingHorizontal: 4,
    marginRight: 4,
    borderRadius: 3,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: palette.primary,
    backgroundColor: '#FFF7F5',
  },
  tagText: {
    fontSize: 9,
    color: palette.primary,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 4,
  },
  priceGroup: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexShrink: 1,
  },
  priceSymbol: {
    fontSize: 11,
    color: palette.primary,
  },
  priceInteger: {
    fontSize: 20,
    fontWeight: '700',
    color: palette.primary,
  },
  priceCent: {
    fontSize: 11,
    color: palette.primary,
    marginRight: 8,
  },
  sales: {
    flexShrink: 1,
    fontSize: 10,
    color: palette.textSecondary,
  },
  shopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  shop: {
    flexShrink: 1,
    fontSize: 11,
    color: palette.textPrimary,
  },
  shopLink: {
    fontSize: 11,
    color: palette.primary,
    marginLeft: 4,
    marginRight: 8,
  },
  reviews: {
    flexShrink: 1,
    fontSize: 10,
    color: palette.textSecondary,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  coupon: {
    height: 18,
    justifyContent: 'center',
    paddingHorizontal: 6,
    marginRight: 8,
    borderRadius: 3,
    backgroundColor: '#FFF1EE',
  },
  couponText: {
    fontSize: 9,
    color: palette.primary,
  },
  similar: {
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 4,
    backgroundColor: palette.page,
  },
  similarText: {
    fontSize: 10,
    color: palette.textPrimary,
  },
  spacer: {
    flex: 1,
  },
});
