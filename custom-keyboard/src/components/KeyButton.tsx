import React from 'react';
import {Pressable, StyleSheet, Text} from 'react-native';
import {palette} from '../theme';

export type KeyVariant = 'key' | 'func' | 'accent';

type KeyButtonProps = {
  label: string;
  onPress: () => void;
  variant?: KeyVariant;
  // 同一行或同一列里按比例分空间，默认等分
  flex?: number;
  testID?: string;
  accessibilityLabel?: string;
};

export function KeyButton({
  label,
  onPress,
  variant = 'key',
  flex = 1,
  testID,
  accessibilityLabel,
}: KeyButtonProps) {
  return (
    <Pressable
      style={({pressed}) => [
        styles.key,
        variant === 'key'
          ? styles.keyBg
          : variant === 'func'
            ? styles.funcBg
            : styles.accentBg,
        pressed
          ? variant === 'accent'
            ? styles.accentPressed
            : variant === 'func'
              ? styles.funcPressed
              : styles.keyPressed
          : null,
        {flex},
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      testID={testID}>
      <Text
        style={[
          styles.label,
          variant === 'key' ? styles.keyLabel : styles.funcLabel,
          variant === 'accent' ? styles.accentLabel : null,
        ]}
        numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  key: {
    margin: 4,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyBg: {
    backgroundColor: palette.keyBg,
  },
  funcBg: {
    backgroundColor: palette.funcBg,
  },
  accentBg: {
    backgroundColor: palette.accent,
  },
  keyPressed: {
    backgroundColor: palette.keyPressed,
  },
  funcPressed: {
    backgroundColor: palette.funcPressed,
  },
  accentPressed: {
    backgroundColor: palette.accentPressed,
  },
  label: {
    fontSize: 22,
    fontWeight: '500',
  },
  keyLabel: {
    color: palette.keyText,
  },
  funcLabel: {
    fontSize: 16,
    color: palette.keyText,
  },
  accentLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: palette.accentText,
  },
});
