import React, {PropsWithChildren} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {KEYBOARD_HEIGHT, palette} from '../theme';

type KeyboardShellProps = PropsWithChildren<{
  title: string;
  onDone?: () => void;
  testID?: string;
}>;

// 问题态：面板以绝对定位盖在页面底部，高度写死成手机竖屏的 KEYBOARD_HEIGHT，
// 不读取窗口尺寸、不随转屏或折展变化，也不通知页面给自己让位。
export function KeyboardShell({
  title,
  onDone,
  testID,
  children,
}: KeyboardShellProps) {
  return (
    <View style={styles.panel} testID={testID}>
      <View style={styles.toolbar}>
        <Text style={styles.title}>{title}</Text>
        {onDone ? (
          <Pressable
            onPress={onDone}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="完成"
            testID={testID ? `${testID}-done` : undefined}>
            <Text style={styles.done}>完成</Text>
          </Pressable>
        ) : null}
      </View>
      <View style={styles.keys}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: KEYBOARD_HEIGHT,
    paddingTop: 4,
    backgroundColor: palette.keyboardBg,
  },
  toolbar: {
    height: 34,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 14,
    color: palette.textSecondary,
  },
  done: {
    fontSize: 15,
    fontWeight: '600',
    color: palette.primary,
  },
  keys: {
    flex: 1,
    paddingLeft: 4,
    paddingRight: 4,
    paddingBottom: 24,
  },
});
