import { display, window } from '@kit.ArkUI';
import { sensor } from '@kit.SensorServiceKit';
import { UITurboModule, UITurboModuleContext } from '@rnoh/react-native-openharmony';
import { TM } from '@rnoh/react-native-openharmony/generated/ts';

/** RN 侧用 DeviceEventEmitter.addListener('foldChange') 接收，载荷与 getSnapshot() 同构 */
const EVENT_NAME = 'foldChange';
/** 重力采样间隔（ns）：100ms，约 10Hz */
const GRAVITY_INTERVAL_NS: number = 100000000;

interface CreaseRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface GravityPayload {
  x: number;
  y: number;
  z: number;
}

interface FoldSnapshotPayload {
  supported: boolean;
  foldStatus: number;
  displayMode: number;
  posture: string;
  creaseRects: CreaseRect[];
  sequence: number;
  gravity: GravityPayload;
  gravityReady: boolean;
  angles: number[];
  anglesKnown: boolean;
  physicalLandscape: boolean;
  creaseHorizontal: boolean;
  angleOk: boolean;
  isTent: boolean;
}

/** 帐篷判定阈值：来自原生参考实现的实测起点，不同铰链阻尼和折轴数下按设备校准 */
interface TentConfig {
  /** 折叠角度窗口下限（度） */
  minAngle: number;
  /** 折叠角度窗口上限（度） */
  maxAngle: number;
  /** |gx| 超过 |gy| 该倍数才视为物理横放 */
  axisRatio: number;
  /** sqrt(gx²+gy²) 低于该值视为平放，平放不是帐篷 */
  minHorizontalMagnitude: number;
  /** 冷启动未收到角度事件时，用 FOLDED 折叠状态代替角度窗口 */
  allowFoldStatusAngleFallback: boolean;
}

const TENT_CONFIG: TentConfig = {
  minAngle: 15,
  maxAngle: 135,
  axisRatio: 1.15,
  minHorizontalMagnitude: 4.0,
  allowFoldStatusAngleFallback: true,
};

/** 帐篷判定用到的离散结果；原始数值不在这里 */
interface TentSignals {
  gravityReady: boolean;
  physicalLandscape: boolean;
  angleOk: boolean;
  creaseHorizontal: boolean;
  isTent: boolean;
}

/**
 * 双折轴设备有组合态：任一折轴处于半折就视为悬停，原始值仍通过 foldStatus 透传。
 */
function toPosture(status: display.FoldStatus): string {
  switch (status) {
    case display.FoldStatus.FOLD_STATUS_HALF_FOLDED:
    case display.FoldStatus.FOLD_STATUS_HALF_FOLDED_WITH_SECOND_EXPANDED:
    case display.FoldStatus.FOLD_STATUS_HALF_FOLDED_WITH_SECOND_HALF_FOLDED:
    case display.FoldStatus.FOLD_STATUS_EXPANDED_WITH_SECOND_HALF_FOLDED:
    case display.FoldStatus.FOLD_STATUS_FOLDED_WITH_SECOND_HALF_FOLDED:
      return 'half-folded';
    case display.FoldStatus.FOLD_STATUS_EXPANDED:
    case display.FoldStatus.FOLD_STATUS_EXPANDED_WITH_SECOND_EXPANDED:
    case display.FoldStatus.FOLD_STATUS_FOLDED_WITH_SECOND_EXPANDED:
      return 'expanded';
    case display.FoldStatus.FOLD_STATUS_FOLDED:
      return 'folded';
    default:
      return 'unknown';
  }
}

function signalKey(signals: TentSignals): string {
  return `${signals.gravityReady}|${signals.physicalLandscape}|${signals.angleOk}|${signals.creaseHorizontal}|${signals.isTent}`;
}

/** 枚举名来自 RN 侧的 PreferredOrientation 常量；无法识别的名字返回 undefined，不猜测 */
function toOrientation(name: string): window.Orientation | undefined {
  switch (name) {
    case 'UNSPECIFIED':
      return window.Orientation.UNSPECIFIED;
    case 'PORTRAIT':
      return window.Orientation.PORTRAIT;
    case 'LANDSCAPE':
      return window.Orientation.LANDSCAPE;
    case 'PORTRAIT_INVERTED':
      return window.Orientation.PORTRAIT_INVERTED;
    case 'LANDSCAPE_INVERTED':
      return window.Orientation.LANDSCAPE_INVERTED;
    case 'AUTO_ROTATION':
      return window.Orientation.AUTO_ROTATION;
    case 'AUTO_ROTATION_PORTRAIT':
      return window.Orientation.AUTO_ROTATION_PORTRAIT;
    case 'AUTO_ROTATION_LANDSCAPE':
      return window.Orientation.AUTO_ROTATION_LANDSCAPE;
    case 'AUTO_ROTATION_RESTRICTED':
      return window.Orientation.AUTO_ROTATION_RESTRICTED;
    case 'AUTO_ROTATION_PORTRAIT_RESTRICTED':
      return window.Orientation.AUTO_ROTATION_PORTRAIT_RESTRICTED;
    case 'AUTO_ROTATION_LANDSCAPE_RESTRICTED':
      return window.Orientation.AUTO_ROTATION_LANDSCAPE_RESTRICTED;
    case 'LOCKED':
      return window.Orientation.LOCKED;
    case 'AUTO_ROTATION_UNSPECIFIED':
      return window.Orientation.AUTO_ROTATION_UNSPECIFIED;
    case 'USER_ROTATION_PORTRAIT':
      return window.Orientation.USER_ROTATION_PORTRAIT;
    case 'USER_ROTATION_LANDSCAPE':
      return window.Orientation.USER_ROTATION_LANDSCAPE;
    case 'USER_ROTATION_PORTRAIT_INVERTED':
      return window.Orientation.USER_ROTATION_PORTRAIT_INVERTED;
    case 'USER_ROTATION_LANDSCAPE_INVERTED':
      return window.Orientation.USER_ROTATION_LANDSCAPE_INVERTED;
    case 'FOLLOW_DESKTOP':
      return window.Orientation.FOLLOW_DESKTOP;
    default:
      return undefined;
  }
}

function orientationName(value: window.Orientation): string {
  switch (value) {
    case window.Orientation.UNSPECIFIED:
      return 'UNSPECIFIED';
    case window.Orientation.PORTRAIT:
      return 'PORTRAIT';
    case window.Orientation.LANDSCAPE:
      return 'LANDSCAPE';
    case window.Orientation.PORTRAIT_INVERTED:
      return 'PORTRAIT_INVERTED';
    case window.Orientation.LANDSCAPE_INVERTED:
      return 'LANDSCAPE_INVERTED';
    case window.Orientation.AUTO_ROTATION:
      return 'AUTO_ROTATION';
    case window.Orientation.AUTO_ROTATION_PORTRAIT:
      return 'AUTO_ROTATION_PORTRAIT';
    case window.Orientation.AUTO_ROTATION_LANDSCAPE:
      return 'AUTO_ROTATION_LANDSCAPE';
    case window.Orientation.AUTO_ROTATION_RESTRICTED:
      return 'AUTO_ROTATION_RESTRICTED';
    case window.Orientation.AUTO_ROTATION_PORTRAIT_RESTRICTED:
      return 'AUTO_ROTATION_PORTRAIT_RESTRICTED';
    case window.Orientation.AUTO_ROTATION_LANDSCAPE_RESTRICTED:
      return 'AUTO_ROTATION_LANDSCAPE_RESTRICTED';
    case window.Orientation.LOCKED:
      return 'LOCKED';
    case window.Orientation.AUTO_ROTATION_UNSPECIFIED:
      return 'AUTO_ROTATION_UNSPECIFIED';
    case window.Orientation.USER_ROTATION_PORTRAIT:
      return 'USER_ROTATION_PORTRAIT';
    case window.Orientation.USER_ROTATION_LANDSCAPE:
      return 'USER_ROTATION_LANDSCAPE';
    case window.Orientation.USER_ROTATION_PORTRAIT_INVERTED:
      return 'USER_ROTATION_PORTRAIT_INVERTED';
    case window.Orientation.USER_ROTATION_LANDSCAPE_INVERTED:
      return 'USER_ROTATION_LANDSCAPE_INVERTED';
    case window.Orientation.FOLLOW_DESKTOP:
      return 'FOLLOW_DESKTOP';
    default:
      return 'UNKNOWN';
  }
}

/**
 * 折叠姿态模块：向 RN 提供折叠状态、显示模式、折痕矩形、帐篷态判定和窗口方向读写。
 *
 * - 折痕矩形从屏幕 px 换算成 vp，并减去窗口原点，坐标系是 RN 所在的应用窗口；
 * - 折叠、显示模式、窗口尺寸/状态、显示设备变化都重新发布同一份快照，不依赖事件顺序；
 * - 帐篷态没有系统枚举，在这里按 FOLDED + 外屏 MAIN + 重力物理横放 + 横折痕 +（事件可用时的）角度窗口组合判定；
 *   重力约 10Hz 持续回调，只在离散判定变化时才向 RN 发事件；
 * - 监听在模块创建时注册，销毁时用同一引用注销。
 */
export class FoldPostureTurboModule extends UITurboModule implements TM.FoldPosture.Spec {
  static readonly NAME = 'FoldPosture';

  private alive: boolean = true;
  private sequence: number = 0;
  private foldStatus: display.FoldStatus = display.FoldStatus.FOLD_STATUS_UNKNOWN;
  private displayMode: display.FoldDisplayMode = display.FoldDisplayMode.FOLD_DISPLAY_MODE_UNKNOWN;
  private rnWindow: window.Window | undefined = undefined;
  private gravityX: number = 0;
  private gravityY: number = 0;
  private gravityZ: number = 0;
  private gravitySamples: number = 0;
  private foldAngles: number[] = [];
  private anglesKnown: boolean = false;
  private creaseHorizontal: boolean = false;
  private lastSignalKey: string = '';

  private readonly foldCallback = (status: display.FoldStatus): void => {
    this.foldStatus = status;
    this.refreshCreaseAxis();
    this.publish();
  };
  private readonly modeCallback = (mode: display.FoldDisplayMode): void => {
    this.displayMode = mode;
    this.refreshCreaseAxis();
    this.publish();
  };
  private readonly sizeCallback = (_size: window.Size): void => this.publish();
  private readonly statusCallback = (_status: window.WindowStatusType): void => this.publish();
  private readonly displayCallback = (_id: number): void => {
    this.refreshCreaseAxis();
    this.publish();
  };
  private readonly angleCallback = (angles: Array<number>): void => {
    this.foldAngles = angles.slice();
    this.anglesKnown = true;
    this.evaluateTent();
  };
  private readonly gravityCallback = (data: sensor.GravityResponse): void => {
    this.gravityX = data.x;
    this.gravityY = data.y;
    this.gravityZ = data.z;
    this.gravitySamples += 1;
    this.evaluateTent();
  };

  constructor(ctx: UITurboModuleContext) {
    super(ctx);
    this.init();
  }

  getSnapshot(): Promise<FoldSnapshotPayload> {
    return Promise.resolve(this.buildSnapshot());
  }

  getPreferredOrientation(): Promise<string> {
    const win = this.rnWindow;
    if (!win) {
      return Promise.reject(new Error('FoldPosture: RN window is not attached'));
    }
    return Promise.resolve(orientationName(win.getPreferredOrientation()));
  }

  async setPreferredOrientation(name: string): Promise<void> {
    const win = this.rnWindow;
    const orientation: window.Orientation | undefined = toOrientation(name);
    if (!win || orientation === undefined) {
      throw new Error(`FoldPosture: cannot apply orientation ${name}`);
    }
    await win.setPreferredOrientation(orientation);
  }

  public __onDestroy__(): void {
    this.alive = false;
    try {
      display.off('foldStatusChange', this.foldCallback);
      display.off('foldDisplayModeChange', this.modeCallback);
      display.off('foldAngleChange', this.angleCallback);
      display.off('change', this.displayCallback);
    } catch (err) {
      console.warn(`FoldPosture: failed to remove display listeners`);
    }
    try {
      sensor.off(sensor.SensorId.GRAVITY, this.gravityCallback);
    } catch (err) {
      console.warn(`FoldPosture: failed to remove the gravity listener`);
    }
    const win = this.rnWindow;
    this.rnWindow = undefined;
    if (win) {
      try {
        win.off('windowSizeChange', this.sizeCallback);
        win.off('windowStatusChange', this.statusCallback);
      } catch (err) {
        console.warn(`FoldPosture: failed to remove window listeners`);
      }
    }
  }

  private async init(): Promise<void> {
    if (display.isFoldable()) {
      display.on('foldStatusChange', this.foldCallback);
      display.on('foldDisplayModeChange', this.modeCallback);
      this.foldStatus = display.getFoldStatus();
      try {
        display.on('foldAngleChange', this.angleCallback);
      } catch (err) {
        console.warn(`FoldPosture: foldAngleChange unavailable, angles stay unknown`);
      }
      try {
        this.displayMode = display.getFoldDisplayMode();
      } catch (err) {
        console.warn(`FoldPosture: failed to read the fold display mode`);
      }
    }
    display.on('change', this.displayCallback);
    try {
      sensor.on(sensor.SensorId.GRAVITY, this.gravityCallback, { interval: GRAVITY_INTERVAL_NS });
    } catch (err) {
      console.warn(`FoldPosture: gravity sensor unavailable, tent mode stays false`);
    }
    try {
      const win: window.Window = await this.ctx.rnInstance.getRNWindow();
      if (!this.alive) {
        return;
      }
      this.rnWindow = win;
      win.on('windowSizeChange', this.sizeCallback);
      win.on('windowStatusChange', this.statusCallback);
      this.refreshCreaseAxis();
      this.publish();
    } catch (err) {
      console.warn(`FoldPosture: failed to bind the RN window, crease rects stay empty`);
    }
  }

  private nextSequence(): number {
    this.sequence += 1;
    return this.sequence;
  }

  /**
   * 帐篷严格限定为合拢态外屏：悬停（HALF_FOLDED）的角度也可能落在角度窗口内，这里用 FOLDED 门槛把它排除。
   */
  private buildTentSignals(): TentSignals {
    const cfg: TentConfig = TENT_CONFIG;
    const gravityReady: boolean = this.gravitySamples > 0;
    const horizontalMagnitude: number =
      Math.sqrt(this.gravityX * this.gravityX + this.gravityY * this.gravityY);
    const physicalLandscape: boolean = horizontalMagnitude > cfg.minHorizontalMagnitude &&
      Math.abs(this.gravityX) > Math.abs(this.gravityY) * cfg.axisRatio;
    let angleOk: boolean = false;
    if (this.anglesKnown) {
      angleOk = this.foldAngles.some((angle: number): boolean =>
        angle >= cfg.minAngle && angle <= cfg.maxAngle);
    } else {
      angleOk = cfg.allowFoldStatusAngleFallback &&
        this.foldStatus === display.FoldStatus.FOLD_STATUS_FOLDED;
    }
    const isTent: boolean = gravityReady && physicalLandscape && angleOk && this.creaseHorizontal &&
      this.foldStatus === display.FoldStatus.FOLD_STATUS_FOLDED &&
      this.displayMode === display.FoldDisplayMode.FOLD_DISPLAY_MODE_MAIN;
    const signals: TentSignals = {
      gravityReady: gravityReady,
      physicalLandscape: physicalLandscape,
      angleOk: angleOk,
      creaseHorizontal: this.creaseHorizontal,
      isTent: isTent,
    };
    return signals;
  }

  /** 重力约 10Hz 持续回调，只在离散判定变化时才向 RN 发事件 */
  private evaluateTent(): void {
    if (!this.alive) {
      return;
    }
    const key: string = signalKey(this.buildTentSignals());
    if (key === this.lastSignalKey) {
      return;
    }
    this.publish();
  }

  private buildSnapshot(): FoldSnapshotPayload {
    const signals: TentSignals = this.buildTentSignals();
    const snapshot: FoldSnapshotPayload = {
      supported: display.isFoldable(),
      foldStatus: this.foldStatus,
      displayMode: this.displayMode,
      posture: toPosture(this.foldStatus),
      creaseRects: this.buildCreaseRects(),
      sequence: this.nextSequence(),
      gravity: { x: this.gravityX, y: this.gravityY, z: this.gravityZ },
      gravityReady: signals.gravityReady,
      angles: this.foldAngles.slice(),
      anglesKnown: this.anglesKnown,
      physicalLandscape: signals.physicalLandscape,
      creaseHorizontal: signals.creaseHorizontal,
      angleOk: signals.angleOk,
      isTent: signals.isTent,
    };
    this.lastSignalKey = signalKey(signals);
    return snapshot;
  }

  private publish(): void {
    if (!this.alive) {
      return;
    }
    this.ctx.rnInstance.emitDeviceEvent(EVENT_NAME, this.buildSnapshot());
  }

  private px2vp(px: number): number {
    const uiContext = this.ctx.getUIContext();
    return uiContext ? uiContext.px2vp(px) : px / display.getDefaultDisplaySync().densityPixels;
  }

  /**
   * 折痕轴向按显示设备的原生坐标判断：矩形 width > height 才是横向条带，与窗口旋转无关；读不到时为 false。
   * 合拢态实时折痕可能为空（Pura X Max 实测），这时回退到 getCurrentFoldCreaseRegion 的矩形。
   */
  private refreshCreaseAxis(): void {
    this.creaseHorizontal = false;
    if (!display.isFoldable()) {
      return;
    }
    const win = this.rnWindow;
    if (win) {
      try {
        const properties: window.WindowProperties = win.getWindowProperties();
        const currentDisplay: display.Display = properties.displayId === undefined ?
          display.getDefaultDisplaySync() : display.getDisplayByIdSync(properties.displayId);
        const live: display.FoldCreaseRegion = currentDisplay.getLiveCreaseRegion();
        if (live && live.creaseRects && this.hasHorizontalRect(live.creaseRects)) {
          this.creaseHorizontal = true;
          return;
        }
      } catch (err) {
        console.warn(`FoldPosture: failed to read the live crease region`);
      }
    }
    try {
      const current: display.FoldCreaseRegion = display.getCurrentFoldCreaseRegion();
      if (current && current.creaseRects && this.hasHorizontalRect(current.creaseRects)) {
        this.creaseHorizontal = true;
      }
    } catch (err) {
      console.warn(`FoldPosture: failed to read the current crease region`);
    }
  }

  private hasHorizontalRect(rects: Array<display.Rect>): boolean {
    for (const rect of rects) {
      if (rect.width > rect.height) {
        return true;
      }
    }
    return false;
  }

  /**
   * 只保留：属于当前显示设备、数值有限、宽高大于 0 的折痕；读不到时返回空数组而不是猜测位置。
   */
  private buildCreaseRects(): CreaseRect[] {
    const win = this.rnWindow;
    const rects: CreaseRect[] = [];
    if (!win || !display.isFoldable()) {
      return rects;
    }
    try {
      const properties: window.WindowProperties = win.getWindowProperties();
      const currentDisplay: display.Display = properties.displayId === undefined ?
        display.getDefaultDisplaySync() : display.getDisplayByIdSync(properties.displayId);
      const region: display.FoldCreaseRegion = currentDisplay.getLiveCreaseRegion();
      if (!region || region.displayId !== currentDisplay.id || !region.creaseRects) {
        return rects;
      }
      for (const rect of region.creaseRects) {
        const values: number[] = [rect.left, rect.top, rect.width, rect.height];
        if (values.some((value: number): boolean => !Number.isFinite(value)) ||
          rect.width <= 0 || rect.height <= 0) {
          continue;
        }
        const converted: CreaseRect = {
          x: this.px2vp(rect.left - properties.windowRect.left),
          y: this.px2vp(rect.top - properties.windowRect.top),
          width: this.px2vp(rect.width),
          height: this.px2vp(rect.height),
        };
        rects.push(converted);
      }
    } catch (err) {
      console.warn(`FoldPosture: failed to read the live crease region`);
    }
    return rects;
  }
}
