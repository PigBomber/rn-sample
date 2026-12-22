import React from 'react';
import type {StyleProp, ViewStyle} from 'react-native';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {FLOAT_CAPSULE_HEIGHT, FLOAT_CAPSULE_WIDTH, palette} from '../theme';
import {TabItem} from '../types';

type FloatTabBarProps = {
  items: TabItem[];
  active: string;
  onChange: (key: string) => void;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

export function FloatTabBar({items, active, onChange, style, testID}: FloatTabBarProps) {
  return (
    <View style={[styles.capsule, style]} testID={testID} accessibilityRole="tablist">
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
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  capsule: {
    width: FLOAT_CAPSULE_WIDTH,
    height: FLOAT_CAPSULE_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    borderRadius: FLOAT_CAPSULE_HEIGHT / 2,
    backgroundColor: palette.bar,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: palette.divider,
    elevation: 6,
    shadowColor: '#000000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: {width: 0, height: 2},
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
