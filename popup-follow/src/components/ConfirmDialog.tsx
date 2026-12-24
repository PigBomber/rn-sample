import React from 'react';
import {Modal, Pressable, StyleSheet, Text, View} from 'react-native';
import {palette} from '../theme';

type ConfirmDialogProps = {
  visible: boolean;
  title: string;
  message?: string;
  confirmLabel?: string;
  onCancel: () => void;
  onConfirm: () => void;
  testID: string;
};

// 屏幕正中的确认弹窗
export function ConfirmDialog({
  visible,
  title,
  message,
  confirmLabel = '删除',
  onCancel,
  onConfirm,
  testID,
}: ConfirmDialogProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}>
      <Pressable
        style={styles.layer}
        onPress={onCancel}
        accessibilityRole="button"
        accessibilityLabel="关闭"
        testID={`${testID}-mask`}>
        <Pressable style={styles.card} testID={testID}>
          <Text style={styles.title}>{title}</Text>
          {message ? <Text style={styles.message}>{message}</Text> : null}
          <View style={styles.buttons}>
            <Pressable
              style={styles.button}
              onPress={onCancel}
              accessibilityRole="button"
              testID={`${testID}-cancel`}>
              <Text style={styles.buttonText}>取消</Text>
            </Pressable>
            <View style={styles.buttonDivider} />
            <Pressable
              style={styles.button}
              onPress={onConfirm}
              accessibilityRole="button"
              testID={`${testID}-confirm`}>
              <Text style={[styles.buttonText, styles.buttonTextDanger]}>
                {confirmLabel}
              </Text>
            </Pressable>
          </View>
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
  card: {
    width: 280,
    paddingTop: 22,
    paddingHorizontal: 22,
    paddingBottom: 16,
    borderRadius: 20,
    backgroundColor: palette.card,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 24,
    textAlign: 'center',
    color: palette.textPrimary,
  },
  message: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    color: palette.textSecondary,
  },
  buttons: {
    marginTop: 22,
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 16,
    color: palette.primary,
  },
  buttonTextDanger: {
    color: palette.rise,
  },
  buttonDivider: {
    width: StyleSheet.hairlineWidth,
    height: 22,
    backgroundColor: palette.divider,
  },
});
