import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {CARD_WIDTH} from '../data';
import {palette} from '../theme';
import type {Product} from '../types';

type Props = {
  product: Product;
  onPress: () => void;
};

export function ProductCard({product, onPress}: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress} testID={`product-card-${product.id}`}>
      <Image source={product.cover} style={styles.cover} testID={`product-cover-${product.id}`} />
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>
        <View style={styles.priceRow}>
          <Text style={styles.priceSymbol}>¥</Text>
          <Text style={styles.price}>{product.price}</Text>
        </View>
        <Text style={styles.sales} numberOfLines={1}>
          {product.sales}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: palette.card,
    borderRadius: 8,
    marginBottom: 12,
    paddingBottom: 8,
    overflow: 'hidden',
  },
  cover: {
    width: CARD_WIDTH,
    height: CARD_WIDTH,
  },
  body: {
    paddingHorizontal: 8,
  },
  title: {
    fontSize: 12,
    lineHeight: 17,
    color: palette.textPrimary,
    height: 34,
    marginTop: 6,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 4,
  },
  priceSymbol: {
    fontSize: 11,
    fontWeight: '700',
    color: palette.primary,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: palette.primary,
  },
  sales: {
    fontSize: 10,
    color: palette.textSecondary,
    marginTop: 2,
  },
});
