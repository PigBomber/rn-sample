import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {PageHeader} from '../components/PageHeader';
import {PROFILE_ROWS} from '../data';
import {palette} from '../theme';

const STATS = [
  {label: '获赞', value: '1,286'},
  {label: '关注', value: '98'},
  {label: '粉丝', value: '402'},
];

export function ProfileScreen() {
  return (
    <View style={styles.root} testID="screen-profile">
      <PageHeader title="我的" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>周</Text>
          </View>
          <Text style={styles.name}>周行</Text>
          <Text style={styles.id}>ID 20481923</Text>
          <View style={styles.stats}>
            {STATS.map(stat => (
              <View key={stat.label} style={styles.stat}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={styles.card}>
          {PROFILE_ROWS.map((row, index) => (
            <View
              key={row.id}
              style={[styles.row, index > 0 && styles.rowBorder]}
              testID={`profile-${row.id}`}>
              <Text style={styles.rowLabel}>{row.label}</Text>
              <Text style={styles.rowValue}>{row.value}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    padding: 12,
  },
  card: {
    marginBottom: 12,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: palette.card,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.tint,
  },
  avatarText: {
    fontSize: 26,
    fontWeight: '600',
    color: palette.primary,
  },
  name: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  id: {
    marginTop: 2,
    fontSize: 12,
    color: palette.textTertiary,
  },
  stats: {
    alignSelf: 'stretch',
    marginTop: 16,
    flexDirection: 'row',
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  statLabel: {
    marginTop: 2,
    fontSize: 12,
    color: palette.textSecondary,
  },
  row: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  rowBorder: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.divider,
  },
  rowLabel: {
    fontSize: 14,
    color: palette.textSecondary,
  },
  rowValue: {
    fontSize: 14,
    color: palette.textPrimary,
  },
});
