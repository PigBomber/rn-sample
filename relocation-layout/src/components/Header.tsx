import React from 'react';
import {Pressable, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {HEADER_HEIGHT, palette} from '../theme';

type HeaderProps = {
  title: string;
  onBack?: () => void;
  rightLabel?: string;
  onRight?: () => void;
  // 默认由标题栏自己避让顶部状态栏；页面根已经是唯一 inset owner 时传 false，
  // 否则双 owner 会多出一段顶边距
  ownsTopInset?: boolean;
  testID?: string;
};

export function Header({
  title,
  onBack,
  rightLabel,
  onRight,
  ownsTopInset = true,
  testID,
}: HeaderProps) {
  const content = (
    <>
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
    </>
  );

  if (ownsTopInset) {
    return (
      <SafeAreaView style={styles.safe} testID={testID}>
        <View style={styles.bar}>{content}</View>
      </SafeAreaView>
    );
  }

  return (
    <View style={[styles.safe, styles.bar]} testID={testID}>
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
    // 只避让上下：横屏时 RNOH 的 SafeAreaView 会把摄像头孔的避让区当成整高的左右 inset，
    // 通到窗口左右边的内容要显式写 0
  safe: {
    backgroundColor: palette.bar,
    paddingLeft: 0,
    paddingRight: 0,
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
