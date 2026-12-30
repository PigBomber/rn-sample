import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {HEADER_HEIGHT, palette} from '../theme';

type HeaderProps = {
  title: string;
  onBack?: () => void;
  titleColor?: string;
  barColor?: string;
  actionColor?: string;
  right?: React.ReactNode;
  testID?: string;
};

export function Header({
  title,
  onBack,
  titleColor = palette.textPrimary,
  barColor = palette.bar,
  actionColor = palette.primary,
  right,
  testID,
}: HeaderProps) {
  return (
    <View style={[styles.bar, {backgroundColor: barColor}]} testID={testID}>
      <View style={styles.side}>
        {onBack ? (
          <Pressable
            style={styles.back}
            hitSlop={8}
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="返回"
            testID={testID ? `${testID}-back` : 'header-back'}>
            <Text style={[styles.backGlyph, {color: actionColor}]} allowFontScaling={false}>
              ‹
            </Text>
            <Text style={[styles.backText, {color: actionColor}]}>返回</Text>
          </Pressable>
        ) : null}
      </View>
      <Text style={[styles.title, {color: titleColor}]} numberOfLines={1}>
        {title}
      </Text>
      <View style={[styles.side, styles.sideRight]}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: HEADER_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    overflow: 'hidden',
  },
  side: {
    minWidth: 76,
    flexDirection: 'row',
    alignItems: 'center',
  },
  sideRight: {
    justifyContent: 'flex-end',
  },
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  backGlyph: {
    fontSize: 26,
    lineHeight: 28,
    marginRight: 2,
  },
  backText: {
    fontSize: 15,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '600',
  },
});
