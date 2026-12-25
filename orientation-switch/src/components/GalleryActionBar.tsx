import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {palette} from '../theme';

type GalleryActionBarProps = {
  count: number;
  // “复制”之后的提示，两秒后消失
  notice: string | null;
  onCopy: () => void;
  onDelete: () => void;
};

// 多选模式下贴在页面底部的操作栏
export function GalleryActionBar({count, notice, onCopy, onDelete}: GalleryActionBarProps) {
  return (
    <View style={styles.bar} testID="gallery-bar">
      <Text style={styles.count} testID="gallery-bar-count">
        已选 {count} 项
      </Text>
      {notice ? (
        <Text style={styles.notice} testID="gallery-notice" numberOfLines={1}>
          {notice}
        </Text>
      ) : (
        <View style={styles.notice} />
      )}
      <View style={styles.actions}>
        <Pressable
          style={styles.button}
          onPress={onCopy}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel="复制"
          testID="gallery-bar-copy">
          <Text style={styles.buttonText}>复制</Text>
        </Pressable>
        <Pressable
          style={[styles.button, styles.buttonLast]}
          onPress={onDelete}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel="删除"
          testID="gallery-bar-delete">
          <Text style={styles.dangerText}>删除</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.divider,
    backgroundColor: palette.bar,
  },
  count: {
    fontSize: 15,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  notice: {
    flex: 1,
    marginLeft: 12,
    fontSize: 13,
    color: palette.textSecondary,
  },
  actions: {
    flexDirection: 'row',
  },
  button: {
    height: 36,
    paddingHorizontal: 14,
    marginRight: 4,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonLast: {
    marginRight: 0,
  },
  buttonText: {
    fontSize: 15,
    color: palette.primary,
  },
  dangerText: {
    fontSize: 15,
    color: palette.danger,
  },
});
