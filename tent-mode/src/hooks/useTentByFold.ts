import {useWindowDimensions} from 'react-native';
import {FoldDisplayMode, useFoldSnapshot} from '../native/foldPosture';

// 读到了桥接的折叠状态和显示模式，但只按“合拢 + 显示在外屏 + 窗口是横向的”判定，不用 isTent
export function useTentByFold(): boolean {
  const {width, height} = useWindowDimensions();
  const snapshot = useFoldSnapshot();
  return snapshot.posture === 'folded' && snapshot.displayMode === FoldDisplayMode.MAIN && width > height;
}
