# RN 折痕避让 Demo（问题态）

用于验证 `harmonyos-rn-multi` skill 的「折痕避让」场景（对应《折叠屏应用 UX 体验标准》4.1.4 折痕避让）：折叠屏半折（悬停）时，收付款码页的二维码压在折痕区域上，需要依据 skill 修好。
本工程是**问题态基线**，不要把它当成正确写法的参考。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-harmony@0.82.36`
- 标题栏、二维码都是 RN core 自绘，没有第三方 UI 库
- bundleName：`com.example.creaseavoidance`，应用名：折痕避让Demo
- 工程内置一个**折叠姿态 TurboModule**（见下文），页面通过它拿到折叠状态和折痕矩形

## 目录结构

```
crease-avoidance/
├── App.tsx                      # 入口：直接渲染收付款码页，没有首页
├── index.js                     # AppRegistry.registerComponent('CreaseAvoidance')
├── package.json                 # harmony.codegenConfig 指向 src/native/foldPosture
├── src/
│   ├── data.ts                  # 静态演示数据（付款码、二维码模块图）
│   ├── native/foldPosture/      # 【公共模块·JS 侧】折叠姿态 TurboModule 的 Spec、封装和 hook
│   ├── screens/
│   │   └── CodeScreen.tsx       # 场景：收付款码（二维码卡片 + 两个按钮 + 选项行）
│   └── components/Header.tsx    # 标题栏
├── harmony/
│   ├── entry/src/main/ets/foldPosture/   # 【公共模块·ArkTS 侧】TurboModule 实现与 Package
│   ├── entry/src/main/ets/PackageProvider.ets  # 把 FoldPosturePackage 加进 RN 实例
│   └── …                                 # RNOH 宿主工程
└── scripts/build.sh             # 命令行构建：bundle → ohpm install → assembleHap
```

## 基线与修改对比

本工程位于 git 仓库 `PigBomber/rn-sample` 的 `crease-avoidance/` 目录，`main` 分支保存问题态基线。适配时从 `main` 新建分支再修改，用 `git diff main` 查看修改点。

含签名信息的 `harmony/build-profile.json5`、依赖目录、构建产物和生成的 bundle 都已在 `.gitignore` 中忽略，不要提交。

## 构建、签名与运行

前置：Node ≥ 20、DevEco Studio（本工程用 26.0.0 / API 26 构建）。

```bash
npm install            # 已配置项目级 .npmrc，走华为云镜像
scripts/build.sh       # 生成 bundle、ohpm install、构建 debug HAP
```

构建的 PreBuild 阶段会自动执行 RNOH 的 `link-harmony` 和 Codegen，重新生成 `RNOHPackagesFactory.ets` / `RNOHPackagesFactory.h` / `autolinking.cmake` / `oh-package.json5`，这几个文件不要手改。

改了 `src/native/foldPosture/NativeFoldPosture.ts` 的接口或 `harmony/` 下的任何文件后，必须重新执行 `scripts/build.sh` 并重新安装；只改页面 JS 时用 Metro 即可。

真机需要签名，签名只能由开发者在 DevEco Studio 里完成一次：

1. 用 DevEco Studio 打开 `harmony/` 目录，等待同步完成。
2. `File > Project Structure > Signing Configs`，勾选 `Support HarmonyOS` 和 `Automatically generate signature`，登录后点 OK。
   签名信息会写进 `harmony/build-profile.json5`。
3. 之后可以直接在 DevEco 里 Run，也可以命令行 `scripts/build.sh` 后用 hdc 安装：

```bash
hdc install harmony/entry/build/default/outputs/default/entry-default-signed.hap
hdc shell aa start -a EntryAbility -b com.example.creaseavoidance
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。

Metro 端口固定为 **8087**（`Index.ets` 和 `entry/hvigorfile.ts` 两处一致，和其它 demo 错开）：

```bash
npm start -- --port 8087
hdc rport tcp:8087 tcp:8087
hdc shell aa force-stop com.example.creaseavoidance && hdc shell aa start -a EntryAbility -b com.example.creaseavoidance
```

## 内置的折叠姿态模块（公共）

`src/native/foldPosture/` 和 `harmony/entry/src/main/ets/foldPosture/` 是一对自包含目录，不含页面逻辑，可以整体拷到别的工程复用（另需在 `package.json` 加 `harmony.codegenConfig`、在 `PackageProvider.ets` 注册 `FoldPosturePackage`，并在 `module.json5` 声明 `ohos.permission.ACCELEROMETER`）。

RNOH 0.82.36 和 RN core 都没有折叠状态、折痕、窗口方向的 API，这个模块是页面感知折叠姿态的唯一来源。它监听 `display.on('foldStatusChange')`、`foldDisplayModeChange`、`display.on('change')` 和窗口的 `windowSizeChange` / `windowStatusChange`，任何一种变化都重新发布同一份快照。

JS 侧（`src/native/foldPosture/index.ts`）：

```ts
type FoldPosture = 'unknown' | 'folded' | 'expanded' | 'half-folded';

type FoldSnapshot = {
  supported: boolean;     // display.isFoldable()
  foldStatus: number;     // 原始 display.FoldStatus，双折轴设备是组合值（如 13 = 半折 + 第二轴展开）
  displayMode: number;    // 原始 display.FoldDisplayMode：1 全屏、2 主屏、3 副屏
  posture: FoldPosture;   // 归一后的姿态；任一折轴半折都记为 half-folded
  creaseRects: CreaseRect[]; // 折痕矩形，单位 vp，坐标相对 RN 所在的应用窗口
  sequence: number;       // 单调递增
  // 以下字段供帐篷态判定使用：gravity、gravityReady、angles、anglesKnown、
  // physicalLandscape、creaseHorizontal、angleOk、isTent
};

useFoldSnapshot(): FoldSnapshot                         // hook
watchFoldSnapshot(onChange): () => void                // 先订阅再取初始快照，返回的取消函数幂等
subscribeFoldChange(listener): () => void              // 只订阅事件（foldChange）
getFoldSnapshot(): Promise<FoldSnapshot>               // 只取一次快照
getPreferredOrientation() / setPreferredOrientation()  // 窗口方向策略读写
```

ArkTS 侧（`FoldPostureTurboModule.ets`）：

- 模块名 `FoldPosture`，方法 `getSnapshot()`；变化通过 `RCTDeviceEventEmitter` 的 `foldChange` 事件推送，载荷与 `getSnapshot()` 同构。
- 折痕来自 `Display.getLiveCreaseRegion()`（API 20+）：减去窗口原点、`px2vp` 后输出；只保留属于当前显示设备、数值有限且宽高大于 0 的矩形，读不到时返回空数组。
- 监听在模块创建时注册，`__onDestroy__` 用同一引用注销。
- 快照的坐标系是应用窗口；页面内容区不从窗口原点开始时，由页面自己减去内容区的 `onLayout` 偏移。

## 场景：收付款码（`src/screens/CodeScreen.tsx`）

页面根是 `SafeAreaView`，标题栏「收付款码」没有返回键。中间是一张居中的卡片（标题、220vp 的二维码、码号、更新说明），卡片下面一行两个按钮（设置金额、刷新二维码），再往下是两行选项（优先支付方式、付款码类型）。整组内容在剩余空间里垂直居中。页面没有读取折叠姿态。

**现象**（半折悬停竖放时）：

- 折痕横穿二维码下部，二维码有相当一部分落在折痕上。

## 场景范围

对应《折叠屏应用 UX 体验标准》4.1.4：**悬停态**下，上半屏内容由折痕中线向上避让 16vp（3 毫米）、下半屏内容由折痕中线向下避让 40vp（7 毫米）。

验收只看悬停态。展开平放时折痕同样在屏幕中间，这个页面在展开态下仍会压在折痕上，这一项目前不在场景范围内，不算未修好。

## 验收标准

- [ ] 悬停与否只来自折叠姿态模块的 `posture`，不按窗口宽高、宽高比或机型判断；展开态和半折态窗口同宽时表现不同。
- [ ] 分区位置来自 `creaseRects`（减去内容区偏移后的折痕上下边界），不按 50% 或窗口中线；折痕横跨内容区且上下都有可用高度时才上下分区，否则保持普通布局。
- [ ] 折痕中线指折痕矩形的中心线：上半屏内容底边 ≤ 中线 − 16vp，下半屏内容顶边 ≥ 中线 + 40vp，并且两边都不进入折痕带；折痕带本身留空，不放控件、不做热区。折痕带比保护间距宽时不重复叠加，不出现过大空白。
- [ ] 悬停时二维码完整在上半屏、不跨折痕；按钮和选项行在下半屏的可用区域内，底部止于导航指示条之上，都可以点。
- [ ] 进出悬停、旋转、折展时页面状态保持，二维码不因两套条件分支被重建。
- [ ] 分区随折展、旋转、窗口尺寸变化重新计算，不只在折叠事件里算一次；离开页面后监听释放。
- [ ] 非折叠设备、展开态、折叠态、平板、分屏下页面与现在一致，无退化；半折横放（竖向折痕）时保持普通布局。

建议在折叠屏上按「展开 → 半折悬停竖放 → 展开 → 折叠 → 分屏」逐项勾选。

## 给适配模型的任务书

> 你是 React Native for OpenHarmony 的一多适配工程师。工程位于本目录，请依据 `harmonyos-rn-multi` skill 把收付款码页的折痕避让适配好，达到「验收标准」的全部条目。
>
> - 按 skill 的流程先判定输入模式、锁定版本，再定位首个错误点。
> - 不升级 RN / RNOH 版本，不引入新的第三方依赖。折叠姿态模块（`src/native/foldPosture/` 与 `harmony/entry/src/main/ets/foldPosture/`）是公共基础设施，除非 skill 判定其契约本身有缺陷，否则不要改动。
> - 阈值、时长、尺寸等数值来自本 README、现有代码常量或 skill 引用的设计标准，不要自己发明平台规范。
> - 交付时说明首个错误链路和修改文件，并逐条报告验收结果；没有真机证据的条目标记 `not_verified`。

## 说明

- 基线已装到 HUAWEI Pura X Max（HarmonyOS 7.0 / API 26）核对，展开竖屏下的实测：折痕带 434.2～505.5vp（横贯整宽），二维码 274.9～494.9vp，被折痕带切过下部；按钮行 593～637vp、选项行 760～888vp 在折痕下方。半折竖放与展开竖屏窗口同宽同高、折痕位置相同。
- 二维码是真实可扫的（内容是华为开发者网站地址），用 View 按模块画出来，没有用图片或第三方库。
- 实测中出现过一次：设备横屏启动再转回竖屏后，页面整体变窄、内容不在屏幕里居中。那是 RNOH `SafeAreaView` 转屏后多出一个右内边距造成的（竖屏冷启动正常，重启 App 即恢复），和折痕无关。
- `harmony/build-profile.json5` 含签名信息，已被 `harmony/.gitignore` 忽略；模板见 `harmony/build-profile.template.json5`。
