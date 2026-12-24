import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {Coupon} from '../data';
import {palette} from '../theme';

type CouponDialogProps = {
  coupon: Coupon;
  onClose: () => void;
  onUse: () => void;
};

// 屏幕正中的优惠券详情弹窗，作为页面内的浮层挂在页面根节点下
export function CouponDialog({coupon, onClose, onUse}: CouponDialogProps) {
  return (
    <View style={styles.layer} testID="coupon-dialog">
      <Pressable
        style={styles.mask}
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel="关闭"
        testID="coupon-mask"
      />
      <View style={styles.card} testID="coupon-card">
        <View style={styles.head} testID="coupon-head">
          <Text style={styles.amount}>
            <Text style={styles.amountSymbol}>¥</Text>
            {coupon.amount}
          </Text>
          <Text style={styles.threshold}>{coupon.threshold}</Text>
          <View style={styles.scope}>
            <Text style={styles.scopeText}>{coupon.scope}</Text>
          </View>
        </View>
        <View style={styles.body} testID="coupon-body">
          <View style={styles.row}>
            <Text style={styles.label}>有效期</Text>
            <Text style={styles.value}>{coupon.validity}</Text>
          </View>
          <Text style={styles.section}>适用商品</Text>
          {coupon.products.map(product => (
            <Text key={product} style={styles.product} numberOfLines={1}>
              · {product}
            </Text>
          ))}
          <Text style={styles.section}>使用规则</Text>
          <Text style={styles.rules} testID="coupon-rules">
            {coupon.rules.join('\n')}
          </Text>
        </View>
        <Pressable
          style={styles.button}
          onPress={onUse}
          accessibilityRole="button"
          testID="coupon-use">
          <Text style={styles.buttonText}>立即使用</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  layer: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mask: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  card: {
    width: 327,
    height: 464,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: palette.card,
  },
  head: {
    paddingVertical: 18,
    alignItems: 'center',
    backgroundColor: palette.coupon,
  },
  amount: {
    fontSize: 40,
    lineHeight: 46,
    fontWeight: '700',
    color: palette.onPromo,
  },
  amountSymbol: {
    fontSize: 24,
  },
  threshold: {
    marginTop: 2,
    fontSize: 13,
    color: palette.onPromo,
  },
  scope: {
    marginTop: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  scopeText: {
    fontSize: 11,
    color: palette.onPromo,
  },
  body: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  row: {
    height: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 14,
    color: palette.textSecondary,
  },
  value: {
    fontSize: 14,
    color: palette.textPrimary,
  },
  section: {
    marginTop: 10,
    marginBottom: 4,
    fontSize: 14,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  product: {
    height: 22,
    fontSize: 13,
    lineHeight: 22,
    color: palette.textPrimary,
  },
  rules: {
    fontSize: 13,
    lineHeight: 20,
    color: palette.textSecondary,
  },
  button: {
    marginTop: 12,
    marginHorizontal: 16,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.coupon,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
    color: palette.onPromo,
  },
});
