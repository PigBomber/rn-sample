import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {palette, TAB_BAR_HEIGHT} from '../theme';

const TABS = [
  {id: 'home', icon: '🏠', label: '首页'},
  {id: 'category', icon: '🗂', label: '分类'},
  {id: 'cart', icon: '🛒', label: '购物车'},
  {id: 'mine', icon: '👤', label: '我的'},
];

type Props = {
  cartCount: number;
  onSelect: (tab: string) => void;
};

export function TabBar({cartCount, onSelect}: Props) {
  return (
    <View style={styles.bar} testID="tab-bar">
      {TABS.map(tab => (
        <Pressable key={tab.id} style={styles.item} onPress={() => onSelect(tab.id)} testID={`tab-${tab.id}`}>
          <Text style={styles.icon}>{tab.icon}</Text>
          <Text style={[styles.label, tab.id === 'home' && styles.labelActive]}>{tab.label}</Text>
          {tab.id === 'cart' && cartCount > 0 ? (
            <View style={styles.badge} testID="tab-cart-badge">
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          ) : null}
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: TAB_BAR_HEIGHT,
    flexDirection: 'row',
    backgroundColor: palette.bar,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.divider,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 22,
  },
  label: {
    fontSize: 10,
    color: palette.textSecondary,
    marginTop: 2,
  },
  labelActive: {
    color: palette.primary,
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: '22%',
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: palette.primary,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 10,
    color: palette.onPrimary,
    fontWeight: '700',
  },
});
