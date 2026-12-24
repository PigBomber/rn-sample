import React, {useCallback, useRef, useState} from 'react';
import {
  KeyboardAvoidingView,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {ContextMenu, ContextMenuItem} from '../components/ContextMenu';
import {Header} from '../components/Header';
import {MESSAGES, Message} from '../data';
import {palette} from '../theme';
import {ScreenProps} from '../types';

let nextMessageId = 100;

type BubbleProps = {
  message: Message;
  onLongPress: () => void;
};

function Bubble({message, onLongPress}: BubbleProps) {
  const mine = message.from === 'me';
  const avatar = (
    <View style={[styles.avatar, mine ? styles.avatarMine : null]}>
      <Text style={styles.avatarText}>{mine ? '我' : '张'}</Text>
    </View>
  );
  return (
    <View style={[styles.row, mine ? styles.rowMine : null]}>
      {mine ? null : avatar}
      <Pressable
        style={[styles.bubble, mine ? styles.bubbleMine : null]}
        onLongPress={onLongPress}
        testID={`chat-bubble-${message.id}`}>
        <Text style={[styles.bubbleText, mine ? styles.bubbleTextMine : null]}>
          {message.text}
        </Text>
      </Pressable>
      {mine ? avatar : null}
    </View>
  );
}

export function ChatScreen({onBack}: ScreenProps) {
  const [messages, setMessages] = useState(MESSAGES);
  const [draft, setDraft] = useState('');
  const [menuFor, setMenuFor] = useState<Message | null>(null);
  const listRef = useRef<ScrollView>(null);

  const canSend = draft.trim().length > 0;

  const send = useCallback(() => {
    const text = draft.trim();
    if (!text) {
      return;
    }
    setMessages(prev => [
      ...prev,
      {id: `m${nextMessageId++}`, from: 'me', text},
    ]);
    setDraft('');
  }, [draft]);

  const menuItems: ContextMenuItem[] = menuFor
    ? [
        {key: 'copy', label: '复制', onSelect: () => setMenuFor(null)},
        {key: 'reply', label: '回复', onSelect: () => setMenuFor(null)},
        {key: 'quote', label: '引用', onSelect: () => setMenuFor(null)},
        {key: 'favorite', label: '收藏', onSelect: () => setMenuFor(null)},
        {
          key: 'delete',
          label: '删除',
          danger: true,
          onSelect: () => {
            const target = menuFor;
            setMenuFor(null);
            setMessages(prev => prev.filter(item => item.id !== target.id));
          },
        },
        {key: 'multi', label: '多选', onSelect: () => setMenuFor(null)},
      ]
    : [];

  return (
    <SafeAreaView style={styles.root} testID="chat-screen">
      <Header
        title="张三"
        onBack={onBack}
        ownsTopInset={false}
        testID="chat-header"
      />
      <ScrollView
        ref={listRef}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        onContentSizeChange={() =>
          listRef.current?.scrollToEnd({animated: false})
        }
        testID="chat-list">
        {messages.map(message => (
          <Bubble
            key={message.id}
            message={message}
            onLongPress={() => setMenuFor(message)}
          />
        ))}
      </ScrollView>
      <KeyboardAvoidingView behavior="padding">
        <View style={styles.composer} testID="chat-composer">
          <TextInput
            style={styles.input}
            value={draft}
            onChangeText={setDraft}
            placeholder="输入消息…"
            placeholderTextColor={palette.textSecondary}
            returnKeyType="send"
            onSubmitEditing={send}
            testID="chat-input"
          />
          <Pressable
            style={[styles.send, canSend ? null : styles.sendDisabled]}
            onPress={send}
            disabled={!canSend}
            accessibilityRole="button"
            accessibilityLabel="发送"
            testID="chat-send">
            <Text style={styles.sendText}>发送</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
      <ContextMenu
        visible={menuFor !== null}
        items={menuItems}
        onClose={() => setMenuFor(null)}
        testID="chat-menu"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
    // 横屏时 core SafeAreaView 把摄像头孔的避让区当成整高的左右 inset，页面会窄一截；显式写 0 让它通栏
    paddingLeft: 0,
    paddingRight: 0,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 12,
  },
  rowMine: {
    justifyContent: 'flex-end',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D9E8D2',
  },
  avatarMine: {
    backgroundColor: '#CFE3F3',
  },
  avatarText: {
    fontSize: 13,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  bubble: {
    maxWidth: '72%',
    marginHorizontal: 8,
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: palette.card,
  },
  bubbleMine: {
    backgroundColor: palette.primary,
  },
  bubbleText: {
    fontSize: 15,
    lineHeight: 21,
    color: palette.textPrimary,
  },
  bubbleTextMine: {
    color: '#FFFFFF',
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: palette.divider,
    backgroundColor: palette.bar,
  },
  input: {
    flex: 1,
    height: 38,
    paddingVertical: 0,
    paddingHorizontal: 14,
    borderRadius: 19,
    backgroundColor: palette.page,
    fontSize: 15,
    color: palette.textPrimary,
  },
  send: {
    marginLeft: 8,
    height: 38,
    paddingHorizontal: 16,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.primary,
  },
  sendDisabled: {
    opacity: 0.5,
  },
  sendText: {
    fontSize: 15,
    color: '#FFFFFF',
  },
});
