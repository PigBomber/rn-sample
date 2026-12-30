import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {palette} from '../theme';
import type {ChatMessage} from '../types';

type MessageBubbleProps = {
  message: ChatMessage;
};

export function MessageBubble({message}: MessageBubbleProps) {
  const mine = message.author === 'me';
  return (
    <View
      style={[styles.row, mine ? styles.rowMine : styles.rowAgent]}
      testID={`board-message-${message.id}`}>
      {mine ? null : (
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>客</Text>
        </View>
      )}
      <View style={styles.bubbleWrap}>
        <View
          style={[styles.bubble, mine ? styles.bubbleMine : styles.bubbleAgent]}>
          <Text style={styles.text}>{message.text}</Text>
        </View>
        <Text style={[styles.time, mine ? styles.timeMine : null]}>
          {message.time}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 12,
  },
  rowAgent: {
    justifyContent: 'flex-start',
  },
  rowMine: {
    justifyContent: 'flex-end',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.tint,
  },
  avatarText: {
    fontSize: 14,
    fontWeight: '600',
    color: palette.primary,
  },
  bubbleWrap: {
    maxWidth: '78%',
  },
  bubble: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 14,
  },
  bubbleAgent: {
    backgroundColor: palette.bubbleAgent,
    borderTopLeftRadius: 4,
  },
  bubbleMine: {
    backgroundColor: palette.bubbleMe,
    borderTopRightRadius: 4,
  },
  text: {
    fontSize: 15,
    lineHeight: 21,
    color: palette.textPrimary,
  },
  time: {
    marginTop: 4,
    fontSize: 11,
    color: palette.textSecondary,
  },
  timeMine: {
    textAlign: 'right',
  },
});
