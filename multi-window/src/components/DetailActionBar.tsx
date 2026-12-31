import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {ACTION_BAR_HEIGHT, NAV_BAR_HEIGHT, palette} from '../theme';

type Props = {
  cartCount: number;
  onShop: () => void;
  onService: () => void;
  onCart: () => void;
  onAddToCart: () => void;
  onBuyNow: () => void;
};

const ICON_ACTIONS = [
  {id: 'shop', icon: '🏪', label: '店铺'},
  {id: 'service', icon: '💬', label: '客服'},
  {id: 'cart', icon: '🛒', label: '购物车'},
];

export function DetailActionBar({cartCount, onShop, onService, onCart, onAddToCart, onBuyNow}: Props) {
  const handlers = [onShop, onService, onCart];

  return (
    <View style={styles.bar} testID="detail-action-bar">
      {ICON_ACTIONS.map((action, index) => (
        <Pressable key={action.id} style={styles.iconButton} onPress={handlers[index]} testID={`action-${action.id}`}>
          <Text style={styles.icon}>{action.icon}</Text>
          <Text style={styles.iconLabel}>{action.label}</Text>
          {action.id === 'cart' && cartCount > 0 ? (
            <View style={styles.badge} testID="action-cart-badge">
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          ) : null}
        </Pressable>
      ))}
      <Pressable style={styles.cartButton} onPress={onAddToCart} testID="action-add-cart">
        <Text style={styles.cartButtonText}>加入购物车</Text>
      </Pressable>
      <Pressable style={styles.buyButton} onPress={onBuyNow} testID="action-buy-now">
        <Text style={styles.buyButtonText}>立即购买</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: ACTION_BAR_HEIGHT + NAV_BAR_HEIGHT,
    paddingBottom: NAV_BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.bar,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.divider,
    paddingLeft: 8,
    paddingRight: 8,
  },
  iconButton: {
    width: 56,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 20,
  },
  iconLabel: {
    fontSize: 10,
    color: palette.textSecondary,
    marginTop: 1,
  },
  badge: {
    position: 'absolute',
    top: 6,
    right: 8,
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
  cartButton: {
    width: 120,
    height: 40,
    borderRadius: 20,
    backgroundColor: palette.tint,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
  cartButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: palette.primary,
  },
  buyButton: {
    width: 120,
    height: 40,
    borderRadius: 20,
    backgroundColor: palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
  buyButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: palette.onPrimary,
  },
});
