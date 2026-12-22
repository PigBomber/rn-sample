import React from 'react';
import type {StyleProp, ViewStyle} from 'react-native';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {Track} from '../data';
import {MINI_BAR_HEIGHT, MINI_BAR_WIDTH, MINI_PLAYER_HEIGHT, palette} from '../theme';

type Glyph = 'play' | 'pause' | 'prev' | 'next';

function GlyphView({glyph}: {glyph: Glyph}) {
  switch (glyph) {
    case 'play':
      return <View style={styles.play} />;
    case 'pause':
      return (
        <View style={styles.pair}>
          <View style={styles.barGlyph} />
          <View style={styles.barGlyph} />
        </View>
      );
    case 'prev':
      return (
        <View style={styles.pair}>
          <View style={styles.barGlyph} />
          <View style={[styles.play, styles.playLeft]} />
        </View>
      );
    default:
      return (
        <View style={styles.pair}>
          <View style={styles.play} />
          <View style={styles.barGlyph} />
        </View>
      );
  }
}

function Cover({track, size}: {track: Track; size: number}) {
  return (
    <View style={[styles.cover, {width: size, height: size, backgroundColor: track.tint}]}>
      <Text style={styles.coverNote}>♪</Text>
    </View>
  );
}

type ControlProps = {
  glyph: Glyph;
  label: string;
  onPress?: () => void;
  testID?: string;
};

function Control({glyph, label, onPress, testID}: ControlProps) {
  return (
    <Pressable
      style={styles.control}
      hitSlop={6}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      testID={testID}>
      <GlyphView glyph={glyph} />
    </Pressable>
  );
}

type MiniPlayerProps = {
  track: Track;
  playing: boolean;
  // 收起态：只显示封面和标题的胶囊
  compact?: boolean;
  onTogglePlay?: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

export function MiniPlayer({track, playing, compact, onTogglePlay, onPrev, onNext, style, testID}: MiniPlayerProps) {
  if (compact) {
    return (
      <Pressable
        style={[styles.compact, style]}
        onPress={onTogglePlay}
        accessibilityRole="button"
        accessibilityLabel={`${playing ? '暂停' : '播放'} ${track.title}`}
        testID={testID}>
        <Cover track={track} size={32} />
        <Text style={styles.compactTitle} numberOfLines={1}>
          {track.title}
        </Text>
        <GlyphView glyph={playing ? 'pause' : 'play'} />
      </Pressable>
    );
  }

  return (
    <View style={[styles.bar, style]} testID={testID}>
      <Cover track={track} size={40} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {track.title}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {track.artist}
        </Text>
      </View>
      <Control glyph="prev" label="上一首" onPress={onPrev} />
      <Control
        glyph={playing ? 'pause' : 'play'}
        label={playing ? '暂停' : '播放'}
        onPress={onTogglePlay}
        testID={testID ? `${testID}-toggle` : undefined}
      />
      <Control glyph="next" label="下一首" onPress={onNext} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: MINI_PLAYER_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.divider,
    backgroundColor: palette.bar,
  },
  compact: {
    width: MINI_BAR_WIDTH,
    height: MINI_BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    borderRadius: MINI_BAR_HEIGHT / 2,
    backgroundColor: palette.bar,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: palette.divider,
    elevation: 6,
    shadowColor: '#000000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: {width: 0, height: 2},
  },
  cover: {
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverNote: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  info: {
    flex: 1,
    marginLeft: 10,
  },
  title: {
    fontSize: 14,
    color: palette.textPrimary,
  },
  artist: {
    marginTop: 2,
    fontSize: 12,
    color: palette.textSecondary,
  },
  control: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pair: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  play: {
    width: 0,
    height: 0,
    borderTopWidth: 6,
    borderBottomWidth: 6,
    borderLeftWidth: 10,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: palette.primary,
  },
  playLeft: {
    borderLeftWidth: 0,
    borderRightWidth: 10,
    borderRightColor: palette.primary,
  },
  barGlyph: {
    width: 2.5,
    height: 12,
    marginRight: 1.5,
    borderRadius: 1,
    backgroundColor: palette.primary,
  },
  compactTitle: {
    flex: 1,
    marginLeft: 8,
    fontSize: 13,
    color: palette.textPrimary,
  },
});
