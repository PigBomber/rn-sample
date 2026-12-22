import {RNOHPackage} from '@rnoh/react-native-openharmony';
import type {
  RNPackageContext,
  UITurboModule,
  UITurboModuleContext,
} from '@rnoh/react-native-openharmony';
import { TM } from '@rnoh/react-native-openharmony/generated/ts';
import { FoldPostureTurboModule } from './FoldPostureTurboModule';

/**
 * 把折叠姿态模块注册进 RN 实例；需要在 PackageProvider.ets 的 getRNOHPackages 里实例化。
 */
export class FoldPosturePackage extends RNOHPackage {
  constructor(ctx: RNPackageContext) {
    super(ctx);
  }

  override getUITurboModuleFactoryByNameMap(): Map<
    string,
    (ctx: UITurboModuleContext) => UITurboModule | null
  > {
    return new Map<string, (ctx: UITurboModuleContext) => UITurboModule | null>([
      [TM.FoldPosture.NAME, (ctx: UITurboModuleContext): FoldPostureTurboModule => new FoldPostureTurboModule(ctx)],
    ]);
  }
}
