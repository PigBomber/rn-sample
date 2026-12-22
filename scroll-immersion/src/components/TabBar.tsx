import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {TAB_BAR_HEIGHT, palette} from '../theme';
import {TabItem} from '../types';

type TabBarProps = {
  items: TabItem[];
  active: string;
  onChange: (key: string) => void;
  testID?: string;
};

export function TabBar({items, active, onChange, testID}: TabBarProps) {
  return (
    <View style={styles.bar} testID={testID} accessibilityRole="tablist">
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
            <Text style={[styles.label, selected && styles.labelSelected]}>
              {item.label}
            </Text>
          </Pressable>
        );
      })}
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
  label: {
    fontSize: 14,
    color: palette.textSecondary,
  },
  labelSelected: {
    color: palette.primary,
    fontWeight: '600',
  },
});
