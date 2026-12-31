import React from 'react';
import {Image, Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {FLASH_SALE} from '../data';
import {palette} from '../theme';

type Props = {
  onPress: () => void;
};

export function FlashSaleStrip({onPress}: Props) {
  return (
    <View style={styles.wrap} testID="flash-sale">
      <View style={styles.head}>
        <Text style={styles.title}>限时秒杀</Text>
        <Text style={styles.clock}>10:00 场</Text>
        <View style={styles.spacer} />
        <Pressable onPress={onPress} testID="flash-sale-more">
          <Text style={styles.more}>更多 ›</Text>
        </Pressable>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.rail}>
        {FLASH_SALE.map(product => (
          <Pressable key={product.id} style={styles.item} onPress={onPress} testID={`flash-item-${product.id}`}>
            <Image source={product.cover} style={styles.cover} />
            <Text style={styles.price}>¥{product.price}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: palette.card,
    borderRadius: 8,
    paddingVertical: 8,
    marginBottom: 12,
  },
  head: {
    height: 28,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: palette.primary,
  },
  clock: {
    fontSize: 11,
    color: palette.textSecondary,
    marginLeft: 8,
  },
  spacer: {
    flex: 1,
  },
  more: {
    fontSize: 11,
    color: palette.textSecondary,
  },
  rail: {
    paddingHorizontal: 10,
  },
  item: {
    width: 88,
    marginRight: 8,
    alignItems: 'center',
  },
  cover: {
    width: 88,
    height: 60,
    borderRadius: 6,
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: palette.primary,
    marginTop: 4,
  },
});
