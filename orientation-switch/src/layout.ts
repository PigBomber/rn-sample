import {Dimensions} from 'react-native';

// 页面用到的窗口宽度，取应用启动时的值
const windowWidth = Dimensions.get('window').width;

// 图库一排放三张
export const TILES_PER_ROW = 3;

// 竖屏：三张方块平分屏宽
export const TILE_SIZE = windowWidth / TILES_PER_ROW;

// 横屏：左侧相册栏先占一列宽度，剩下的三张平分
export const ALBUM_PANEL_WIDTH = 160;
export const SIDE_TILE_SIZE = (windowWidth - ALBUM_PANEL_WIDTH) / TILES_PER_ROW;
