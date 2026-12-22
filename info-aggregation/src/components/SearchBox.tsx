import React from 'react';
import type {StyleProp, ViewStyle} from 'react-native';
import {Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import {SEARCH_HEIGHT, palette} from '../theme';

function SearchIcon() {
  return (
    <View style={styles.icon}>
      <View style={styles.lens} />
      <View style={styles.handle} />
    </View>
  );
}

type SearchBoxProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

export function SearchBox({value, onChangeText, placeholder, autoFocus, style, testID}: SearchBoxProps) {
  return (
    <View style={[styles.box, style]} testID={testID}>
      <SearchIcon />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={palette.textSecondary}
        returnKeyType="search"
        autoFocus={autoFocus}
        accessibilityLabel="搜索框"
        testID={testID ? `${testID}-input` : undefined}
      />
      {value.length > 0 ? (
        <Pressable
          style={styles.clear}
          hitSlop={8}
          onPress={() => onChangeText('')}
          accessibilityRole="button"
          accessibilityLabel="清空搜索词">
          <Text style={styles.clearText}>×</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 16,
    height: 16,
  },
  lens: {
    position: 'absolute',
    left: 1,
    top: 1,
    width: 10,
    height: 10,
    borderWidth: 1.5,
    borderRadius: 5,
    borderColor: palette.textSecondary,
  },
  handle: {
    position: 'absolute',
    left: 9.4,
    top: 11.6,
    width: 5.5,
    height: 1.5,
    borderRadius: 1,
    backgroundColor: palette.textSecondary,
    transform: [{rotate: '45deg'}],
  },
  box: {
    height: SEARCH_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderRadius: SEARCH_HEIGHT / 2,
    backgroundColor: palette.searchBackground,
  },
  input: {
    flex: 1,
    marginLeft: 6,
    paddingVertical: 0,
    fontSize: 14,
    color: palette.textPrimary,
  },
  clear: {
    width: 18,
    height: 18,
    marginLeft: 4,
    borderRadius: 9,
    backgroundColor: '#C9CDD4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearText: {
    fontSize: 13,
    lineHeight: 15,
    color: '#FFFFFF',
  },
});
