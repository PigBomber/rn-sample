import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {palette} from '../theme';

type HeroBannerProps = {
  onPress: () => void;
};

export function HeroBanner({onPress}: HeroBannerProps) {
  return (
    <Pressable
      style={styles.hero}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="本周精选"
      testID="news-hero">
      <View style={styles.glow} />
      <View style={styles.sun} />
      <View style={styles.scrim} />
      <View style={styles.text}>
        <Text style={styles.title} numberOfLines={2} testID="news-hero-title">
          本周精选 · 城市夜跑路线
        </Text>
        <Text style={styles.subtitle} numberOfLines={1} testID="news-hero-subtitle">
          沿着江边跑过 8 座桥，感受夏夜的风
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  hero: {
    height: 176,
    marginTop: 12,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: palette.heroBg,
    padding: 16,
    justifyContent: 'flex-end',
  },
  glow: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    right: -40,
    top: -64,
    backgroundColor: palette.heroGlow,
  },
  sun: {
    position: 'absolute',
    width: 84,
    height: 84,
    borderRadius: 42,
    right: 40,
    top: 24,
    backgroundColor: palette.heroSun,
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.58)',
  },
  text: {
    maxWidth: '100%',
  },
  title: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    color: palette.heroTitle,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
    color: palette.heroSubtitle,
  },
});
