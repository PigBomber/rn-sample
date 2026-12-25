import React from 'react';
import {SafeAreaView, StyleSheet, useWindowDimensions} from 'react-native';
import {palette} from '../theme';
import {LandscapeGallery} from './LandscapeGallery';
import {PortraitGallery} from './PortraitGallery';

type GalleryScreenProps = {
  onBack: () => void;
};

export function GalleryScreen({onBack}: GalleryScreenProps) {
  const {width, height} = useWindowDimensions();

  // 横屏和竖屏是两套排法：竖屏时相册入口在顶部横排，横屏时挪到左侧竖排
  const landscape = width > height;

  return (
    <SafeAreaView style={styles.root} testID="gallery">
      {landscape ? (
        <LandscapeGallery onBack={onBack} />
      ) : (
        <PortraitGallery onBack={onBack} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
    // 横屏时 core SafeAreaView 把摄像头孔的避让区当成整高的左右 inset，页面会窄一截；显式写 0 让它通栏
    paddingLeft: 0,
    paddingRight: 0,
  },
});
