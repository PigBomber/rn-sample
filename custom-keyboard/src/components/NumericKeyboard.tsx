import React from 'react';
import {StyleSheet, View} from 'react-native';
import {KeyButton} from './KeyButton';
import {KeyboardShell} from './KeyboardShell';

type NumericKeyboardProps = {
  onKey: (key: string) => void;
  onBackspace: () => void;
  onClear: () => void;
  onDone: () => void;
};

const DIGIT_ROWS: string[][] = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['0', '00', '.'],
];

export function NumericKeyboard({
  onKey,
  onBackspace,
  onClear,
  onDone,
}: NumericKeyboardProps) {
  return (
    <KeyboardShell title="安全键盘" testID="numeric-keyboard">
      <View style={styles.body}>
        <View style={styles.digits}>
          {DIGIT_ROWS.map(row => (
            <View key={row.join('')} style={styles.row}>
              {row.map(key => (
                <KeyButton
                  key={key}
                  label={key}
                  onPress={() => onKey(key)}
                  testID={`numeric-key-${key === '.' ? 'dot' : key}`}
                />
              ))}
            </View>
          ))}
        </View>
        <View style={styles.funcs}>
          <KeyButton
            label="⌫"
            variant="func"
            onPress={onBackspace}
            accessibilityLabel="删除"
            testID="numeric-backspace"
          />
          <KeyButton
            label="清空"
            variant="func"
            onPress={onClear}
            testID="numeric-clear"
          />
          <KeyButton
            label="完成"
            variant="accent"
            flex={2}
            onPress={onDone}
            testID="numeric-done"
          />
        </View>
      </View>
    </KeyboardShell>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    flexDirection: 'row',
  },
  digits: {
    flex: 3,
    flexDirection: 'column',
  },
  funcs: {
    flex: 1,
    flexDirection: 'column',
    marginLeft: 8,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
  },
});
