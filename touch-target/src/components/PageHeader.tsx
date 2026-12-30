import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {palette} from '../theme';

export function PageHeader({title}: {title: string}) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 48,
    paddingHorizontal: 16,
    justifyContent: 'center',
    backgroundColor: palette.card,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: palette.divider,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: palette.textPrimary,
  },
});
