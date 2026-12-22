import type {TurboModule} from 'react-native/Libraries/TurboModule/RCTExport';
import {TurboModuleRegistry} from 'react-native';

export type CreaseRectDto = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type GravityDto = {
  x: number;
  y: number;
  z: number;
};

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
    creaseRects: CreaseRectDto[];
    /** 单调递增，用于丢弃过期快照 */
    sequence: number;
    /** 最近一次重力采样；首个样本到达前 gravityReady 为 false */
    gravity: GravityDto;
    gravityReady: boolean;
    /** 最近一次 foldAngleChange 的角度；冷启动可能收不到事件，此时 anglesKnown 为 false */
    angles: number[];
    anglesKnown: boolean;
    /** 重力物理横放：水平模长超过阈值且 |gx| > |gy|×倍率，平放不算 */
    physicalLandscape: boolean;
    /** 当前显示设备原生坐标系下的折痕是横向条带 */
    creaseHorizontal: boolean;
    /** 角度落在窗口内；未收到角度事件时回退到折叠状态 */
    angleOk: boolean;
    /** 帐篷态：gravityReady + FOLDED + angleOk + 横放 + 横折痕 + 外屏 MAIN */
    isTent: boolean;
  }>;
  /** 返回 window.Orientation 的枚举名，如 'UNSPECIFIED' | 'AUTO_ROTATION' | 'PORTRAIT' | 'LANDSCAPE' */
  getPreferredOrientation(): Promise<string>;
  setPreferredOrientation(orientation: string): Promise<void>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('FoldPosture');
