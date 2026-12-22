import React from 'react';
import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {Header} from '../components/Header';
import {STOCKS, StockItem} from '../data';
import {palette} from '../theme';
import {ScreenProps} from '../types';

const formatPrice = (value: number) => value.toFixed(2);

const formatChange = (value: number) => `${value >= 0 ? '+' : ''}${value.toFixed(2)}`;

function StockRow({item}: {item: StockItem}) {
  const color = item.change >= 0 ? palette.rise : palette.fall;
  return (
    <View style={styles.row} testID={`stock-row-${item.id}`}>
      <View style={styles.nameCell}>
        <Text style={styles.name} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.code} numberOfLines={1}>
          {item.code}
        </Text>
      </View>
      <Text style={[styles.cell, styles.number, {color}]} testID={`stock-price-${item.id}`}>
        {formatPrice(item.price)}
      </Text>
      <Text style={[styles.cell, styles.number, {color}]}>
        {formatChange(item.change)}
      </Text>
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

export function StockScreen({onBack}: ScreenProps) {
  return (
    <SafeAreaView style={styles.root} testID="stocks">
      <Header title="自选股" onBack={onBack} ownsTopInset={false} testID="stocks-header" />
      <View style={styles.head} testID="stocks-thead">
        <Text style={[styles.headText, styles.nameCell]}>名称</Text>
        <Text style={[styles.headText, styles.cell]}>最新价</Text>
        <Text style={[styles.headText, styles.cell]}>涨跌额</Text>
      </View>
      <FlatList
        testID="stocks-list"
        data={STOCKS}
        keyExtractor={item => item.id}
        renderItem={({item}) => <StockRow item={item} />}
        ItemSeparatorComponent={Separator}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.card,
    // 横屏时 core SafeAreaView 把摄像头孔的避让区当成整高的左右 inset，标题栏和列表会窄一截；显式写 0 让页面通栏
    paddingLeft: 0,
    paddingRight: 0,
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 36,
    paddingLeft: 16,
    paddingRight: 8,
    backgroundColor: palette.page,
  },
  headText: {
    fontSize: 13,
    color: palette.textSecondary,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 8,
    height: 60,
  },
  nameCell: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    lineHeight: 21,
    color: palette.textPrimary,
  },
  code: {
    marginTop: 2,
    fontSize: 12,
    lineHeight: 15,
    color: palette.textSecondary,
  },
  cell: {
    width: 104,
    textAlign: 'right',
  },
  number: {
    fontSize: 16,
    fontVariant: ['tabular-nums'],
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 16,
    backgroundColor: palette.divider,
  },
});
