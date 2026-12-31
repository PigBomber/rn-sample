import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {findProduct} from './data';
import {MallHomeScreen} from './screens/MallHomeScreen';
import {ProductDetailScreen} from './screens/ProductDetailScreen';
import {palette} from './theme';
import type {ShopRoute} from './types';

const TAB_TOASTS: Record<string, string> = {
  home: '已经在首页啦',
  category: '分类页敬请期待',
  cart: '购物车共 {count} 件商品',
  mine: '个人中心敬请期待',
};

export function Shop() {
  const [booting, setBooting] = useState(true);
  const [route, setRoute] = useState<ShopRoute>({name: 'home'});
  const [cartCount, setCartCount] = useState(0);
  const [skuByProduct, setSkuByProduct] = useState<Record<string, string>>({});
  const [toast, setToast] = useState('');
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) {
        clearTimeout(toastTimer.current);
      }
    };
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
    }
    toastTimer.current = setTimeout(() => setToast(''), 1600);
  };

  if (booting) {
    return (
      <View style={styles.splash} testID="shop-splash">
        <Text style={styles.splashLogo}>优选商城</Text>
        <Text style={styles.splashSlogan}>品质好物 · 极速送达</Text>
      </View>
    );
  }

  const product = route.name === 'detail' ? findProduct(route.productId) : undefined;
  const selectedSku = product ? skuByProduct[product.id] ?? '' : '';

  return (
    <View style={styles.root} testID="shop-root">
      {product ? (
        <ProductDetailScreen
          product={product}
          cartCount={cartCount}
          selectedSku={selectedSku}
          onBack={() => setRoute({name: 'home'})}
          onSelectSku={sku => setSkuByProduct(prev => ({...prev, [product.id]: sku}))}
          onAddToCart={quantity => {
            setCartCount(count => count + quantity);
            showToast(`已加入购物车 ${quantity} 件`);
          }}
          onBuyNow={quantity => showToast(`已提交订单 ${quantity} 件`)}
          onShop={() => showToast('店铺主页敬请期待')}
          onService={() => showToast('客服小优在线')}
          onCart={() => showToast(`购物车共 ${cartCount} 件商品`)}
        />
      ) : (
        <MallHomeScreen
          cartCount={cartCount}
          onOpenProduct={id => setRoute({name: 'detail', productId: id})}
          onTabSelect={tab => showToast((TAB_TOASTS[tab] ?? '敬请期待').replace('{count}', String(cartCount)))}
        />
      )}
      {toast ? (
        <View style={styles.toast} testID="toast">
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
  },
  splash: {
    flex: 1,
    backgroundColor: palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  splashLogo: {
    fontSize: 34,
    fontWeight: '800',
    color: palette.onPrimary,
    letterSpacing: 4,
  },
  splashSlogan: {
    fontSize: 14,
    color: palette.onPrimary,
    opacity: 0.85,
    marginTop: 12,
    letterSpacing: 1,
  },
  toast: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 96,
    alignItems: 'center',
  },
  toastText: {
    fontSize: 13,
    color: palette.onPrimary,
    backgroundColor: 'rgba(24, 36, 49, 0.86)',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
});
