import {useWindowDimensions} from 'react-native';

// 问题写法：页面没有任何折叠姿态来源，只按“窗口是横向的”猜帐篷态
export function useTentByWindow(): boolean {
  const {width, height} = useWindowDimensions();
  return width > height;
}
