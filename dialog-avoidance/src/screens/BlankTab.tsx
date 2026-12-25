import React from 'react';
import type {StyleProp, ViewStyle} from 'react-native';
import {StyleSheet, Text, View} from 'react-native';
import {palette} from '../theme';

type BlankTabProps = {
  title: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

export function BlankTab({title, style, testID}: BlankTabProps) {
  return (
    <View style={[styles.root, style]} testID={testID}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.hint}>功能建设中，敬请期待</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    rowGap: 8,
    backgroundColor: palette.page,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: palette.textPlaceholder,
  },
  hint: {
    fontSize: 13,
    color: palette.textPlaceholderSub,
  },
});
