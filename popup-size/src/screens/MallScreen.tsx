import React, {useState} from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import {CouponDialog} from '../components/CouponDialog';
import {Header} from '../components/Header';
import {PromoDialog} from '../components/PromoDialog';
import {COUPONS, Coupon, PRODUCTS, PROMO} from '../data';
import {palette} from '../theme';
import {ScreenProps} from '../types';

type OpenDialog = {kind: 'promo'} | {kind: 'coupon'; coupon: Coupon} | null;

const PAGE_PADDING = 12;
const CELL_PADDING = 6;

export function MallScreen({onBack}: ScreenProps) {
  const {width: windowWidth} = useWindowDimensions();
  const columns = windowWidth < 600 ? 2 : windowWidth < 840 ? 3 : 4;

  const [dialog, setDialog] = useState<OpenDialog>(null);
  const [usedCoupons, setUsedCoupons] = useState<string[]>([]);
  const closeDialog = () => setDialog(null);

  return (
    <SafeAreaView style={styles.root} testID="mall-screen">
      <Header title="商城" onBack={onBack} ownsTopInset={false} testID="mall-header" />
      <ScrollView testID="mall-list" contentContainerStyle={styles.content}>
        <View style={styles.search}>
          <Text style={styles.searchText}>搜索商品</Text>
        </View>
        <Pressable
          style={styles.promo}
          onPress={() => setDialog({kind: 'promo'})}
          accessibilityRole="button"
          testID="mall-promo">
          <View style={styles.promoBadge}>
            <Text style={styles.promoBadgeText}>{PROMO.badge}</Text>
          </View>
          <Text style={styles.promoTitle}>{PROMO.title}</Text>
          <Text style={styles.promoPeriod}>{PROMO.period}</Text>
        </Pressable>
        <Text style={styles.sectionTitle}>我的优惠券</Text>
        {COUPONS.map(coupon => {
          const used = usedCoupons.includes(coupon.id);
          return (
            <Pressable
              key={coupon.id}
              style={styles.coupon}
              onPress={() => setDialog({kind: 'coupon', coupon})}
              accessibilityRole="button"
              accessibilityLabel={`${coupon.scope}${coupon.amount}元优惠券`}
              testID={`mall-coupon-${coupon.id}`}>
              <View style={styles.couponLeft}>
                <Text style={styles.couponAmount}>¥{coupon.amount}</Text>
                <Text style={styles.couponThreshold}>{coupon.threshold}</Text>
              </View>
              <View style={styles.couponRight}>
                <Text style={styles.couponScope}>{coupon.scope}</Text>
                <Text style={styles.couponValidity}>{coupon.validity}</Text>
              </View>
              <Text style={used ? styles.couponUsed : styles.couponLink}>
                {used ? '已使用' : '查看详情'}
              </Text>
            </Pressable>
          );
        })}
        <Text style={styles.sectionTitle}>猜你喜欢</Text>
        <View style={styles.grid}>
          {PRODUCTS.map(product => (
            <View
              key={product.id}
              style={[styles.cell, {width: `${100 / columns}%`}]}>
              <View style={styles.product}>
                <View style={[styles.productFigure, {backgroundColor: product.tint}]} />
                <Text style={styles.productName} numberOfLines={1}>
                  {product.name}
                </Text>
                <Text style={styles.productPrice}>¥{product.price}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
      {dialog?.kind === 'promo' ? (
        <PromoDialog promo={PROMO} onClose={closeDialog} onBuy={closeDialog} />
      ) : null}
      {dialog?.kind === 'coupon' ? (
        <CouponDialog
          coupon={dialog.coupon}
          onClose={closeDialog}
          onUse={() => {
            setUsedCoupons(prev => [...prev, dialog.coupon.id]);
            closeDialog();
          }}
        />
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
    // 横屏时 core SafeAreaView 把摄像头孔的避让区当成整高的左右 inset，页面会窄一截；显式写 0 让它通栏
    paddingLeft: 0,
    paddingRight: 0,
  },
  content: {
    padding: PAGE_PADDING - CELL_PADDING,
  },
  search: {
    margin: CELL_PADDING,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.card,
  },
  searchText: {
    fontSize: 14,
    color: palette.textSecondary,
  },
  promo: {
    margin: CELL_PADDING,
    padding: 16,
    borderRadius: 12,
    backgroundColor: palette.card,
  },
  promoBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: palette.couponTint,
  },
  promoBadgeText: {
    fontSize: 11,
    color: palette.coupon,
  },
  promoTitle: {
    marginTop: 8,
    fontSize: 17,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  promoPeriod: {
    marginTop: 4,
    fontSize: 12,
    color: palette.textSecondary,
  },
  sectionTitle: {
    marginTop: 8,
    marginHorizontal: CELL_PADDING,
    marginBottom: 8,
    fontSize: 15,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  coupon: {
    margin: CELL_PADDING,
    height: 84,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: palette.card,
  },
  couponLeft: {
    width: 96,
    alignItems: 'center',
    borderRightWidth: StyleSheet.hairlineWidth,
    borderColor: palette.divider,
  },
  couponAmount: {
    fontSize: 22,
    fontWeight: '700',
    color: palette.coupon,
  },
  couponThreshold: {
    marginTop: 2,
    fontSize: 11,
    color: palette.textSecondary,
  },
  couponRight: {
    flex: 1,
    paddingHorizontal: 12,
  },
  couponScope: {
    fontSize: 15,
    fontWeight: '500',
    color: palette.textPrimary,
  },
  couponValidity: {
    marginTop: 6,
    fontSize: 12,
    color: palette.textSecondary,
  },
  couponLink: {
    paddingRight: 12,
    fontSize: 13,
    color: palette.primary,
  },
  couponUsed: {
    paddingRight: 12,
    fontSize: 13,
    color: palette.textSecondary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    padding: CELL_PADDING,
  },
  product: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: palette.card,
  },
  productFigure: {
    height: 110,
    borderRadius: 8,
  },
  productName: {
    marginTop: 8,
    fontSize: 14,
    color: palette.textPrimary,
  },
  productPrice: {
    marginTop: 4,
    fontSize: 15,
    fontWeight: '600',
    color: palette.coupon,
  },
});
