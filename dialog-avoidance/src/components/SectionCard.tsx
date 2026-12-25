import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {IMAGE_FILL, palette} from '../theme';
import {SectionItem} from '../types';

type SectionCardProps = {
  item: SectionItem;
  onPress: () => void;
  testID?: string;
};

export function SectionCard({item, onPress, testID}: SectionCardProps) {
  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={item.name}
      testID={testID}>
      {/* 比例放在父 View 上：静态资源自带的宽高会压过 Image 自己的 aspectRatio（见 theme 的 IMAGE_FILL） */}
      <View style={styles.cover}>
        <Image source={item.image} style={IMAGE_FILL} resizeMode="contain" />
      </View>
      <Text style={styles.name} numberOfLines={1}>
        {item.name}
      </Text>
      <Text style={[styles.info, item.info === '' && styles.infoEmpty]} numberOfLines={1}>
        {item.info}
      </Text>
      {item.feature !== '' ? (
        <Text style={styles.feature} numberOfLines={1}>
          {item.feature}
        </Text>
      ) : (
        <View style={styles.featurePlaceholder} />
      )}
      <View style={styles.priceRow}>
        <Text style={styles.price}>{item.price}</Text>
        <Text style={styles.comments} numberOfLines={1}>
          {item.comments}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    gap: 6,
    padding: 10,
    borderRadius: 14,
    backgroundColor: palette.card,
  },
  cover: {
    width: '100%',
    aspectRatio: 1.29,
    borderRadius: 12,
    backgroundColor: palette.imageBackground,
  },
  name: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: palette.textPrimary,
  },
  info: {
    fontSize: 11,
    lineHeight: 16,
    color: palette.textSecondary,
  },
  infoEmpty: {
    color: 'transparent',
  },
  feature: {
    alignSelf: 'flex-start',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: 'rgba(208, 9, 45, 0.4)',
    borderRadius: 4,
    fontSize: 9,
    color: '#D0092D',
  },
  // 没有标签时占同样一行的高度，和 ArkUI 版一致
  featurePlaceholder: {
    height: 19,
  },
  priceRow: {
    height: 22,
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: palette.price,
  },
  comments: {
    flex: 1,
    textAlign: 'right',
    fontSize: 9,
    color: palette.textQuaternary,
  },
});
