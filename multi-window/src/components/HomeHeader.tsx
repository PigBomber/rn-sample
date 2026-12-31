import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {palette, HEADER_HEIGHT} from '../theme';

export function HomeHeader() {
  return (
    <View style={styles.bar} testID="home-header">
      <Pressable style={styles.search} testID="home-search">
        <Text style={styles.searchIcon}>🔍</Text>
        <Text style={styles.searchPlaceholder}>搜索商品</Text>
      </Pressable>
      <Pressable style={styles.category} testID="home-category">
        <Text style={styles.categoryIcon}>🗂</Text>
        <Text style={styles.categoryLabel}>分类</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: HEADER_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.bar,
    paddingLeft: 12,
    paddingRight: 8,
  },
  search: {
    flex: 1,
    height: 36,
    borderRadius: 18,
    backgroundColor: palette.page,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 12,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  searchPlaceholder: {
    fontSize: 14,
    color: palette.textTertiary,
  },
  category: {
    width: 56,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryIcon: {
    fontSize: 20,
  },
  categoryLabel: {
    fontSize: 10,
    color: palette.textSecondary,
    marginTop: 1,
  },
});
