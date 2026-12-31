import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {palette} from '../theme';

const ENTRIES = [
  {id: 'seckill', icon: '⚡', label: '限时秒杀'},
  {id: 'brand', icon: '🏷', label: '品牌好价'},
  {id: 'new', icon: '✨', label: '新品首发'},
  {id: 'coupon', icon: '🎟', label: '领券中心'},
  {id: 'member', icon: '👑', label: '会员中心'},
];

export function QuickEntries() {
  return (
    <View style={styles.row} testID="quick-entries">
      {ENTRIES.map(entry => (
        <Pressable key={entry.id} style={styles.item} testID={`quick-entry-${entry.id}`}>
          <Text style={styles.icon}>{entry.icon}</Text>
          <Text style={styles.label}>{entry.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    height: 76,
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: palette.card,
    paddingHorizontal: 12,
    marginTop: 8,
  },
  item: {
    width: 86,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 24,
  },
  label: {
    fontSize: 11,
    color: palette.textPrimary,
    marginTop: 4,
  },
});
