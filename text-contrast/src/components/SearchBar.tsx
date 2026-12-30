import React from 'react';
import {StyleSheet, Text, TextInput, View} from 'react-native';
import {palette} from '../theme';

export function SearchBar() {
  return (
    <View style={styles.wrap} testID="news-search">
      <Text style={styles.icon} allowFontScaling={false}>
        ⌕
      </Text>
      <TextInput
        style={styles.input}
        placeholder="搜索你感兴趣的内容"
        placeholderTextColor={palette.placeholder}
        returnKeyType="search"
        accessibilityLabel="搜索"
        testID="news-search-input"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    height: 40,
    borderRadius: 20,
    backgroundColor: palette.searchBg,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    fontSize: 20,
    lineHeight: 22,
    color: palette.placeholder,
    marginRight: 6,
  },
  input: {
    flex: 1,
    paddingVertical: 0,
    fontSize: 14,
    color: palette.textPrimary,
  },
});
