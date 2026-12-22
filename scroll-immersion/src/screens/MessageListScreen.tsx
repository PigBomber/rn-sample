import React, {useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {Header} from '../components/Header';
import {TabBar} from '../components/TabBar';
import {Message, MESSAGES} from '../data';
import {palette} from '../theme';
import {ScreenProps, TabItem} from '../types';

const TABS: TabItem[] = [
  {key: 'all', label: '全部'},
  {key: 'work', label: '工作'},
  {key: 'family', label: '家人'},
  {key: 'friends', label: '朋友'},
];

function MessageRow({message}: {message: Message}) {
  return (
    <View style={styles.row} testID={`message-row-${message.id}`}>
      <View style={[styles.avatar, {backgroundColor: message.tint}]}>
        <Text style={styles.avatarText}>{message.name.slice(0, 1)}</Text>
      </View>
      <View style={styles.body}>
        <View style={styles.line}>
          <Text style={styles.name} numberOfLines={1}>
            {message.name}
          </Text>
          <Text style={styles.time}>{message.time}</Text>
        </View>
        <Text style={styles.preview} numberOfLines={1}>
          {message.preview}
        </Text>
      </View>
      {message.unread > 0 ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{message.unread}</Text>
        </View>
      ) : null}
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

export function MessageListScreen({onBack}: ScreenProps) {
  const [tab, setTab] = useState('all');
  const data = tab === 'all' ? MESSAGES : MESSAGES.filter(item => item.category === tab);

  return (
    <View style={styles.root} testID="messages">
      <Header title="消息" onBack={onBack} rightLabel="更多" testID="messages-header" />
      <FlatList
        testID="messages-list"
        data={data}
        keyExtractor={item => item.id}
        renderItem={({item}) => <MessageRow message={item} />}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={styles.listContent}
      />
      <TabBar items={TABS} active={tab} onChange={setTab} testID="messages-tabbar" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.card,
  },
  listContent: {
    paddingBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 16,
    color: palette.primary,
  },
  body: {
    flex: 1,
    marginLeft: 12,
  },
  line: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  time: {
    marginLeft: 8,
    fontSize: 12,
    color: palette.textSecondary,
  },
  preview: {
    marginTop: 4,
    fontSize: 14,
    color: palette.textSecondary,
  },
  badge: {
    minWidth: 18,
    height: 18,
    marginLeft: 8,
    borderRadius: 9,
    paddingHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E84026',
  },
  badgeText: {
    fontSize: 11,
    color: '#FFFFFF',
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 72,
    backgroundColor: palette.divider,
  },
});
