import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

type IconTileProps = {
  glyph: string;
  color: string;
  // 图标的宽、高
  size: number;
  // 字形高度占图标高度的比例
  glyphRatio?: number;
  // 字形的颜色；彩色字形不受影响
  glyphColor?: string;
  testID?: string;
};

/** 圆角方块图标：宽、高都是 size，字形画在正中 */
export function IconTile({
  glyph,
  color,
  size,
  glyphRatio = 0.56,
  glyphColor,
  testID,
}: IconTileProps) {
  const glyphSize = size * glyphRatio;
  return (
    <View
      style={[
        styles.tile,
        {
          width: size,
          height: size,
          borderRadius: size * 0.28,
          backgroundColor: color,
        },
      ]}
      testID={testID}>
      <Text
        style={[styles.glyph, {fontSize: glyphSize, lineHeight: glyphSize, color: glyphColor}]}
        allowFontScaling={false}
        numberOfLines={1}>
        {glyph}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  glyph: {
    textAlign: 'center',
  },
});
