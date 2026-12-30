import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {TAB_BAR_HEIGHT, TAB_ICON_HIT, palette} from '../theme';
import {TabKey} from '../types';
import {TABS} from '../tabs';

export function TabBar({
  active,
  onSelect,
}: {
  active: TabKey;
  onSelect: (key: TabKey) => void;
}) {
  return (
    <View style={styles.bar} testID="tab-bar">
      {TABS.map(tab => {
        const selected = tab.key === active;
        return (
          <View key={tab.key} style={styles.item} testID={`tab-item-${tab.key}`}>
            <Pressable
              testID={`tab-icon-${tab.key}`}
              style={styles.iconHit}
              onPress={() => onSelect(tab.key)}
              accessibilityRole="button"
              accessibilityLabel={tab.label}
              accessibilityState={{selected}}>
              <Text
                style={[styles.icon, selected && styles.iconSelected]}
                allowFontScaling={false}>
                {tab.icon}
              </Text>
            </Pressable>
            <Text style={[styles.label, selected && styles.labelSelected]}>
              {tab.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: TAB_BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.bar,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.divider,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconHit: {
    width: TAB_ICON_HIT,
    height: TAB_ICON_HIT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 20,
    lineHeight: 24,
    color: palette.textSecondary,
  },
  iconSelected: {
    color: palette.primary,
  },
  label: {
    marginTop: 2,
    fontSize: 10,
    lineHeight: 12,
    color: palette.textSecondary,
  },
  labelSelected: {
    color: palette.primary,
    fontWeight: '600',
  },
});
