import {useWindowDimensions} from 'react-native';

export const palette = {
  page: '#F1F3F5',
  card: '#FFFFFF',
  bar: '#FFFFFF',
  primary: '#E84026',
  textPrimary: '#182431',
  textSecondary: '#8C9199',
  divider: '#E5E8EB',
  tint: '#FFECE8',
};

export const HEADER_HEIGHT = 56;

/** 设计稿基准宽度：字号、行高、间距都按「窗口宽度 ÷ 375」等比换算 */
export const DESIGN_WIDTH = 375;

export function useRem() {
  const {width} = useWindowDimensions();
  return width / DESIGN_WIDTH;
}
