import React, {useCallback, useEffect, useRef, useState} from 'react';
import type {GestureResponderEvent, StyleProp, ViewStyle} from 'react-native';
import {Pressable, SafeAreaView, StatusBar, StyleSheet, Text, View} from 'react-native';
import Video, {VideoRef} from 'react-native-video';
import {VIDEO} from '../data';
import {ScreenProps} from '../types';

// 播放中无操作这么久后隐藏控制浮层
const AUTO_HIDE_MS = 3000;
const SEEK_STEP = 10;
const RATES = [1, 1.25, 1.5, 2];

function formatTime(seconds: number) {
  const total = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(total / 60);
  const rest = total % 60;
  return `${minutes}:${rest.toString().padStart(2, '0')}`;
}

// 可点按的细条：进度条和音量条共用
function Slider({
  value,
  width = 0,
  style,
  onLayout,
  onChange,
  trackStyle,
  accessibilityLabel,
  testID,
}: {
  value: number;
  width?: number;
  style?: StyleProp<ViewStyle>;
  onLayout?: (width: number) => void;
  onChange: (fraction: number) => void;
  trackStyle?: StyleProp<ViewStyle>;
  accessibilityLabel: string;
  testID: string;
}) {
  const fraction = Math.min(1, Math.max(0, value));

  const onPress = (event: GestureResponderEvent) => {
    if (width <= 0) {
      return;
    }
    onChange(event.nativeEvent.locationX / width);
  };

  return (
    <Pressable
      style={[styles.sliderHit, style]}
      onLayout={event => onLayout?.(event.nativeEvent.layout.width)}
      onPress={onPress}
      accessibilityRole="adjustable"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{now: Math.round(fraction * 100), min: 0, max: 100}}
      testID={testID}>
      <View style={[styles.sliderTrack, trackStyle]}>
        <View style={[styles.sliderFill, {width: `${fraction * 100}%`}]} />
      </View>
      <View style={[styles.sliderKnob, {left: `${fraction * 100}%`}]} />
    </Pressable>
  );
}

function PlayGlyph({size}: {size: number}) {
  return (
    <View
      style={{
        width: 0,
        height: 0,
        marginLeft: size * 0.12,
        borderTopWidth: size * 0.42,
        borderBottomWidth: size * 0.42,
        borderLeftWidth: size * 0.62,
        borderTopColor: 'transparent',
        borderBottomColor: 'transparent',
        borderLeftColor: '#FFFFFF',
      }}
    />
  );
}

function PauseGlyph({size}: {size: number}) {
  return (
    <View style={{flexDirection: 'row'}}>
      <View style={{width: size * 0.18, height: size * 0.7, marginHorizontal: size * 0.1, borderRadius: 2, backgroundColor: '#FFFFFF'}} />
      <View style={{width: size * 0.18, height: size * 0.7, marginHorizontal: size * 0.1, borderRadius: 2, backgroundColor: '#FFFFFF'}} />
    </View>
  );
}

function SpeakerGlyph({muted}: {muted: boolean}) {
  return (
    <View style={styles.speaker}>
      <View style={styles.speakerBody} />
      <View style={styles.speakerCone} />
      {muted ? <View style={styles.speakerSlash} /> : <View style={styles.speakerWave} />}
    </View>
  );
}

function IconButton({
  label,
  onPress,
  children,
  style,
  testID,
}: {
  label: string;
  onPress: () => void;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  testID: string;
}) {
  return (
    <Pressable
      style={[styles.iconButton, style]}
      onPress={onPress}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityLabel={label}
      testID={testID}>
      {children}
    </Pressable>
  );
}

export function VideoScreen({onBack}: ScreenProps) {
  const videoRef = useRef<VideoRef>(null);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [rateIndex, setRateIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [progressWidth, setProgressWidth] = useState(0);
  const [volumeWidth, setVolumeWidth] = useState(0);

  // 全屏播放：进页面隐藏状态栏，离开时恢复
  useEffect(() => {
    StatusBar.setHidden(true, 'fade');
    return () => StatusBar.setHidden(false, 'fade');
  }, []);

  // 播放中一段时间没操作就收起控制浮层；暂停时常显
  useEffect(() => {
    if (!controlsVisible || paused) {
      return undefined;
    }
    const timer = setTimeout(() => setControlsVisible(false), AUTO_HIDE_MS);
    return () => clearTimeout(timer);
  }, [controlsVisible, paused]);

  const showControls = useCallback(() => setControlsVisible(true), []);
  const toggleControls = () => setControlsVisible(visible => !visible);
  const togglePlay = () => setPaused(current => !current);
  const seekBy = (delta: number) => {
    videoRef.current?.seek(Math.min(duration, Math.max(0, currentTime + delta)));
  };
  const seekToFraction = (fraction: number) => {
    videoRef.current?.seek(duration * fraction);
  };
  const toggleMute = () => {
    setMuted(current => !current);
    showControls();
  };
  const cycleRate = () => {
    setRateIndex(index => (index + 1) % RATES.length);
    showControls();
  };

  return (
    <Pressable
      style={styles.root}
      onPress={toggleControls}
      accessibilityLabel="播放器"
      testID="player">
      <Video
        ref={videoRef}
        source={{uri: VIDEO.url}}
        style={styles.video}
        resizeMode="contain"
        paused={paused}
        muted={muted}
        volume={volume}
        rate={RATES[rateIndex]}
        progressUpdateInterval={250}
        onLoad={data => {
          setDuration(data.duration);
          setCurrentTime(data.currentTime);
        }}
        onProgress={data => setCurrentTime(data.currentTime)}
        onEnd={() => {
          setPaused(true);
          setControlsVisible(true);
        }}
        onError={() => setFailed(true)}
      />

      {controlsVisible ? (
        <SafeAreaView style={styles.controls} pointerEvents="box-none" testID="player-controls">
          <View style={styles.topBar} pointerEvents="box-none">
            <IconButton label="返回" onPress={onBack} style={styles.backButton} testID="player-back">
              <View style={styles.backChevron} />
            </IconButton>
            <Text style={styles.title} numberOfLines={1}>
              {VIDEO.title} · {VIDEO.episode}
            </Text>
          </View>

          <IconButton
            label={paused ? '播放' : '暂停'}
            onPress={togglePlay}
            style={styles.centerButton}
            testID="player-center">
            {paused ? <PlayGlyph size={44} /> : <PauseGlyph size={44} />}
          </IconButton>

          <View style={styles.bottomBar}>
            <View style={styles.progressRow}>
              <Text style={styles.time}>{formatTime(currentTime)}</Text>
              <Slider
                value={duration > 0 ? currentTime / duration : 0}
                width={progressWidth}
                style={styles.progressSlider}
                onLayout={setProgressWidth}
                onChange={seekToFraction}
                accessibilityLabel="播放进度"
                testID="player-progress"
              />
              <Text style={styles.time}>{formatTime(duration)}</Text>
            </View>
            <View style={styles.controlRow}>
              <IconButton label={`快退 ${SEEK_STEP} 秒`} onPress={() => seekBy(-SEEK_STEP)} testID="player-rewind">
                <Text style={styles.stepText}>{`-${SEEK_STEP}`}</Text>
              </IconButton>
              <IconButton label={paused ? '播放' : '暂停'} onPress={togglePlay} testID="player-play">
                {paused ? <PlayGlyph size={22} /> : <PauseGlyph size={22} />}
              </IconButton>
              <IconButton label={`快进 ${SEEK_STEP} 秒`} onPress={() => seekBy(SEEK_STEP)} testID="player-forward">
                <Text style={styles.stepText}>{`+${SEEK_STEP}`}</Text>
              </IconButton>
              <View style={styles.spacer} />
              <IconButton label={`倍速 ${RATES[rateIndex]} 倍`} onPress={cycleRate} testID="player-rate">
                <Text style={styles.rateText}>{`${RATES[rateIndex]}x`}</Text>
              </IconButton>
              <IconButton
                label={muted || volume === 0 ? '取消静音' : '静音'}
                onPress={toggleMute}
                testID="player-mute">
                <SpeakerGlyph muted={muted || volume === 0} />
              </IconButton>
              <Slider
                value={muted ? 0 : volume}
                width={volumeWidth}
                onLayout={setVolumeWidth}
                onChange={fraction => {
                  setVolume(fraction);
                  setMuted(fraction === 0);
                  showControls();
                }}
                trackStyle={styles.volumeTrack}
                accessibilityLabel="音量"
                testID="player-volume"
              />
            </View>
          </View>
        </SafeAreaView>
      ) : null}

      {failed ? (
        <View style={styles.errorTip} testID="player-error">
          <Text style={styles.errorText}>视频加载失败，请检查网络</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const WHITE = 'rgba(255, 255, 255, 0.92)';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#000000',
  },
  video: {
    ...StyleSheet.absoluteFillObject,
  },
  controls: {
    ...StyleSheet.absoluteFillObject,
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    height: 72,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
  backButton: {
    marginRight: 8,
  },
  backChevron: {
    width: 16,
    height: 16,
    marginLeft: 4,
    borderLeftWidth: 2.5,
    borderBottomWidth: 2.5,
    borderColor: WHITE,
    transform: [{rotate: '45deg'}],
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    color: WHITE,
  },
  centerButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 76,
    height: 76,
    marginLeft: -38,
    marginTop: -38,
    borderRadius: 38,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  // 进度条吃掉两个时间标签之间的全部宽度
  progressSlider: {
    flex: 1,
  },
  time: {
    width: 52,
    fontSize: 13,
    fontVariant: ['tabular-nums'],
    color: WHITE,
  },
  controlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  spacer: {
    flex: 1,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: {
    fontSize: 13,
    fontWeight: '600',
    color: WHITE,
  },
  rateText: {
    fontSize: 14,
    fontWeight: '500',
    color: WHITE,
  },
  sliderHit: {
    height: 32,
    justifyContent: 'center',
  },
  sliderTrack: {
    height: 3,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  sliderFill: {
    height: 3,
    borderRadius: 2,
    backgroundColor: '#FFFFFF',
  },
  sliderKnob: {
    position: 'absolute',
    top: 11,
    width: 10,
    height: 10,
    marginLeft: -5,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
  },
  volumeTrack: {
    width: 96,
  },
  speaker: {
    width: 22,
    height: 20,
    justifyContent: 'center',
  },
  speakerBody: {
    position: 'absolute',
    left: 2,
    top: 6,
    width: 5,
    height: 8,
    backgroundColor: WHITE,
  },
  speakerCone: {
    position: 'absolute',
    left: 5,
    top: 2,
    width: 0,
    height: 0,
    borderTopWidth: 8,
    borderBottomWidth: 8,
    borderLeftWidth: 8,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: WHITE,
  },
  speakerWave: {
    position: 'absolute',
    right: 2,
    top: 5,
    width: 8,
    height: 10,
    borderRightWidth: 2,
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderColor: WHITE,
    borderRadius: 6,
  },
  speakerSlash: {
    position: 'absolute',
    left: 14,
    top: 9,
    width: 8,
    height: 2,
    backgroundColor: WHITE,
    transform: [{rotate: '-45deg'}],
  },
  errorTip: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  errorText: {
    fontSize: 14,
    color: WHITE,
  },
});
