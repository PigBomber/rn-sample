import React, {useState} from 'react';
import {Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import {palette} from '../theme';

type ComposeSheetProps = {
  visible: boolean;
  onCancel: () => void;
  onPublish: (text: string) => void;
};

// 页面内的底部弹层：发布动态
export function ComposeSheet({visible, onCancel, onPublish}: ComposeSheetProps) {
  const [draft, setDraft] = useState('');

  if (!visible) {
    return null;
  }

  return (
    <View style={styles.overlay} testID="compose-sheet">
      <Pressable
        style={styles.mask}
        onPress={onCancel}
        accessibilityLabel="关闭"
        accessibilityRole="button"
      />
      <View style={styles.sheet}>
        <Text style={styles.title}>发布动态</Text>
        <TextInput
          style={styles.input}
          value={draft}
          onChangeText={setDraft}
          placeholder="说点什么…"
          placeholderTextColor={palette.textSecondary}
          multiline
          testID="compose-input"
        />
        <View style={styles.actions}>
          <Pressable
            style={styles.button}
            onPress={onCancel}
            accessibilityRole="button"
            testID="compose-cancel">
            <Text style={styles.buttonText}>取消</Text>
          </Pressable>
          <Pressable
            style={[styles.button, styles.primary, draft.trim() ? null : styles.disabled]}
            disabled={!draft.trim()}
            onPress={() => {
              onPublish(draft.trim());
              setDraft('');
            }}
            accessibilityRole="button"
            testID="compose-publish">
            <Text style={[styles.buttonText, styles.primaryText]}>发布</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
  },
  mask: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: palette.mask,
  },
  sheet: {
    backgroundColor: palette.card,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  input: {
    marginTop: 12,
    height: 96,
    padding: 12,
    borderRadius: 8,
    backgroundColor: palette.page,
    fontSize: 15,
    color: palette.textPrimary,
  },
  actions: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  button: {
    height: 40,
    minWidth: 88,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    marginLeft: 12,
    backgroundColor: palette.primary,
  },
  disabled: {
    backgroundColor: palette.divider,
  },
  buttonText: {
    fontSize: 15,
    color: palette.textPrimary,
  },
  primaryText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
