import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {palette, TAB_BAR_HEIGHT} from '../theme';
import {TabItem, TabKey} from '../types';

type FloatingTabBarProps = {
  tabs: TabItem[];
  current: TabKey;
  onChange: (key: TabKey) => void;
  testID?: string;
};

export function FloatingTabBar({tabs, current, onChange, testID}: FloatingTabBarProps) {
  return (
    <View style={styles.wrap} testID={testID}>
      <View style={styles.bar}>
        {tabs.map((tab, index) => {
          const selected = tab.key === current;
          return (
            <Pressable
              key={tab.key}
              style={styles.item}
              onPress={() => onChange(tab.key)}
              accessibilityRole="tab"
              accessibilityLabel={tab.title}
              accessibilityState={{selected}}
              testID={testID ? `${testID}-${index}` : undefined}>
              <Image source={selected ? tab.activeIcon : tab.icon} style={styles.icon} />
              <Text style={[styles.label, selected && styles.labelSelected]}>{tab.title}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 8,
    paddingHorizontal: 24,
  },
  bar: {
    height: TAB_BAR_HEIGHT,
    flexDirection: 'row',
    borderRadius: TAB_BAR_HEIGHT / 2,
    // ArkUI 版这里是毛玻璃（backgroundBlurStyle）；RNOH 0.82.36 没有背景模糊，只保留半透明底和阴影
    backgroundColor: 'rgba(255, 255, 255, 0.91)',
    elevation: 6,
    shadowColor: '#000000',
    shadowOpacity: 0.19,
    shadowRadius: 20,
    shadowOffset: {width: 0, height: 6},
  },
  item: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    rowGap: 2,
  },
  icon: {
    width: 24,
    height: 24,
  },
  label: {
    fontSize: 10,
    color: palette.tabInactive,
  },
  labelSelected: {
    color: palette.accent,
    fontWeight: '500',
  },
});
