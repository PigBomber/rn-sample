import React, {useCallback, useRef, useState} from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {AlphaKeyboard} from '../components/AlphaKeyboard';
import {Header} from '../components/Header';
import {MessageBubble} from '../components/MessageBubble';
import {INITIAL_MESSAGES} from '../data';
import {BOTTOM_SAFE_PADDING, palette} from '../theme';
import type {ChatMessage} from '../types';

type BoardScreenProps = {
  onBack: () => void;
};

export function BoardScreen({onBack}: BoardScreenProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = useState('');
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const listRef = useRef<ScrollView>(null);

  const openKeyboard = useCallback(() => {
    setKeyboardOpen(true);
  }, []);

  const closeKeyboard = useCallback(() => {
    setKeyboardOpen(false);
  }, []);

  const appendDraft = useCallback((text: string) => {
    setDraft(previous => {
      if (previous.length + text.length > 200) {
        return previous;
      }
      return previous + text;
    });
  }, []);

  const handleBackspace = useCallback(() => {
    setDraft(previous => previous.slice(0, -1));
  }, []);

  const handleSpace = useCallback(() => appendDraft(' '), [appendDraft]);
  const handleReturn = useCallback(() => appendDraft('\n'), [appendDraft]);

  const send = useCallback(() => {
    const text = draft.trim();
    if (!text) {
      return;
    }
    setMessages(previous => [
      ...previous,
      {id: `m${previous.length + 1}`, author: 'me', text, time: '刚刚'},
    ]);
    setDraft('');
    closeKeyboard();
    setTimeout(() => listRef.current?.scrollToEnd({animated: true}), 60);
  }, [draft, closeKeyboard]);

  const canSend = draft.trim().length > 0;

  return (
    <View style={styles.root} testID="board">
      <Header title="留言板" onBack={onBack} testID="board-header" />
      <ScrollView
        ref={listRef}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        testID="board-list">
        {messages.map(message => (
          <MessageBubble key={message.id} message={message} />
        ))}
      </ScrollView>
      <View style={styles.composer} testID="board-composer">
        <Pressable
          style={styles.inputBox}
          onPress={openKeyboard}
          accessibilityRole="button"
          accessibilityLabel="留言内容"
          testID="board-input">
          <Text
            style={[styles.inputText, draft ? null : styles.inputPlaceholder]}
            numberOfLines={4}
            testID="board-input-text">
            {draft || 'Type a message…'}
          </Text>
        </Pressable>
        <Pressable
          style={[styles.send, canSend ? null : styles.sendDisabled]}
          disabled={!canSend}
          onPress={send}
          accessibilityRole="button"
          accessibilityLabel="发送"
          testID="board-send">
          <Text style={[styles.sendText, canSend ? null : styles.sendTextDisabled]}>
            发送
          </Text>
        </Pressable>
      </View>
      {keyboardOpen ? (
        <AlphaKeyboard
          onChar={appendDraft}
          onBackspace={handleBackspace}
          onSpace={handleSpace}
          onReturn={handleReturn}
          onDone={closeKeyboard}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: 12,
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingLeft: 12,
    paddingRight: 12,
    paddingTop: 8,
    paddingBottom: BOTTOM_SAFE_PADDING,
    backgroundColor: palette.card,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.divider,
  },
  inputBox: {
    flex: 1,
    minHeight: 40,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 20,
    justifyContent: 'center',
    backgroundColor: palette.page,
  },
  inputText: {
    fontSize: 15,
    lineHeight: 21,
    color: palette.textPrimary,
  },
  inputPlaceholder: {
    color: palette.textSecondary,
  },
  send: {
    marginLeft: 8,
    height: 40,
    paddingHorizontal: 16,
    borderRadius: 20,
    justifyContent: 'center',
    backgroundColor: palette.primary,
  },
  sendDisabled: {
    backgroundColor: palette.tint,
  },
  sendText: {
    fontSize: 15,
    color: '#FFFFFF',
  },
  sendTextDisabled: {
    color: palette.textSecondary,
  },
});
