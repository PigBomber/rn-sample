import React from 'react';
import type {StyleProp, ViewStyle} from 'react-native';
import {Pressable, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {HEADER_HEIGHT, palette} from '../theme';

type HeaderProps = {
  title: string;
  onBack?: () => void;
  rightLabel?: string;
  onRight?: () => void;
  // 只作用于标题栏内容，不影响顶部状态栏避让区域
  barStyle?: StyleProp<ViewStyle>;
  // 页面根已经是 SafeAreaView 时传 false：标题栏不再自己包避让容器
  insetOwner?: boolean;
  testID?: string;
};

export function Header({
  title,
  onBack,
  rightLabel,
  onRight,
  barStyle,
  insetOwner = true,
  testID,
}: HeaderProps) {
  const bar = (
    <View style={[styles.bar, barStyle]}>
      <View style={styles.side}>
        {onBack ? (
          <Pressable
            style={styles.action}
            hitSlop={8}
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="返回"
            testID={testID ? `${testID}-back` : undefined}>
            <View style={styles.backIcon} />
            <Text style={styles.actionText}>返回</Text>
          </Pressable>
        ) : null}
      </View>
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      <View style={styles.side}>
        {rightLabel ? (
          <Pressable
            style={styles.action}
            hitSlop={8}
            onPress={onRight}
            accessibilityRole="button"
            accessibilityLabel={rightLabel}
            testID={testID ? `${testID}-right` : undefined}>
            <Text style={styles.actionText}>{rightLabel}</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );

  if (!insetOwner) {
    return (
      <View style={styles.safe} testID={testID}>
        {bar}
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe} testID={testID}>
      {bar}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: palette.bar,
  },
  bar: {
    height: HEADER_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    overflow: 'hidden',
  },
  side: {
    width: 72,
    justifyContent: 'center',
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  backIcon: {
    width: 10,
    height: 10,
    marginRight: 4,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: palette.primary,
    transform: [{rotate: '45deg'}],
  },
  actionText: {
    fontSize: 15,
    color: palette.primary,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '600',
    color: palette.textPrimary,
  },
});
