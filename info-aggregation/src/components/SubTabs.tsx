import React from 'react';
import type {StyleProp, ViewStyle} from 'react-native';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {SUB_TAB_HEIGHT, palette} from '../theme';
import {TabItem} from '../types';

type SubTabsProps = {
  items: TabItem[];
  active: string;
  onChange: (key: string) => void;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

export function SubTabs({items, active, onChange, style, testID}: SubTabsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={[styles.scroll, style]}
      contentContainerStyle={styles.row}
      testID={testID}
      accessibilityRole="tablist">
      {items.map(item => {
        const selected = item.key === active;
        return (
          <Pressable
            key={item.key}
            style={styles.item}
            onPress={() => onChange(item.key)}
            accessibilityRole="tab"
            accessibilityLabel={item.label}
            accessibilityState={{selected}}
            testID={testID ? `${testID}-${item.key}` : undefined}>
            <Text style={[styles.label, selected && styles.labelSelected]}>{item.label}</Text>
            <View style={[styles.indicator, selected && styles.indicatorSelected]} />
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
    backgroundColor: palette.bar,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: SUB_TAB_HEIGHT,
    paddingHorizontal: 8,
  },
  item: {
    height: SUB_TAB_HEIGHT,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  label: {
    fontSize: 15,
    color: palette.textSecondary,
  },
  labelSelected: {
    color: palette.primary,
    fontWeight: '600',
  },
  indicator: {
    alignSelf: 'center',
    width: 0,
    height: 2,
    marginTop: 4,
    borderRadius: 1,
    backgroundColor: palette.primary,
  },
  indicatorSelected: {
    width: 20,
  },
});
