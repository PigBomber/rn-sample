import {useEffect, useState} from 'react';
import {DeviceEventEmitter, EmitterSubscription} from 'react-native';
import NativeFoldPosture from './NativeFoldPosture';

export type FoldPosture = 'unknown' | 'folded' | 'expanded' | 'half-folded';

export type CreaseRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type Gravity = {
  x: number;
  y: number;
  z: number;
};

export type FoldSnapshot = {
  supported: boolean;
  foldStatus: number;
  displayMode: number;
  posture: FoldPosture;
  // vp，相对 RN 所在的应用窗口；页面内容区不从窗口原点开始时要再减去内容区的 onLayout 偏移
  creaseRects: CreaseRect[];
  sequence: number;
  gravity: Gravity;
  gravityReady: boolean;
  angles: number[];
  anglesKnown: boolean;
  physicalLandscape: boolean;
  creaseHorizontal: boolean;
  angleOk: boolean;
  isTent: boolean;
};

export const FOLD_CHANGE_EVENT = 'foldChange';

/** display.FoldDisplayMode */
export const FoldDisplayMode = {
  UNKNOWN: 0,
  FULL: 1,
  MAIN: 2,
  SUB: 3,
} as const;

/** window.Orientation 的枚举名，原样传给 getPreferredOrientation / setPreferredOrientation */
export const PreferredOrientation = {
  UNSPECIFIED: 'UNSPECIFIED',
  PORTRAIT: 'PORTRAIT',
  LANDSCAPE: 'LANDSCAPE',
  PORTRAIT_INVERTED: 'PORTRAIT_INVERTED',
  LANDSCAPE_INVERTED: 'LANDSCAPE_INVERTED',
  AUTO_ROTATION: 'AUTO_ROTATION',
  AUTO_ROTATION_PORTRAIT: 'AUTO_ROTATION_PORTRAIT',
  AUTO_ROTATION_LANDSCAPE: 'AUTO_ROTATION_LANDSCAPE',
  AUTO_ROTATION_RESTRICTED: 'AUTO_ROTATION_RESTRICTED',
  AUTO_ROTATION_PORTRAIT_RESTRICTED: 'AUTO_ROTATION_PORTRAIT_RESTRICTED',
  AUTO_ROTATION_LANDSCAPE_RESTRICTED: 'AUTO_ROTATION_LANDSCAPE_RESTRICTED',
  LOCKED: 'LOCKED',
  AUTO_ROTATION_UNSPECIFIED: 'AUTO_ROTATION_UNSPECIFIED',
  USER_ROTATION_PORTRAIT: 'USER_ROTATION_PORTRAIT',
  USER_ROTATION_LANDSCAPE: 'USER_ROTATION_LANDSCAPE',
} as const;

const POSTURES: FoldPosture[] = ['unknown', 'folded', 'expanded', 'half-folded'];

type RawSnapshot = Awaited<ReturnType<typeof NativeFoldPosture.getSnapshot>>;

function normalize(raw: RawSnapshot): FoldSnapshot {
  return {
    supported: raw.supported,
    foldStatus: raw.foldStatus,
    displayMode: raw.displayMode,
    posture: POSTURES.includes(raw.posture as FoldPosture)
      ? (raw.posture as FoldPosture)
      : 'unknown',
    creaseRects: Array.isArray(raw.creaseRects) ? raw.creaseRects : [],
    sequence: raw.sequence,
    gravity: raw.gravity ?? {x: 0, y: 0, z: 0},
    gravityReady: raw.gravityReady === true,
    angles: Array.isArray(raw.angles) ? raw.angles : [],
    anglesKnown: raw.anglesKnown === true,
    physicalLandscape: raw.physicalLandscape === true,
    creaseHorizontal: raw.creaseHorizontal === true,
    angleOk: raw.angleOk === true,
    isTent: raw.isTent === true,
  };
}

export function getFoldSnapshot(): Promise<FoldSnapshot> {
  return NativeFoldPosture.getSnapshot().then(normalize);
}

/** 读取 RN 所在窗口当前的方向策略 */
export function getPreferredOrientation(): Promise<string> {
  return NativeFoldPosture.getPreferredOrientation();
}

/** 设置 RN 所在窗口的方向策略；进入临时方向前先保存旧值，退出时原样恢复 */
export function setPreferredOrientation(orientation: string): Promise<void> {
  return NativeFoldPosture.setPreferredOrientation(orientation);
}

/**
 * 订阅折叠变化。事件名固定、由系统事件总线分发，多个订阅者互不影响。
 */
export function subscribeFoldChange(
  listener: (snapshot: FoldSnapshot) => void,
): () => void {
  const subscription: EmitterSubscription = DeviceEventEmitter.addListener(
    FOLD_CHANGE_EVENT,
    (raw: RawSnapshot) => listener(normalize(raw)),
  );
  return () => subscription.remove();
}

/**
 * 先订阅再取初始快照，两步之间发生的变化靠 sequence 收敛；返回的函数幂等。
 */
export function watchFoldSnapshot(
  onChange: (snapshot: FoldSnapshot) => void,
): () => void {
  let active = true;
  let lastSequence = -1;
  const accept = (raw: FoldSnapshot) => {
    if (!active || raw.sequence <= lastSequence) {
      return;
    }
    lastSequence = raw.sequence;
    onChange(raw);
  };
  const unsubscribe = subscribeFoldChange(accept);
  getFoldSnapshot().then(accept).catch(() => {});
  return () => {
    active = false;
    unsubscribe();
  };
}

export const EMPTY_FOLD_SNAPSHOT: FoldSnapshot = {
  supported: false,
  foldStatus: 0,
  displayMode: 0,
  posture: 'unknown',
  creaseRects: [],
  sequence: -1,
  gravity: {x: 0, y: 0, z: 0},
  gravityReady: false,
  angles: [],
  anglesKnown: false,
  physicalLandscape: false,
  creaseHorizontal: false,
  angleOk: false,
  isTent: false,
};

export function useFoldSnapshot(): FoldSnapshot {
  const [snapshot, setSnapshot] = useState<FoldSnapshot>(EMPTY_FOLD_SNAPSHOT);
  useEffect(() => watchFoldSnapshot(setSnapshot), []);
  return snapshot;
}
