import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import type {StyleProp, ViewStyle} from 'react-native';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {Header} from '../components/Header';
import {TRACKS, Track} from '../data';
import {palette} from '../theme';
import {ScreenProps} from '../types';

// 播放进度每 500ms 走一格
const TICK_MS = 500;
const LYRIC_LINE_HEIGHT = 40;
// 页面左右留白
const BODY_PADDING = 24;

function formatTime(seconds: number) {
  const total = Math.max(0, Math.floor(seconds));
  return `${Math.floor(total / 60)}:${(total % 60).toString().padStart(2, '0')}`;
}

// 专辑封面：底色 + 两圈圆环 + 一个音符，全部用 View 画
function Cover({track, size}: {track: Track; size: number}) {
  const accent = track.coverAccent;
  const noteWidth = 30;
  const noteHeight = 40;
  return (
    <View
      testID="music-cover"
      style={[styles.cover, {width: size, height: size, backgroundColor: track.coverColor}]}>
      <View
        style={[
          styles.coverRing,
          {width: size * 0.64, height: size * 0.64, borderColor: accent},
        ]}
      />
      <View
        style={[
          styles.coverRing,
          styles.coverRingInner,
          {width: size * 0.42, height: size * 0.42, borderColor: accent},
        ]}
      />
      <View
        style={[
          styles.note,
          {left: (size - noteWidth) / 2, top: (size - noteHeight) / 2},
        ]}>
        <View style={[styles.noteStem, {backgroundColor: accent}]} />
        <View style={[styles.noteHead, {backgroundColor: accent}]} />
      </View>
    </View>
  );
}

function PlayGlyph({size, color = '#FFFFFF'}: {size: number; color?: string}) {
  return (
    <View
      style={{
        width: 0,
        height: 0,
        marginLeft: size * 0.12,
        borderTopWidth: size * 0.5,
        borderBottomWidth: size * 0.5,
        borderLeftWidth: size * 0.8,
        borderTopColor: 'transparent',
        borderBottomColor: 'transparent',
        borderLeftColor: color,
      }}
    />
  );
}

function PauseGlyph({size, color = '#FFFFFF'}: {size: number; color?: string}) {
  const bar = {width: size * 0.2, height: size * 0.9, marginHorizontal: size * 0.1};
  return (
    <View style={{flexDirection: 'row'}}>
      <View style={[styles.pauseBar, bar, {backgroundColor: color}]} />
      <View style={[styles.pauseBar, bar, {backgroundColor: color}]} />
    </View>
  );
}

// 上一首 / 下一首：一条竖杠加一个三角
function SkipGlyph({size, forward}: {size: number; forward: boolean}) {
  const bar = <View style={{width: size * 0.16, height: size, borderRadius: 2, backgroundColor: palette.textPrimary}} />;
  const triangle = (
    <View
      style={{
        width: 0,
        height: 0,
        borderTopWidth: size * 0.5,
        borderBottomWidth: size * 0.5,
        [forward ? 'borderLeftWidth' : 'borderRightWidth']: size * 0.7,
        borderTopColor: 'transparent',
        borderBottomColor: 'transparent',
        [forward ? 'borderLeftColor' : 'borderRightColor']: palette.textPrimary,
      }}
    />
  );
  return (
    <View style={{flexDirection: forward ? 'row' : 'row-reverse', alignItems: 'center'}}>
      {triangle}
      {bar}
    </View>
  );
}

function IconButton({
  label,
  onPress,
  style,
  children,
  testID,
}: {
  label: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
  testID: string;
}) {
  return (
    <Pressable
      style={({pressed}) => [styles.button, style, pressed && styles.buttonPressed]}
      onPress={onPress}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityLabel={label}
      testID={testID}>
      {children}
    </Pressable>
  );
}

export function MusicScreen({onBack}: ScreenProps) {
  const {width: windowWidth, height: windowHeight} = useWindowDimensions();
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  // 歌词是否跟随播放进度自动滚动；手指碰过歌词列表后停止，点某一行恢复
  const [following, setFollowing] = useState(true);
  const [lyricsHeight, setLyricsHeight] = useState(0);
  const lyricsRef = useRef<ScrollView>(null);

  const track = TRACKS[trackIndex];

  // 用计时器模拟播放进度，播完回到开头
  useEffect(() => {
    if (!playing) {
      return;
    }
    const timer = setInterval(() => {
      setPosition(current => (current + TICK_MS / 1000 >= track.duration ? 0 : current + TICK_MS / 1000));
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [playing, track.duration]);

  const currentLine = useMemo(
    () => track.lyrics.reduce((acc, line, index) => (line.time <= position ? index : acc), -1),
    [track, position],
  );

  useEffect(() => {
    if (!following || currentLine < 0 || lyricsHeight === 0) {
      return;
    }
    const lineCenter = currentLine * LYRIC_LINE_HEIGHT + LYRIC_LINE_HEIGHT / 2;
    lyricsRef.current?.scrollTo({y: Math.max(0, lineCenter - lyricsHeight / 2), animated: true});
  }, [currentLine, following, lyricsHeight]);

  const togglePlay = useCallback(() => setPlaying(value => !value), []);
  const skip = useCallback((direction: -1 | 1) => {
    setPosition(0);
    setFollowing(true);
    setTrackIndex(index => (index + direction + TRACKS.length) % TRACKS.length);
  }, []);
  const seekTo = useCallback((time: number) => {
    setPosition(time);
    setFollowing(true);
    setPlaying(true);
  }, []);

  // 封面边长：不超过页面可用宽度，高度不超过窗口高度的 34%
  const coverSize = Math.floor(Math.min(windowWidth - BODY_PADDING * 2, windowHeight * 0.34));
  const progress = track.duration > 0 ? position / track.duration : 0;

  return (
    <SafeAreaView style={styles.safe} testID="music">
      <Header title="音乐播放" onBack={onBack} ownsTopInset={false} testID="music-header" />
      <View style={styles.body} testID="music-body">
        <Cover track={track} size={coverSize} />
        <Text style={styles.title} numberOfLines={1}>
          {track.title}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {track.artist} · {track.album}
        </Text>
        <View style={styles.progressRow} testID="music-progress">
          <Text style={styles.time}>{formatTime(position)}</Text>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, {width: `${progress * 100}%`}]} />
          </View>
          <Text style={styles.time}>{formatTime(track.duration)}</Text>
        </View>
        <View style={styles.controls}>
          <IconButton label="上一首" onPress={() => skip(-1)} testID="music-prev">
            <SkipGlyph size={18} forward={false} />
          </IconButton>
          <IconButton
            label={playing ? '暂停' : '播放'}
            onPress={togglePlay}
            style={styles.playButton}
            testID="music-play">
            {playing ? <PauseGlyph size={22} /> : <PlayGlyph size={22} />}
          </IconButton>
          <IconButton label="下一首" onPress={() => skip(1)} testID="music-next">
            <SkipGlyph size={18} forward />
          </IconButton>
        </View>
        <ScrollView
          ref={lyricsRef}
          style={styles.lyrics}
          onTouchStart={() => setFollowing(false)}
          onLayout={event => setLyricsHeight(event.nativeEvent.layout.height)}
          testID="music-lyrics">
          {track.lyrics.map((line, index) => (
            <Pressable
              key={line.time}
              style={styles.lyricLine}
              onPress={() => seekTo(line.time)}
              accessibilityRole="button"
              accessibilityLabel={`跳到 ${formatTime(line.time)}`}
              testID={`music-lyric-${index}`}>
              <Text style={[styles.lyricText, index === currentLine && styles.lyricTextActive]}>
                {line.text}
              </Text>
            </Pressable>
          ))}
          <View style={styles.lyricTail} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    // 只避让上下：横屏时 RNOH 的 SafeAreaView 会把摄像头孔的避让区当成整高的左右 inset，
    // 通到窗口左右边的内容要显式写 0
  safe: {
    flex: 1,
    backgroundColor: palette.page,
    paddingLeft: 0,
    paddingRight: 0,
  },
  body: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: BODY_PADDING,
    paddingTop: 16,
  },
  cover: {
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  coverRing: {
    position: 'absolute',
    borderWidth: 1,
    borderRadius: 999,
    opacity: 0.55,
  },
  coverRingInner: {
    opacity: 0.3,
  },
  note: {
    position: 'absolute',
    width: 30,
    height: 40,
  },
  noteStem: {
    position: 'absolute',
    right: 2,
    top: 0,
    width: 3,
    height: 30,
    borderRadius: 2,
  },
  noteHead: {
    position: 'absolute',
    left: 0,
    bottom: 2,
    width: 16,
    height: 11,
    borderRadius: 8,
    transform: [{rotate: '-20deg'}],
  },
  title: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  artist: {
    marginTop: 2,
    fontSize: 13,
    color: palette.textSecondary,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    marginTop: 14,
  },
  time: {
    width: 40,
    fontSize: 11,
    color: palette.textSecondary,
  },
  progressTrack: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    marginHorizontal: 8,
    backgroundColor: palette.divider,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
    backgroundColor: palette.primary,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  button: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.6,
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginHorizontal: 24,
    backgroundColor: palette.primary,
  },
  pauseBar: {
    borderRadius: 2,
  },
  lyrics: {
    alignSelf: 'stretch',
    marginTop: 12,
    backgroundColor: palette.card,
    borderRadius: 12,
  },
  lyricLine: {
    height: LYRIC_LINE_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  lyricText: {
    fontSize: 15,
    lineHeight: 20,
    textAlign: 'center',
    color: palette.textSecondary,
  },
  lyricTextActive: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.primary,
  },
  lyricTail: {
    height: 120,
  },
});
