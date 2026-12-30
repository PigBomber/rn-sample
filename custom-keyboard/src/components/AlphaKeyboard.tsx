import React, {useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {KeyButton} from './KeyButton';
import {KeyboardShell} from './KeyboardShell';

type AlphaKeyboardProps = {
  onChar: (char: string) => void;
  onBackspace: () => void;
  onSpace: () => void;
  onReturn: () => void;
  onDone: () => void;
};

type Layer = 'letters' | 'symbols';

const LETTER_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
const SYMBOL_ROWS = ['1234567890', '-/:;()¥&@', '#%+=*\\"\'~'];

export function AlphaKeyboard({
  onChar,
  onBackspace,
  onSpace,
  onReturn,
  onDone,
}: AlphaKeyboardProps) {
  const [layer, setLayer] = useState<Layer>('letters');
  const [shift, setShift] = useState(false);

  const pressLetter = (letter: string) => {
    onChar(shift ? letter : letter.toLowerCase());
    setShift(false);
  };

  return (
    <KeyboardShell title="英文键盘" onDone={onDone} testID="alpha-keyboard">
      {layer === 'letters' ? (
        <>
          <View style={styles.row}>
            {LETTER_ROWS[0].split('').map(ch => (
              <KeyButton
                key={ch}
                label={ch}
                onPress={() => pressLetter(ch)}
                testID={`alpha-key-${ch}`}
              />
            ))}
          </View>
          <View style={[styles.row, styles.rowShort]}>
            {LETTER_ROWS[1].split('').map(ch => (
              <KeyButton
                key={ch}
                label={ch}
                onPress={() => pressLetter(ch)}
                testID={`alpha-key-${ch}`}
              />
            ))}
          </View>
          <View style={styles.row}>
            <KeyButton
              label="⇧"
              variant={shift ? 'accent' : 'func'}
              flex={1.5}
              onPress={() => setShift(value => !value)}
              accessibilityLabel="大小写"
              testID="alpha-shift"
            />
            {LETTER_ROWS[2].split('').map(ch => (
              <KeyButton
                key={ch}
                label={ch}
                onPress={() => pressLetter(ch)}
                testID={`alpha-key-${ch}`}
              />
            ))}
            <KeyButton
              label="⌫"
              variant="func"
              flex={1.5}
              onPress={onBackspace}
              accessibilityLabel="删除"
              testID="alpha-backspace"
            />
          </View>
          <View style={styles.row}>
            <KeyButton
              label="123"
              variant="func"
              flex={1.5}
              onPress={() => setLayer('symbols')}
              testID="alpha-layer"
            />
            <KeyButton
              label="空格"
              flex={6}
              onPress={onSpace}
              accessibilityLabel="空格"
              testID="alpha-space"
            />
            <KeyButton
              label="换行"
              variant="accent"
              flex={2.5}
              onPress={onReturn}
              testID="alpha-return"
            />
          </View>
        </>
      ) : (
        <>
          <View style={styles.row}>
            {SYMBOL_ROWS[0].split('').map(ch => (
              <KeyButton
                key={ch}
                label={ch}
                onPress={() => onChar(ch)}
                testID={`symbol-key-${ch}`}
              />
            ))}
          </View>
          <View style={[styles.row, styles.rowShort]}>
            {SYMBOL_ROWS[1].split('').map(ch => (
              <KeyButton
                key={ch}
                label={ch}
                onPress={() => onChar(ch)}
                testID={`symbol-key-${ch}`}
              />
            ))}
          </View>
          <View style={[styles.row, styles.rowShort]}>
            {SYMBOL_ROWS[2].split('').map(ch => (
              <KeyButton
                key={ch}
                label={ch}
                onPress={() => onChar(ch)}
                testID={`symbol-key-${ch}`}
              />
            ))}
          </View>
          <View style={styles.row}>
            <KeyButton
              label="ABC"
              variant="func"
              flex={1.5}
              onPress={() => setLayer('letters')}
              testID="alpha-layer"
            />
            <KeyButton
              label="空格"
              flex={4.5}
              onPress={onSpace}
              accessibilityLabel="空格"
              testID="alpha-space"
            />
            <KeyButton
              label="⌫"
              variant="func"
              flex={1.5}
              onPress={onBackspace}
              accessibilityLabel="删除"
              testID="alpha-backspace"
            />
            <KeyButton
              label="换行"
              variant="accent"
              flex={2.5}
              onPress={onReturn}
              testID="alpha-return"
            />
          </View>
        </>
      )}
    </KeyboardShell>
  );
}

const styles = StyleSheet.create({
  row: {
    flex: 1,
    flexDirection: 'row',
  },
  rowShort: {
    paddingLeft: 12,
    paddingRight: 12,
  },
});
