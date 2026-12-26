import React from 'react';
import {StyleSheet, View} from 'react-native';
import type {CropKey, FilterKey} from '../types';

// 各种裁剪比例对应的画面宽高比（宽 / 高）
const ASPECT: Record<CropKey, number> = {
  free: 3 / 2,
  square: 1,
  classic: 4 / 3,
  wide: 16 / 9,
};

// 预览画面的长边
const BASE_SIZE = 264;

// 滤镜用一层带透明度的色块近似
const FILTER_TINT: Record<FilterKey, string | null> = {
  none: null,
  warm: 'rgba(255, 146, 0, 0.2)',
  cool: 'rgba(0, 132, 255, 0.2)',
  mono: 'rgba(96, 96, 96, 0.6)',
};

type PhotoCanvasProps = {
  filter: FilterKey;
  // −3 ～ +3，负数变暗、正数变亮
  brightness: number;
  crop: CropKey;
  // 0 / 90 / 180 / 270
  rotation: number;
};

// 自绘的“照片”：天空、太阳、楼群、草地和一棵树
export function PhotoCanvas({
  filter,
  brightness,
  crop,
  rotation,
}: PhotoCanvasProps) {
  const aspect = ASPECT[crop];
  const sideways = rotation % 180 !== 0;
  const photoWidth = BASE_SIZE;
  const photoHeight = BASE_SIZE / aspect;
  // 旋转 90° / 270° 时，外框的宽高和画面对调
  const frameWidth = sideways ? photoHeight : photoWidth;
  const frameHeight = sideways ? photoWidth : photoHeight;
  const lightening = brightness >= 0;

  return (
    <View style={[styles.frame, {width: frameWidth, height: frameHeight}]} testID="editor-canvas">
      <View
        style={[
          styles.photo,
          {width: photoWidth, height: photoHeight, transform: [{rotate: `${rotation}deg`}]},
        ]}>
        <View style={styles.sun} />
        <View style={styles.buildingFar} />
        <View style={styles.buildingTall} />
        <View style={styles.buildingLow} />
        <View style={styles.ground} />
        <View style={styles.treeTrunk} />
        <View style={styles.treeCrown} />
      </View>
      {FILTER_TINT[filter] ? (
        <View
          style={[StyleSheet.absoluteFill, {backgroundColor: FILTER_TINT[filter]}]}
          testID="editor-filter"
        />
      ) : null}
      <View
        style={[
          StyleSheet.absoluteFill,
          lightening ? styles.lighten : styles.darken,
          {opacity: Math.abs(brightness) * (lightening ? 0.14 : 0.18)},
        ]}
        testID="editor-brightness"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  photo: {
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#CFE8FF',
  },
  sun: {
    position: 'absolute',
    top: 14,
    right: 22,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFD666',
  },
  buildingFar: {
    position: 'absolute',
    left: 18,
    bottom: '30%',
    width: 46,
    height: '34%',
    backgroundColor: '#A9C4E4',
  },
  buildingTall: {
    position: 'absolute',
    left: 76,
    bottom: '30%',
    width: 58,
    height: '52%',
    backgroundColor: '#8FB0D6',
  },
  buildingLow: {
    position: 'absolute',
    left: 146,
    bottom: '30%',
    width: 64,
    height: '40%',
    backgroundColor: '#B7CDE8',
  },
  ground: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '30%',
    backgroundColor: '#A8D69A',
  },
  treeTrunk: {
    position: 'absolute',
    right: 34,
    bottom: '26%',
    width: 6,
    height: 26,
    backgroundColor: '#8D6E63',
  },
  treeCrown: {
    position: 'absolute',
    right: 22,
    bottom: '26%',
    marginBottom: 18,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#5FA463',
  },
  lighten: {
    backgroundColor: '#FFFFFF',
  },
  darken: {
    backgroundColor: '#000000',
  },
});
