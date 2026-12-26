import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {FEED_TABS} from '../data';
import {FLOATING_EDGE, palette, TAB_BAR_HEIGHT} from '../theme';
import type {FeedTabKey} from '../types';

type FloatingTabBarProps = {
  tab: FeedTabKey;
  onChange: (tab: FeedTabKey) => void;
};

// 底部悬浮页签：固定停靠在右下角
export function FloatingTabBar({tab, onChange}: FloatingTabBarProps) {
  return (
    <View style={styles.bar} testID="feed-tabs">
      {FEED_TABS.map(item => {
        const selected = item.key === tab;
        return (
          <Pressable
            key={item.key}
            style={[styles.item, selected ? styles.itemSelected : null]}
            onPress={() => onChange(item.key)}
            accessibilityRole="tab"
            accessibilityState={{selected}}
            accessibilityLabel={item.label}
            testID={`feed-tab-${item.key}`}>
            <Text style={styles.icon} allowFontScaling={false}>
              {item.icon}
            </Text>
            <Text
              style={[styles.label, selected ? styles.labelSelected : null]}
              allowFontScaling={false}>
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
    position: 'absolute',
    right: FLOATING_EDGE,
    bottom: 12,
    height: TAB_BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    borderRadius: TAB_BAR_HEIGHT / 2,
    backgroundColor: palette.bar,
    shadowColor: '#000000',
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: {width: 0, height: 4},
  },
  item: {
    width: 72,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemSelected: {
    backgroundColor: palette.tint,
  },
  icon: {
    fontSize: 20,
    lineHeight: 24,
  },
  label: {
    marginTop: 2,
    fontSize: 12,
    lineHeight: 16,
    color: palette.textSecondary,
  },
  labelSelected: {
    color: palette.primary,
    fontWeight: '600',
  },
});
