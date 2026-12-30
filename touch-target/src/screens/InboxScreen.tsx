import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {PageHeader} from '../components/PageHeader';
import {CONVERSATIONS} from '../data';
import {palette} from '../theme';

export function InboxScreen() {
  return (
    <View style={styles.root} testID="screen-inbox">
      <PageHeader title="消息" />
      <ScrollView contentContainerStyle={styles.content}>
        {CONVERSATIONS.map(item => (
          <View key={item.id} style={styles.row} testID={`chat-${item.id}`}>
            <View style={[styles.avatar, {backgroundColor: item.tint}]}>
              <Text style={styles.avatarText}>{item.name.slice(0, 1)}</Text>
            </View>
            <View style={styles.texts}>
              <View style={styles.firstLine}>
                <Text style={styles.name} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.time}>{item.time}</Text>
              </View>
              <Text style={styles.preview} numberOfLines={1}>
                {item.preview}
              </Text>
            </View>
            {item.unread > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.unread}</Text>
              </View>
            )}
          </View>
        ))}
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    padding: 12,
    borderRadius: 12,
    backgroundColor: palette.card,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '600',
    color: palette.primary,
  },
  texts: {
    flex: 1,
    marginLeft: 12,
  },
  firstLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  time: {
    marginLeft: 8,
    fontSize: 12,
    color: palette.textTertiary,
  },
  preview: {
    marginTop: 3,
    fontSize: 13,
    color: palette.textSecondary,
  },
  badge: {
    minWidth: 18,
    height: 18,
    marginLeft: 8,
    paddingHorizontal: 5,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.danger,
  },
  badgeText: {
    fontSize: 11,
    lineHeight: 14,
    color: '#FFFFFF',
  },
});
