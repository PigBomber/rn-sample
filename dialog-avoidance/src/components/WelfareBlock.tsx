import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {IMAGE_FILL, palette} from '../theme';
import {WelfareItem} from '../types';

type WelfareBlockProps = {
  items: WelfareItem[];
  isMD: boolean;
  onPress: () => void;
  testID?: string;
};

export function WelfareBlock({items, isMD, onPress, testID}: WelfareBlockProps) {
  // 窄屏 3 个、宽屏 6 个
  const shown = items.slice(0, isMD ? 6 : 3);
  const imageSize = isMD ? 72 : 60;

  return (
    <Pressable
      style={[styles.block, {height: isMD ? 186 : 174}]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="福利专区"
      testID={testID}>
      {/* ArkUI 版用 linearGradient 画底色；RN core 没有渐变，用渐变图拉伸铺满 */}
      <Image
        source={require('../assets/gradients/welfare.png')}
        style={IMAGE_FILL}
        resizeMode="stretch"
      />
      <View style={styles.header}>
        <Text style={styles.title}>福利专区</Text>
        <Pressable
          style={styles.coupon}
          onPress={onPress}
          accessibilityRole="button"
          accessibilityLabel="立即领券"
          testID={testID ? `${testID}-coupon` : undefined}>
          <Text style={styles.couponText}>立即领券</Text>
        </Pressable>
      </View>
      <View style={[styles.shelf, {height: isMD ? 126 : 114}]}>
        {shown.map((item, index) => (
          <View key={index} style={styles.welfareItem} testID={testID ? `${testID}-item-${index}` : undefined}>
            <Image source={item.image} style={{width: imageSize, height: imageSize}} resizeMode="contain" />
            <View style={styles.priceTag}>
              <Text style={styles.priceTagText}>用券价</Text>
            </View>
            <Text style={styles.price}>{item.price}</Text>
          </View>
        ))}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  block: {
    borderRadius: 12,
    overflow: 'hidden',
    paddingHorizontal: 12,
  },
  header: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
    color: palette.textPrimary,
  },
  coupon: {
    height: 28,
    paddingHorizontal: 12,
    borderRadius: 14,
    justifyContent: 'center',
    backgroundColor: palette.primary,
  },
  couponText: {
    fontSize: 12,
    color: palette.card,
  },
  shelf: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: palette.card,
  },
  welfareItem: {
    flex: 1,
    alignItems: 'center',
  },
  priceTag: {
    width: 40,
    height: 14,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.08)',
  },
  priceTagText: {
    fontSize: 9,
    lineHeight: 14,
    color: palette.textDefault,
  },
  price: {
    marginTop: 4,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
    color: palette.textDefault,
  },
});
