import React from 'react';
import {Modal, Pressable, StyleSheet, Text, View} from 'react-native';
import {palette} from '../theme';

export type ContextMenuItem = {
  key: string;
  label: string;
  danger?: boolean;
  onSelect: () => void;
};

type ContextMenuProps = {
  visible: boolean;
  items: ContextMenuItem[];
  onClose: () => void;
  testID: string;
};

// 屏幕正中的菜单
export function ContextMenu({visible, items, onClose, testID}: ContextMenuProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <Pressable
        style={styles.layer}
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel="关闭"
        testID={`${testID}-mask`}>
        <Pressable style={styles.menu} testID={testID}>
          {items.map((item, index) => (
            <React.Fragment key={item.key}>
              {index > 0 ? <View style={styles.separator} /> : null}
              <Pressable
                style={styles.item}
                onPress={item.onSelect}
                accessibilityRole="button"
                accessibilityLabel={item.label}
                testID={`${testID}-item-${item.key}`}>
                <Text
                  style={[styles.itemText, item.danger ? styles.itemTextDanger : null]}>
                  {item.label}
                </Text>
              </Pressable>
            </React.Fragment>
          ))}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  layer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  menu: {
    width: 200,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: palette.card,
  },
  item: {
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: palette.divider,
  },
  itemText: {
    fontSize: 16,
    color: palette.textPrimary,
  },
  itemTextDanger: {
    color: palette.rise,
  },
});
