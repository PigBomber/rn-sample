import React, {useState} from 'react';
import {Image, Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {DetailActionBar} from '../components/DetailActionBar';
import {SkuSheet} from '../components/SkuSheet';
import {HERO_HEIGHT} from '../data';
import {palette, STATUS_BAR_HEIGHT} from '../theme';
import type {Product} from '../types';

type Props = {
  product: Product;
  cartCount: number;
  selectedSku: string;
  onBack: () => void;
  onSelectSku: (sku: string) => void;
  onAddToCart: (quantity: number) => void;
  onBuyNow: (quantity: number) => void;
  onShop: () => void;
  onService: () => void;
  onCart: () => void;
};

const DETAIL_PARAGRAPHS = [
  '精选优质原料，多道工序把关，每一个细节都经得起推敲。日常使用场景反复打磨，只为带来更顺手的体验。',
  '人体工学设计，握感舒适，长时间使用也不易疲劳。轻量化机身便于随身携带，出差、通勤都能轻松应对。',
  '节能低耗，运行安静稳定。内置多重安全保护，老人和孩子都可以放心使用，居家办公两相宜。',
  '官方直供，支持七天无理由退换和一年质保。收到商品后请检查包装是否完整，如有问题请联系在线客服。',
];

export function ProductDetailScreen({
  product,
  cartCount,
  selectedSku,
  onBack,
  onSelectSku,
  onAddToCart,
  onBuyNow,
  onShop,
  onService,
  onCart,
}: Props) {
  const [sheetOpen, setSheetOpen] = useState(false);

  const add = (quantity: number) => {
    onAddToCart(quantity);
    setSheetOpen(false);
  };
  const buy = (quantity: number) => {
    onBuyNow(quantity);
    setSheetOpen(false);
  };

  return (
    <View style={styles.root} testID="product-detail">
      <View style={styles.gallery}>
        <Image source={product.cover} style={styles.hero} resizeMode="stretch" testID="detail-hero" />
        <Pressable style={styles.back} onPress={onBack} testID="detail-back">
          <Text style={styles.backText}>‹</Text>
        </Pressable>
      </View>
      <ScrollView style={styles.info} contentContainerStyle={styles.infoContent} testID="detail-info">
        <View style={styles.panel}>
          <View style={styles.priceRow}>
            <Text style={styles.priceSymbol}>¥</Text>
            <Text style={styles.price}>{product.price}</Text>
            <Text style={styles.original}>¥{product.originalPrice}</Text>
            <View style={styles.spacer} />
            <Text style={styles.sales}>{product.sales}</Text>
          </View>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.subtitle}>{product.subtitle}</Text>
          <View style={styles.tagRow}>
            {product.tags.map(tag => (
              <Text key={tag} style={styles.tag}>
                {tag}
              </Text>
            ))}
          </View>
        </View>
        <Pressable style={styles.skuRow} onPress={() => setSheetOpen(true)} testID="sku-row">
          <Text style={styles.skuLabel}>选择</Text>
          <Text style={styles.skuValue} numberOfLines={1}>
            {selectedSku || '请选择规格'}
          </Text>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
        <View style={styles.panel}>
          <View style={styles.shopRow}>
            <View style={styles.shopLogo}>
              <Text style={styles.shopLogoText}>{product.shop.slice(0, 1)}</Text>
            </View>
            <View style={styles.shopInfo}>
              <Text style={styles.shopName}>{product.shop}</Text>
              <Text style={styles.shopMeta}>自营 · 已服务 10 万+ 人</Text>
            </View>
            <Pressable style={styles.shopButton} onPress={onShop} testID="shop-enter">
              <Text style={styles.shopButtonText}>进店逛逛</Text>
            </Pressable>
          </View>
          <View style={styles.promiseRow}>
            <Text style={styles.promise}>✓ 正品保障</Text>
            <Text style={styles.promise}>✓ 极速退款</Text>
            <Text style={styles.promise}>✓ 七天无理由</Text>
          </View>
        </View>
        <View style={styles.panel}>
          <Text style={styles.sectionTitle}>宝贝评价（{product.reviews.length}）</Text>
          {product.reviews.map(review => (
            <View key={review.user} style={styles.review} testID={`review-${review.user}`}>
              <Text style={styles.reviewUser}>{review.user}</Text>
              <Text style={styles.reviewContent}>{review.content}</Text>
              <Text style={styles.reviewDate}>{review.date}</Text>
            </View>
          ))}
        </View>
        <View style={styles.panel}>
          <Text style={styles.sectionTitle}>商品详情</Text>
          {DETAIL_PARAGRAPHS.map(paragraph => (
            <Text key={paragraph.slice(0, 6)} style={styles.paragraph}>
              {paragraph}
            </Text>
          ))}
          <Image source={product.cover} style={styles.detailImage} resizeMode="stretch" testID="detail-image" />
          <Text style={styles.paragraph}>{DETAIL_PARAGRAPHS[0]}</Text>
          <Text style={styles.paragraph}>{DETAIL_PARAGRAPHS[1]}</Text>
        </View>
      </ScrollView>
      <DetailActionBar
        cartCount={cartCount}
        onShop={onShop}
        onService={onService}
        onCart={onCart}
        onAddToCart={() => setSheetOpen(true)}
        onBuyNow={() => setSheetOpen(true)}
      />
      {sheetOpen ? (
        <SkuSheet
          product={product}
          selectedSku={selectedSku}
          onSelect={onSelectSku}
          onClose={() => setSheetOpen(false)}
          onAddToCart={add}
          onBuyNow={buy}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
  },
  gallery: {
    width: '100%',
    height: HERO_HEIGHT,
  },
  hero: {
    width: '100%',
    height: HERO_HEIGHT,
  },
  back: {
    position: 'absolute',
    top: STATUS_BAR_HEIGHT + 6,
    left: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.82)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: {
    fontSize: 26,
    lineHeight: 30,
    color: palette.textPrimary,
    marginTop: -2,
  },
  info: {
    flex: 1,
  },
  infoContent: {
    paddingBottom: 12,
  },
  panel: {
    backgroundColor: palette.card,
    marginTop: 10,
    padding: 12,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  priceSymbol: {
    fontSize: 16,
    fontWeight: '700',
    color: palette.primary,
  },
  price: {
    fontSize: 26,
    fontWeight: '700',
    color: palette.primary,
  },
  original: {
    fontSize: 13,
    color: palette.textTertiary,
    textDecorationLine: 'line-through',
    marginLeft: 8,
  },
  spacer: {
    flex: 1,
  },
  sales: {
    fontSize: 12,
    color: palette.textSecondary,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 24,
    color: palette.textPrimary,
    marginTop: 8,
  },
  subtitle: {
    fontSize: 13,
    color: palette.textSecondary,
    marginTop: 4,
  },
  tagRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  tag: {
    fontSize: 11,
    color: palette.primary,
    backgroundColor: palette.tint,
    borderRadius: 3,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginRight: 6,
  },
  skuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.card,
    marginTop: 10,
    height: 48,
    paddingHorizontal: 12,
  },
  skuLabel: {
    width: 48,
    fontSize: 14,
    color: palette.textSecondary,
  },
  skuValue: {
    flex: 1,
    fontSize: 14,
    color: palette.textPrimary,
  },
  chevron: {
    fontSize: 20,
    color: palette.textTertiary,
  },
  shopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  shopLogo: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: palette.tint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shopLogoText: {
    fontSize: 20,
    color: palette.primary,
  },
  shopInfo: {
    flex: 1,
    marginLeft: 10,
  },
  shopName: {
    fontSize: 15,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  shopMeta: {
    fontSize: 12,
    color: palette.textSecondary,
    marginTop: 2,
  },
  shopButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: palette.primary,
  },
  shopButtonText: {
    fontSize: 12,
    color: palette.primary,
  },
  promiseRow: {
    flexDirection: 'row',
    marginTop: 12,
  },
  promise: {
    fontSize: 12,
    color: palette.textSecondary,
    marginRight: 16,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: palette.textPrimary,
    marginBottom: 12,
  },
  review: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.divider,
    paddingVertical: 10,
  },
  reviewUser: {
    fontSize: 12,
    color: palette.textSecondary,
  },
  reviewContent: {
    fontSize: 14,
    lineHeight: 21,
    color: palette.textPrimary,
    marginTop: 4,
  },
  reviewDate: {
    fontSize: 11,
    color: palette.textTertiary,
    marginTop: 4,
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 23,
    color: palette.textPrimary,
    marginBottom: 10,
  },
  detailImage: {
    width: '100%',
    height: 220,
    borderRadius: 8,
    marginVertical: 8,
  },
});
