import React, {useEffect} from 'react';
import {BackHandler, Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {ACTIVITY_ORIGINAL_PRICE, ACTIVITY_PRICE, BANNERS} from '../data';
import {IMAGE_FILL, palette} from '../theme';

const dialogOverlay = require('../assets/gradients/dialog_overlay.png');

type ActivityDialogProps = {
  onClose: () => void;
  testID?: string;
};

export function ActivityDialog({onClose, testID}: ActivityDialogProps) {
  // 对应 ArkUI CustomDialog 的 autoCancel：按返回键也能关掉弹窗
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      onClose();
      return true;
    });
    return () => subscription.remove();
  }, [onClose]);

  const activity = BANNERS[0];

  return (
    <View style={styles.mask} testID={testID}>
      <Pressable
        style={StyleSheet.absoluteFill}
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel="关闭活动弹窗"
        testID="activity-dialog-mask"
      />
      <View style={styles.card}>
        <View style={styles.hero}>
          <Image source={activity.image} style={IMAGE_FILL} resizeMode="cover" />
          <Image source={dialogOverlay} style={IMAGE_FILL} resizeMode="stretch" />
          <View style={styles.heroRow}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>活动</Text>
            </View>
            <Text style={styles.heroTitle}>{activity.title}</Text>
          </View>
        </View>
        <View style={styles.body}>
          <Text style={styles.desc} numberOfLines={2}>
            {activity.desc}
          </Text>
          <View style={styles.priceRow}>
            <View style={styles.discount}>
              <Text style={styles.discountText}>限时立减</Text>
            </View>
            <Text style={styles.price}>{ACTIVITY_PRICE}</Text>
            <Text style={styles.originalPrice}>{ACTIVITY_ORIGINAL_PRICE}</Text>
          </View>
          <Pressable
            style={styles.buy}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="立即抢购"
            testID="activity-dialog-buy">
            <Text style={styles.buyText}>立即抢购</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mask: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    // 遮罩是 20% 的黑。ArkUI 里写作 # 加 33 开头的 8 位十六进制（透明度在前），
    // 但 RN 的 8 位十六进制是透明度在最后，照搬过来会变成全透明，所以这里写 rgba()
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  card: {
    width: '86%',
    maxHeight: '80%',
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: palette.card,
  },
  hero: {
    height: 120,
    justifyContent: 'flex-end',
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 8,
    paddingLeft: 16,
    paddingBottom: 14,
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
  heroTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: palette.card,
  },
  body: {
    padding: 16,
    rowGap: 10,
  },
  desc: {
    fontSize: 14,
    color: palette.textPrimary,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 8,
  },
  discount: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: palette.primary,
    borderRadius: 4,
  },
  discountText: {
    fontSize: 10,
    color: palette.primary,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: palette.price,
  },
  originalPrice: {
    fontSize: 11,
    color: palette.textQuaternary,
    textDecorationLine: 'line-through',
  },
  buy: {
    height: 44,
    marginTop: 6,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.primary,
  },
  buyText: {
    fontSize: 16,
    fontWeight: '500',
    color: palette.card,
  },
});
