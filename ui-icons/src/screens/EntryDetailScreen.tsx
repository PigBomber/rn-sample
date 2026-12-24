import React from 'react';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {Header} from '../components/Header';
import {IconTile} from '../components/IconTile';
import {palette} from '../theme';
import type {Entry} from '../data';

type EntryDetailScreenProps = {
  entry: Entry;
  onBack: () => void;
};

export function EntryDetailScreen({entry, onBack}: EntryDetailScreenProps) {
  return (
    <SafeAreaView style={styles.safe} testID="detail">
      <Header title={entry.label} onBack={onBack} ownsTopInset={false} testID="detail-header" />
      <View style={styles.body} testID="detail-body">
        <IconTile glyph={entry.glyph} color={entry.color} size={64} testID="detail-icon" />
        <Text style={styles.title}>{entry.label}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: palette.page,
    paddingLeft: 0,
    paddingRight: 0,
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginTop: 16,
    fontSize: 20,
    fontWeight: '600',
    color: palette.textPrimary,
  },
});
