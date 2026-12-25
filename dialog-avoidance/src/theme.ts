import type {ImageStyle} from 'react-native';

export const palette = {
  page: '#F3F5F9',
  card: '#FFFFFF',
  primary: '#CF0A2C',
  accent: '#D20A2C',
  price: '#FF5000',
  textPrimary: '#1A1A1A',
  textDefault: '#182431',
  textSecondary: '#8A9099',
  textTertiary: '#9AA0AA',
  textQuaternary: '#B0B6C0',
  textPlaceholder: '#C2C8D1',
  textPlaceholderSub: '#D5D9E0',
  tabInactive: '#98A1AD',
  searchBackground: '#EEF1F6',
  imageBackground: '#F7F8FA',
};

export const TAB_BAR_HEIGHT = 58;
export const BANNER_AUTOPLAY_MS = 10000;

// 铺满父框的 Image 用这个，不要用 StyleSheet.absoluteFill。
// Image 会把静态资源自带的宽高排在 props.style 前面合并进样式，props.style 只能盖掉同名的 width / height；
// 只写四边时图片按资源尺寸贴左上角渲染，不会铺满父框（2026-12-25 真机：2×128 的渐变条缩成了 banner 左上角 2vp 宽的一条）
export const IMAGE_FILL: ImageStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  width: '100%',
  height: '100%',
};
