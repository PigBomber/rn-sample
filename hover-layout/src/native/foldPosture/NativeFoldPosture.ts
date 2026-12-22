import type {TurboModule} from 'react-native/Libraries/TurboModule/RCTExport';
import {TurboModuleRegistry} from 'react-native';

/**
 * 折叠姿态 TurboModule（ArkTS 实现在 harmony/entry/src/main/ets/foldPosture/）。
 *
 * 变化通过 RCTDeviceEventEmitter 的 `foldChange` 事件推送，载荷与 getSnapshot() 同构。
 */
export interface Spec extends TurboModule {
  getSnapshot(): Promise<{
    /** 是否折叠屏 */
    supported: boolean;
    /** 原始 display.FoldStatus；双折轴设备会是组合值（如 13 = 半折 + 第二轴展开） */
    foldStatus: number;
    /** 原始 display.FoldDisplayMode */
    displayMode: number;
    /** 归一后的姿态：unknown | folded | expanded | half-folded */
    posture: string;
    /** 折痕矩形，单位 vp，坐标系为 RN 所在的应用窗口 */
    creaseRects: {x: number; y: number; width: number; height: number}[];
    /** 单调递增，用于丢弃过期快照 */
    sequence: number;
  }>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('FoldPosture');
