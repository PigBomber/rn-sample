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

export type FoldSnapshot = {
  supported: boolean;
  foldStatus: number;
  displayMode: number;
  posture: FoldPosture;
  // vp，相对 RN 所在的应用窗口；页面内容区不从窗口原点开始时要再减去内容区的 onLayout 偏移
  creaseRects: CreaseRect[];
  sequence: number;
};

export const FOLD_CHANGE_EVENT = 'foldChange';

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
  };
}

export function getFoldSnapshot(): Promise<FoldSnapshot> {
  return NativeFoldPosture.getSnapshot().then(normalize);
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
};

export function useFoldSnapshot(): FoldSnapshot {
  const [snapshot, setSnapshot] = useState<FoldSnapshot>(EMPTY_FOLD_SNAPSHOT);
  useEffect(() => watchFoldSnapshot(setSnapshot), []);
  return snapshot;
}
