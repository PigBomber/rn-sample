import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  Animated,
  Easing,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import {Header} from '../components/Header';
import {TRACKS} from '../data';
import {buildLyricLayout, type TrackLyricsLayout} from '../musicModel';
import {HEADER_HEIGHT, musicPalette as palette} from '../theme';
import type {Track} from '../types';

type Speed = 1 | 1.5 | 2;
const SPEEDS: Speed[] = [1, 1.5, 2];
const WIDE_BREAKPOINT = 600;

function formatTime(seconds: number): string {
  const total = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(total / 60);
  const rest = total % 60;
  return `${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`;
}

function usePlayback() {
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<Speed>(1);
  const [position, setPosition] = useState(0);
  const track = TRACKS[trackIndex];

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setPosition(previous => {
        const next = previous + 0.25 * speed;
        return next >= track.duration ? 0 : next;
      });
    }, 250);
    return () => clearInterval(timer);
  }, [playing, speed, track.duration]);

  const selectTrack = (index: number) => {
    setTrackIndex(index);
    setPosition(0);
  };
  const nextTrack = () => {
    setTrackIndex(index => (index + 1) % TRACKS.length);
    setPosition(0);
  };
  const previousTrack = () => {
    setTrackIndex(index => (index - 1 + TRACKS.length) % TRACKS.length);
    setPosition(0);
  };
  const cycleSpeed = () => {
    setSpeed(previous => SPEEDS[(SPEEDS.indexOf(previous) + 1) % SPEEDS.length]);
  };

  return {
    trackIndex,
    track,
    playing,
    setPlaying,
    speed,
    cycleSpeed,
    position,
    selectTrack,
    nextTrack,
    previousTrack,
  };
}

function useLyricLayout(width: number): TrackLyricsLayout[] {
  return useMemo(() => buildLyricLayout(width), [width]);
}

function activeLyricFrame(
  track: Track,
  layout: TrackLyricsLayout | undefined,
  position: number,
): {index: number; progress: number} {
  if (layout && layout.frameLines.length > 0) {
    const frame = Math.max(
      0,
      Math.min(layout.frameLines.length - 1, Math.floor(position / layout.frameStep)),
    );
    return {index: layout.frameLines[frame], progress: layout.frameProgress[frame]};
  }
  let index = 0;
  for (let i = 0; i < track.lyrics.length; i++) {
    if (position >= track.lyrics[i].time) {
      index = i;
    } else {
      break;
    }
  }
  return {index, progress: 0};
}

function SpinningDisc({
  track,
  playing,
  size,
}: {
  track: Track;
  playing: boolean;
  size: number;
}) {
  const spin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!playing) return;
    const loop = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 7000,
        easing: Easing.linear,
        useNativeDriver: false,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [playing, spin]);

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={[styles.discFrame, {width: size, height: size}]}>
      <Animated.View
        testID="music-disc"
        style={[
          styles.disc,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: track.cover,
            transform: [{rotate}],
          },
        ]}>
        <View
          style={[
            styles.discRing,
            {
              width: size * 0.72,
              height: size * 0.72,
              borderRadius: size * 0.36,
              borderColor: track.accent,
            },
          ]}
        />
        <View
          style={[
            styles.discLabel,
            {
              width: size * 0.34,
              height: size * 0.34,
              borderRadius: size * 0.17,
              backgroundColor: track.accent,
            },
          ]}>
          <Text style={styles.discGlyph} allowFontScaling={false}>
            ♪
          </Text>
        </View>
        <View
          style={[
            styles.discMark,
            {top: size * 0.09, left: size / 2 - 4, backgroundColor: track.accent},
          ]}
        />
      </Animated.View>
    </View>
  );
}

function ProgressBar({track, position}: {track: Track; position: number}) {
  const percent = Math.max(0, Math.min(100, (position / track.duration) * 100));
  return (
    <View style={styles.progressWrap}>
      <View style={styles.progressTrack}>
        <View
          style={[styles.progressFill, {width: `${percent}%`, backgroundColor: track.accent}]}
          testID="music-progress-fill"
        />
      </View>
      <View style={styles.progressTimes}>
        <Text style={styles.timeText} allowFontScaling={false} testID="music-time-current">
          {formatTime(position)}
        </Text>
        <Text style={styles.timeText} allowFontScaling={false}>
          {formatTime(track.duration)}
        </Text>
      </View>
    </View>
  );
}

function Controls({
  playing,
  speed,
  accent,
  onTogglePlay,
  onPrevious,
  onNext,
  onSpeed,
}: {
  playing: boolean;
  speed: Speed;
  accent: string;
  onTogglePlay: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onSpeed: () => void;
}) {
  return (
    <View style={styles.controls}>
      <Pressable
        style={styles.controlGhost}
        onPress={onSpeed}
        accessibilityRole="button"
        accessibilityLabel="切换倍速"
        testID="music-speed">
        <Text style={styles.controlGhostText} allowFontScaling={false}>
          {speed}x
        </Text>
      </Pressable>
      <Pressable
        style={styles.controlButton}
        onPress={onPrevious}
        accessibilityRole="button"
        accessibilityLabel="上一首"
        testID="music-prev">
        <Text style={styles.controlGlyph} allowFontScaling={false}>
          ⏮
        </Text>
      </Pressable>
      <Pressable
        style={[styles.controlButton, styles.controlPrimary, {backgroundColor: accent}]}
        onPress={onTogglePlay}
        accessibilityRole="button"
        accessibilityLabel={playing ? '暂停' : '播放'}
        testID="music-play">
        <Text style={styles.controlPrimaryGlyph} allowFontScaling={false}>
          {playing ? '⏸' : '▶'}
        </Text>
      </Pressable>
      <Pressable
        style={styles.controlButton}
        onPress={onNext}
        accessibilityRole="button"
        accessibilityLabel="下一首"
        testID="music-next">
        <Text style={styles.controlGlyph} allowFontScaling={false}>
          ⏭
        </Text>
      </Pressable>
      <View style={styles.controlGhost} />
    </View>
  );
}

function LyricsPanel({
  track,
  layout,
  position,
  large,
}: {
  track: Track;
  layout?: TrackLyricsLayout;
  position: number;
  large: boolean;
}) {
  const {index: current, progress} = activeLyricFrame(track, layout, position);
  const total = track.lyrics.length;
  const windowSize = large ? 7 : 5;
  const start = Math.max(
    0,
    Math.min(current - Math.floor(windowSize / 2), Math.max(0, total - windowSize)),
  );
  const visible = track.lyrics.slice(start, start + windowSize);

  return (
    <View style={styles.lyrics} testID="music-lyrics">
      {visible.map((line, offset) => {
        const index = start + offset;
        const lineLayout = layout?.lines[index];
        const active = index === current;
        return (
          <View key={`${track.id}-${index}`} style={styles.lyricRow}>
            <Text
              style={[
                styles.lyricLine,
                large && styles.lyricLineLarge,
                active && styles.lyricLineActive,
                active && large && styles.lyricLineActiveLarge,
              ]}
              numberOfLines={2}
              allowFontScaling={false}
              testID={active ? 'music-lyric-active' : undefined}>
              {lineLayout ? lineLayout.lines.join('\n') : line.text}
            </Text>
            <View style={styles.lyricProgressTrack}>
              <View
                style={[
                  styles.lyricProgressFill,
                  {
                    width: `${active ? Math.round(progress * 100) : 0}%`,
                    backgroundColor: track.accent,
                  },
                ]}
              />
            </View>
          </View>
        );
      })}
    </View>
  );
}

function Playlist({
  trackIndex,
  onSelect,
}: {
  trackIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <View style={styles.playlist} testID="music-playlist">
      {TRACKS.map((item, index) => {
        const active = index === trackIndex;
        return (
          <Pressable
            key={item.id}
            style={[styles.playRow, active && styles.playRowActive]}
            onPress={() => onSelect(index)}
            accessibilityRole="button"
            accessibilityLabel={item.title}
            testID={`music-track-${item.id}`}>
            <Text style={[styles.playIndex, active && styles.playTextActive]} allowFontScaling={false}>
              {String(index + 1).padStart(2, '0')}
            </Text>
            <View style={styles.playBody}>
              <Text style={[styles.playTitle, active && styles.playTextActive]} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={styles.playArtist} numberOfLines={1}>
                {item.artist} · {item.album}
              </Text>
            </View>
            <Text style={styles.playDuration} allowFontScaling={false}>
              {formatTime(item.duration)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function PlayerHeader({onBack}: {onBack: () => void}) {
  return (
    <Header
      title="正在播放"
      onBack={onBack}
      titleColor={palette.textPrimary}
      barColor={palette.bar}
      actionColor={palette.primary}
      testID="music-header"
    />
  );
}

function CompactPlayer({width, onBack}: {width: number; onBack: () => void}) {
  const playback = usePlayback();
  const lyricLayout = useLyricLayout(width);
  const layout = lyricLayout[playback.trackIndex];

  return (
    <View style={styles.root} testID="music-screen">
      <SafeAreaView style={styles.safe}>
        <PlayerHeader onBack={onBack} />
        <ScrollView contentContainerStyle={styles.compactContent} testID="music-compact">
          <SpinningDisc track={playback.track} playing={playback.playing} size={168} />
          <Text style={styles.songTitle} testID="music-title">
            {playback.track.title}
          </Text>
          <Text style={styles.songArtist}>
            {playback.track.artist} · {playback.track.album}
          </Text>
          <ProgressBar track={playback.track} position={playback.position} />
          <Controls
            playing={playback.playing}
            speed={playback.speed}
            accent={playback.track.accent}
            onTogglePlay={() => playback.setPlaying(value => !value)}
            onPrevious={playback.previousTrack}
            onNext={playback.nextTrack}
            onSpeed={playback.cycleSpeed}
          />
          <View style={styles.lyricCard}>
            <LyricsPanel
              track={playback.track}
              layout={layout}
              position={playback.position}
              large={false}
            />
          </View>
          <Text style={styles.sectionTitle}>播放列表</Text>
          <Playlist trackIndex={playback.trackIndex} onSelect={playback.selectTrack} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function WidePlayer({width, onBack}: {width: number; onBack: () => void}) {
  const playback = usePlayback();
  const lyricLayout = useLyricLayout(width);
  const layout = lyricLayout[playback.trackIndex];

  return (
    <View style={styles.root} testID="music-screen">
      <SafeAreaView style={styles.safe}>
        <PlayerHeader onBack={onBack} />
        <View style={styles.wideContent} testID="music-wide">
          <View style={styles.wideLeft}>
            <SpinningDisc track={playback.track} playing={playback.playing} size={216} />
            <Text style={styles.songTitle} testID="music-title">
              {playback.track.title}
            </Text>
            <Text style={styles.songArtist}>
              {playback.track.artist} · {playback.track.album}
            </Text>
            <ProgressBar track={playback.track} position={playback.position} />
            <Controls
              playing={playback.playing}
              speed={playback.speed}
              accent={playback.track.accent}
              onTogglePlay={() => playback.setPlaying(value => !value)}
              onPrevious={playback.previousTrack}
              onNext={playback.nextTrack}
              onSpeed={playback.cycleSpeed}
            />
          </View>
          <View style={styles.wideRight}>
            <ScrollView contentContainerStyle={styles.wideRightContent} testID="music-wide-scroll">
              <View style={styles.lyricCardLarge}>
                <LyricsPanel
                  track={playback.track}
                  layout={layout}
                  position={playback.position}
                  large
                />
              </View>
              <Text style={styles.sectionTitle}>播放列表</Text>
              <Playlist trackIndex={playback.trackIndex} onSelect={playback.selectTrack} />
            </ScrollView>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

export function MusicScreen({onBack}: {onBack: () => void}) {
  const {width} = useWindowDimensions();
  return width >= WIDE_BREAKPOINT ? (
    <WidePlayer width={width} onBack={onBack} />
  ) : (
    <CompactPlayer width={width} onBack={onBack} />
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
  },
  safe: {
    flex: 1,
    backgroundColor: palette.page,
    paddingLeft: 0,
    paddingRight: 0,
  },
  compactContent: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 28,
  },
  wideContent: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  wideLeft: {
    width: '46%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingRight: 16,
  },
  wideRight: {
    flex: 1,
    minWidth: 0,
  },
  wideRightContent: {
    paddingBottom: 20,
  },
  discFrame: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  disc: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  discRing: {
    position: 'absolute',
    borderWidth: 2,
    opacity: 0.75,
  },
  discLabel: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  discGlyph: {
    fontSize: 26,
    color: '#FFFFFF',
  },
  discMark: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    opacity: 0.9,
  },
  songTitle: {
    marginTop: 14,
    fontSize: 20,
    fontWeight: '700',
    color: palette.textPrimary,
    textAlign: 'center',
  },
  songArtist: {
    marginTop: 6,
    fontSize: 13,
    color: palette.textSecondary,
    textAlign: 'center',
  },
  progressWrap: {
    alignSelf: 'stretch',
    marginTop: 18,
  },
  progressTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: palette.divider,
    overflow: 'hidden',
  },
  progressFill: {
    height: 4,
    borderRadius: 2,
  },
  progressTimes: {
    marginTop: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    fontSize: 11,
    color: palette.textMuted,
  },
  controls: {
    alignSelf: 'stretch',
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  controlGhost: {
    width: 44,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: palette.controlBg,
  },
  controlGhostText: {
    fontSize: 12,
    color: palette.textPrimary,
  },
  controlButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.controlBg,
  },
  controlPrimary: {
    width: 58,
    height: 58,
    borderRadius: 29,
  },
  controlGlyph: {
    fontSize: 19,
    color: palette.textPrimary,
  },
  controlPrimaryGlyph: {
    fontSize: 21,
    color: '#1A1024',
    fontWeight: '700',
  },
  lyricCard: {
    alignSelf: 'stretch',
    marginTop: 18,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: palette.card,
  },
  lyricCardLarge: {
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: palette.card,
  },
  lyrics: {
    minHeight: 112,
    justifyContent: 'center',
  },
  lyricsLarge: {
    minHeight: 180,
  },
  lyricRow: {
    alignSelf: 'stretch',
  },
  lyricProgressTrack: {
    height: 2,
    marginTop: 2,
    borderRadius: 1,
    overflow: 'hidden',
  },
  lyricProgressFill: {
    height: 2,
    borderRadius: 1,
  },
  lyricLine: {
    paddingVertical: 4,
    fontSize: 13,
    lineHeight: 19,
    color: palette.textMuted,
    textAlign: 'center',
  },
  lyricLineLarge: {
    paddingVertical: 6,
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'left',
  },
  lyricLineActive: {
    color: palette.textPrimary,
    fontWeight: '600',
  },
  lyricLineActiveLarge: {
    color: palette.primary,
    fontSize: 17,
  },
  sectionTitle: {
    alignSelf: 'stretch',
    marginTop: 18,
    marginBottom: 8,
    fontSize: 13,
    fontWeight: '600',
    color: palette.textSecondary,
  },
  playlist: {
    alignSelf: 'stretch',
  },
  playRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 9,
    borderRadius: 10,
  },
  playRowActive: {
    backgroundColor: palette.activeRow,
  },
  playIndex: {
    width: 26,
    fontSize: 12,
    color: palette.textMuted,
  },
  playBody: {
    flex: 1,
    minWidth: 0,
  },
  playTitle: {
    fontSize: 14,
    color: palette.textPrimary,
  },
  playArtist: {
    marginTop: 2,
    fontSize: 11,
    color: palette.textMuted,
  },
  playTextActive: {
    color: palette.primary,
    fontWeight: '600',
  },
  playDuration: {
    marginLeft: 8,
    fontSize: 11,
    color: palette.textMuted,
  },
});
