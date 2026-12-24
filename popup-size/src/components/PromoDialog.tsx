import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {Promo} from '../data';
import {palette} from '../theme';

type PromoDialogProps = {
  promo: Promo;
  onClose: () => void;
  onBuy: () => void;
};

// 屏幕正中的活动图文弹窗，作为页面内的浮层挂在页面根节点下
export function PromoDialog({promo, onClose, onBuy}: PromoDialogProps) {
  return (
    <View style={styles.layer} testID="promo-dialog">
      <Pressable
        style={styles.mask}
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel="关闭"
        testID="promo-mask"
      />
      <View style={styles.card} testID="promo-card">
        <View style={styles.hero} testID="promo-hero">
          <Text style={styles.heroTitle}>{promo.bannerTitle}</Text>
          <Text style={styles.heroSubtitle}>{promo.bannerSubtitle}</Text>
        </View>
        <View style={styles.body} testID="promo-body">
          <Text style={styles.title}>{promo.title}</Text>
          <Text style={styles.period}>{promo.period}</Text>
          <Text style={styles.desc} numberOfLines={4}>
            {promo.desc}
          </Text>
          <Pressable
            style={styles.button}
            onPress={onBuy}
            accessibilityRole="button"
            testID="promo-buy">
            <Text style={styles.buttonText}>立即抢购</Text>
          </Pressable>
        </View>
        <Pressable
          style={styles.close}
          hitSlop={8}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="关闭"
          testID="promo-close">
          <Text style={styles.closeText}>✕</Text>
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
    width: '85%',
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: palette.card,
  },
  hero: {
    aspectRatio: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.promo,
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: '800',
    color: palette.onPromo,
  },
  heroSubtitle: {
    marginTop: 6,
    fontSize: 16,
    color: palette.onPromo,
  },
  body: {
    padding: 20,
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '700',
    color: palette.textPrimary,
  },
  period: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 18,
    color: palette.textSecondary,
  },
  desc: {
    marginTop: 12,
    fontSize: 14,
    lineHeight: 22,
    color: palette.textPrimary,
  },
  button: {
    marginTop: 20,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.promoDeep,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.onPromo,
  },
  close: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
  closeText: {
    fontSize: 13,
    lineHeight: 15,
    color: palette.onPromo,
  },
});
