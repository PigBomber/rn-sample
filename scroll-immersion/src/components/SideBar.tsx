import React from 'react';
import {Pressable, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {SIDEBAR_WIDTH, palette} from '../theme';
import {TabItem} from '../types';

type SideBarProps = {
  items: TabItem[];
  active: string;
  onChange: (key: string) => void;
};

export function SideBar({items, active, onChange}: SideBarProps) {
  return (
    <SafeAreaView style={styles.bar} accessibilityRole="tablist">
      {items.map(item => {
        const selected = item.key === active;
        return (
          <Pressable
            key={item.key}
            style={[styles.item, selected && styles.itemSelected]}
            onPress={() => onChange(item.key)}
            accessibilityRole="tab"
            accessibilityLabel={item.label}
            accessibilityState={{selected}}>
            <Text style={[styles.label, selected && styles.labelSelected]}>
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  bar: {
    width: SIDEBAR_WIDTH,
    paddingVertical: 16,
    backgroundColor: palette.bar,
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: palette.divider,
  },
  item: {
    minHeight: 48,
    marginHorizontal: 8,
    marginVertical: 4,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemSelected: {
    backgroundColor: palette.tint,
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
