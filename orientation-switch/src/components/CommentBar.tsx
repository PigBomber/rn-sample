import React, {useState} from 'react';
import {Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import {ARTICLE_PADDING, palette} from '../theme';

type CommentBarProps = {
  onSend: (text: string) => void;
};

// 贴在文章页底部的评论输入栏
export function CommentBar({onSend}: CommentBarProps) {
  const [draft, setDraft] = useState('');
  const empty = draft.trim().length === 0;

  const send = () => {
    const text = draft.trim();
    if (text.length === 0) {
      return;
    }
    onSend(text);
    setDraft('');
  };

  return (
    <View style={styles.bar} testID="article-comment-bar">
      <TextInput
        style={styles.input}
        value={draft}
        onChangeText={setDraft}
        placeholder="说点什么…"
        placeholderTextColor={palette.textSecondary}
        maxLength={200}
        accessibilityLabel="写评论"
        testID="article-input"
      />
      <Pressable
        style={[styles.send, empty ? styles.sendDisabled : null]}
        onPress={send}
        disabled={empty}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityLabel="发送"
        testID="article-send">
        <Text style={[styles.sendText, empty ? styles.sendTextDisabled : null]}>发送</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    minHeight: 56,
    paddingLeft: ARTICLE_PADDING,
    paddingRight: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.divider,
    backgroundColor: palette.card,
  },
  input: {
    flex: 1,
    height: 38,
    paddingHorizontal: 14,
    borderRadius: 19,
    backgroundColor: palette.page,
    fontSize: 15,
    color: palette.textPrimary,
  },
  send: {
    marginLeft: 8,
    height: 36,
    paddingHorizontal: 16,
    borderRadius: 18,
    backgroundColor: palette.primary,
  },
  sendDisabled: {
    backgroundColor: palette.tint,
  },
  sendText: {
    fontSize: 15,
    lineHeight: 34,
    color: '#FFFFFF',
  },
  sendTextDisabled: {
    color: palette.textSecondary,
  },
});
