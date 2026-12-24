import React from 'react';
import {Pressable, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {palette} from '../theme';

export type ActionSheetItem = {
  key: string;
  label: string;
  selected?: boolean;
  danger?: boolean;
  onSelect: () => void;
};

type ActionSheetProps = {
  title?: string;
  items: ActionSheetItem[];
  onCancel: () => void;
  testID: string;
};

// 贴在窗口底部的操作面板，作为页面内的浮层挂在页面根节点下
export function ActionSheet({
  title,
  items,
  onCancel,
  testID,
}: ActionSheetProps) {
  return (
    <View style={styles.layer} testID={testID}>
      <Pressable
        style={styles.mask}
        onPress={onCancel}
        accessibilityRole="button"
        accessibilityLabel="关闭"
        testID={`${testID}-mask`}
      />
      <SafeAreaView style={styles.safe} pointerEvents="box-none">
        <View style={styles.panel}>
          {title ? (
            <View style={styles.titleWrap}>
              <Text style={styles.title} numberOfLines={1}>
                {title}
              </Text>
            </View>
          ) : null}
          {items.map((item, index) => (
            <Pressable
              key={item.key}
              style={[styles.item, index > 0 || title ? styles.itemLine : null]}
              onPress={item.onSelect}
              accessibilityRole="button"
              accessibilityLabel={item.label}
              testID={`${testID}-item-${item.key}`}>
              <Text
                style={[
                  styles.itemText,
                  item.danger ? styles.itemTextDanger : null,
                ]}>
                {item.label}
              </Text>
              {item.selected ? <Text style={styles.check}>✓</Text> : null}
            </Pressable>
          ))}
          <View style={styles.gap} />
          <Pressable
            style={styles.item}
            onPress={onCancel}
            accessibilityRole="button"
            accessibilityLabel="取消"
            testID={`${testID}-cancel`}>
            <Text style={styles.itemText}>取消</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  layer: {
    ...StyleSheet.absoluteFill,
  },
  mask: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  // 浮层自己避让状态栏和导航条；左右显式写 0，横屏时不被摄像头孔的避让区挤窄
  safe: {
    ...StyleSheet.absoluteFillObject,
    paddingLeft: 0,
    paddingRight: 0,
    justifyContent: 'flex-end',
  },
  panel: {
    marginHorizontal: 8,
    marginBottom: 8,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: palette.card,
  },
  titleWrap: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 13,
    color: palette.textSecondary,
  },
  item: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemLine: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: palette.divider,
  },
  itemText: {
    fontSize: 16,
    color: palette.textPrimary,
  },
  itemTextDanger: {
    color: palette.rise,
  },
  check: {
    marginLeft: 6,
    fontSize: 15,
    fontWeight: '700',
    color: palette.primary,
  },
  gap: {
    height: 8,
  },
});
