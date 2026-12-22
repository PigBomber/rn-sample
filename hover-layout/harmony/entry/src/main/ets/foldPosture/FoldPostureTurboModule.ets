import { display, window } from '@kit.ArkUI';
import { UITurboModule, UITurboModuleContext } from '@rnoh/react-native-openharmony';
import { TM } from '@rnoh/react-native-openharmony/generated/ts';

/** RN 侧用 DeviceEventEmitter.addListener('foldChange') 接收，载荷与 getSnapshot() 同构 */
const EVENT_NAME = 'foldChange';

interface CreaseRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface FoldSnapshotPayload {
  supported: boolean;
  foldStatus: number;
  displayMode: number;
  posture: string;
  creaseRects: CreaseRect[];
  sequence: number;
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

/**
 * 折叠姿态模块：向 RN 提供折叠状态、显示模式和折痕矩形。
 *
 * - 折痕矩形从屏幕 px 换算成 vp，并减去窗口原点，坐标系是 RN 所在的应用窗口；
 * - 折叠、显示模式、窗口尺寸/状态、显示设备变化都重新发布同一份快照，不依赖事件顺序；
 * - 监听在模块创建时注册，销毁时用同一引用注销。
 */
export class FoldPostureTurboModule extends UITurboModule implements TM.FoldPosture.Spec {
  static readonly NAME = 'FoldPosture';

  private alive: boolean = true;
  private sequence: number = 0;
  private foldStatus: display.FoldStatus = display.FoldStatus.FOLD_STATUS_UNKNOWN;
  private displayMode: display.FoldDisplayMode = display.FoldDisplayMode.FOLD_DISPLAY_MODE_UNKNOWN;
  private rnWindow: window.Window | undefined = undefined;

  private readonly foldCallback = (status: display.FoldStatus): void => {
    this.foldStatus = status;
    this.publish();
  };
  private readonly modeCallback = (mode: display.FoldDisplayMode): void => {
    this.displayMode = mode;
    this.publish();
  };
  private readonly sizeCallback = (_size: window.Size): void => this.publish();
  private readonly statusCallback = (_status: window.WindowStatusType): void => this.publish();
  private readonly displayCallback = (_id: number): void => this.publish();

  constructor(ctx: UITurboModuleContext) {
    super(ctx);
    this.init();
  }

  getSnapshot(): Promise<FoldSnapshotPayload> {
    return Promise.resolve(this.buildSnapshot());
  }

  public __onDestroy__(): void {
    this.alive = false;
    try {
      display.off('foldStatusChange', this.foldCallback);
      display.off('foldDisplayModeChange', this.modeCallback);
      display.off('change', this.displayCallback);
    } catch (err) {
      console.warn(`FoldPosture: failed to remove display listeners`);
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
      this.displayMode = display.getFoldDisplayMode();
    }
    display.on('change', this.displayCallback);
    try {
      const win: window.Window = await this.ctx.rnInstance.getRNWindow();
      if (!this.alive) {
        return;
      }
      this.rnWindow = win;
      win.on('windowSizeChange', this.sizeCallback);
      win.on('windowStatusChange', this.statusCallback);
    } catch (err) {
      console.warn(`FoldPosture: failed to bind the RN window, crease rects stay empty`);
    }
  }

  private nextSequence(): number {
    this.sequence += 1;
    return this.sequence;
  }

  private buildSnapshot(): FoldSnapshotPayload {
    const snapshot: FoldSnapshotPayload = {
      supported: display.isFoldable(),
      foldStatus: this.foldStatus,
      displayMode: this.displayMode,
      posture: toPosture(this.foldStatus),
      creaseRects: this.buildCreaseRects(),
      sequence: this.nextSequence(),
    };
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
