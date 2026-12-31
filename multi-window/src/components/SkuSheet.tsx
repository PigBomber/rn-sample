import React, {useState} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {SKU_SHEET_TOP} from '../data';
import {palette, NAV_BAR_HEIGHT} from '../theme';
import type {Product} from '../types';

type Props = {
  product: Product;
  selectedSku: string;
  onSelect: (sku: string) => void;
  onClose: () => void;
  onAddToCart: (quantity: number) => void;
  onBuyNow: (quantity: number) => void;
};

export function SkuSheet({product, selectedSku, onSelect, onClose, onAddToCart, onBuyNow}: Props) {
  const [quantity, setQuantity] = useState(1);

  return (
    <View style={styles.overlay} testID="sku-sheet-overlay">
      <Pressable style={styles.backdrop} onPress={onClose} testID="sku-sheet-backdrop" />
      <View style={styles.sheet} testID="sku-sheet">
        <View style={styles.head}>
          <Image source={product.cover} style={styles.thumb} />
          <View style={styles.summary}>
            <View style={styles.priceRow}>
              <Text style={styles.priceSymbol}>¥</Text>
              <Text style={styles.price}>{product.price}</Text>
              <Text style={styles.original}>¥{product.originalPrice}</Text>
            </View>
            <Text style={styles.subtitle} numberOfLines={2}>
              {product.subtitle}
            </Text>
            <Text style={styles.picked}>已选：{selectedSku || '请选择规格'}</Text>
          </View>
          <Pressable style={styles.close} onPress={onClose} testID="sku-sheet-close">
            <Text style={styles.closeText}>✕</Text>
          </Pressable>
        </View>
        <Text style={styles.label}>规格</Text>
        <View style={styles.options} testID="sku-options">
          {product.skus.map(sku => {
            const selected = sku === selectedSku;
            return (
              <Pressable
                key={sku}
                style={[styles.option, selected && styles.optionSelected]}
                onPress={() => onSelect(sku)}
                testID={`sku-option-${sku}`}>
                <Text style={[styles.optionText, selected && styles.optionTextSelected]}>{sku}</Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={styles.label}>数量</Text>
        <View style={styles.stepper} testID="sku-quantity">
          <Pressable style={styles.stepButton} onPress={() => setQuantity(value => Math.max(1, value - 1))} testID="sku-minus">
            <Text style={styles.stepText}>−</Text>
          </Pressable>
          <Text style={styles.quantity}>{quantity}</Text>
          <Pressable style={styles.stepButton} onPress={() => setQuantity(value => value + 1)} testID="sku-plus">
            <Text style={styles.stepText}>＋</Text>
          </Pressable>
        </View>
        <View style={styles.footer}>
          <Pressable style={styles.cartButton} onPress={() => onAddToCart(quantity)} testID="sku-add-cart">
            <Text style={styles.cartButtonText}>加入购物车</Text>
          </Pressable>
          <Pressable style={styles.buyButton} onPress={() => onBuyNow(quantity)} testID="sku-buy-now">
            <Text style={styles.buyButtonText}>立即购买</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: SKU_SHEET_TOP,
    bottom: 0,
    backgroundColor: palette.card,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 16,
    paddingBottom: 16 + NAV_BAR_HEIGHT,
  },
  head: {
    flexDirection: 'row',
  },
  thumb: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  summary: {
    flex: 1,
    marginLeft: 12,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  priceSymbol: {
    fontSize: 14,
    fontWeight: '700',
    color: palette.primary,
  },
  price: {
    fontSize: 22,
    fontWeight: '700',
    color: palette.primary,
  },
  original: {
    fontSize: 12,
    color: palette.textTertiary,
    textDecorationLine: 'line-through',
    marginLeft: 8,
  },
  subtitle: {
    fontSize: 13,
    color: palette.textSecondary,
    marginTop: 4,
  },
  picked: {
    fontSize: 12,
    color: palette.textPrimary,
    marginTop: 4,
  },
  close: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    fontSize: 16,
    color: palette.textSecondary,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: palette.textPrimary,
    marginTop: 20,
    marginBottom: 10,
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  option: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: palette.page,
    marginRight: 10,
    marginBottom: 10,
  },
  optionSelected: {
    backgroundColor: palette.tint,
    borderWidth: 1,
    borderColor: palette.primary,
  },
  optionText: {
    fontSize: 13,
    color: palette.textPrimary,
  },
  optionTextSelected: {
    color: palette.primary,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepButton: {
    width: 32,
    height: 32,
    borderRadius: 6,
    backgroundColor: palette.page,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: {
    fontSize: 18,
    color: palette.textPrimary,
  },
  quantity: {
    minWidth: 44,
    textAlign: 'center',
    fontSize: 16,
    color: palette.textPrimary,
  },
  footer: {
    flexDirection: 'row',
    marginTop: 28,
  },
  cartButton: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    backgroundColor: palette.tint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: palette.primary,
  },
  buyButton: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    backgroundColor: palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  buyButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: palette.onPrimary,
  },
});
