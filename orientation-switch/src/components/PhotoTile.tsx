import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {palette} from '../theme';
import type {Photo} from '../types';

type PhotoTileProps = {
  photo: Photo;
  // 方块的边长
  size: number;
  selecting: boolean;
  selected: boolean;
  onPress: (photo: Photo) => void;
};

// 自绘的“照片”：一块固定边长的色块，左下角是文件名，多选模式下右上角是勾选圈
export function PhotoTile({photo, size, selecting, selected, onPress}: PhotoTileProps) {
  const label = selecting
    ? selected
      ? `已选中 ${photo.label}`
      : `选择 ${photo.label}`
    : photo.label;

  return (
    <Pressable
      style={({pressed}) => [
        styles.tile,
        {width: size, height: size, backgroundColor: photo.color},
        pressed ? styles.pressed : null,
      ]}
      onPress={() => onPress(photo)}
      accessibilityRole={selecting ? 'checkbox' : 'imagebutton'}
      accessibilityLabel={label}
      accessibilityState={selecting ? {selected} : undefined}
      testID={`tile-${photo.id}`}>
      <View style={styles.sun} pointerEvents="none" />
      <View style={styles.hill} pointerEvents="none" />
      <Text style={styles.label} numberOfLines={1}>
        {photo.label}
      </Text>
      {selecting ? (
        <View
          style={[styles.check, selected ? styles.checkOn : null]}
          testID={`tile-${photo.id}-${selected ? 'checked' : 'check'}`}>
          {selected ? <Text style={styles.checkMark}>✓</Text> : null}
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    position: 'relative',
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.8,
  },
  sun: {
    position: 'absolute',
    top: '18%',
    right: '16%',
    width: '18%',
    aspectRatio: 1,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.55)',
  },
  hill: {
    position: 'absolute',
    left: '-10%',
    right: '-10%',
    bottom: 0,
    height: '42%',
    borderTopLeftRadius: 999,
    borderTopRightRadius: 999,
    backgroundColor: 'rgba(0, 0, 0, 0.12)',
  },
  label: {
    position: 'absolute',
    left: 8,
    bottom: 6,
    fontSize: 12,
    color: '#FFFFFF',
  },
  check: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkOn: {
    borderColor: palette.primary,
    backgroundColor: palette.primary,
  },
  checkMark: {
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
