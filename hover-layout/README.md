# RN 悬停适配 Demo（问题态）

用于验证 `harmonyos-rn-multi` skill 的「悬停态」场景：两个页面在折叠屏半折（悬停）时布局不正确，需要依据 skill 修好。
本工程是**问题态基线**，不要把它当成正确写法的参考。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-harmony@0.82.36`
- 视频播放用 `@react-native-ohos/react-native-video@6.15.1`（RNOH 官方适配版，npm dist-tag `rnoh0.82`）；标题栏、地图、路线面板、播放器控制层全部是 RN core 自绘
- bundleName：`com.example.hoverlayout`，应用名：悬停适配Demo
- 工程内置一个**折叠姿态 TurboModule**（见下文），页面通过它拿到折叠状态和折痕位置

## 目录结构

```
hover-layout/
├── App.tsx                      # 入口；用 state 在入口页和两个场景页之间切换
├── index.js                     # AppRegistry.registerComponent('HoverLayout')
├── package.json                 # harmony.codegenConfig 指向 src/native/foldPosture
├── src/
│   ├── data.ts                  # 静态演示数据（片源地址、路线）
│   ├── native/foldPosture/      # 【公共模块·JS 侧】折叠姿态 TurboModule 的 Spec、封装和 hook
│   ├── screens/
│   │   ├── HomeScreen.tsx       # 入口页：两个场景入口
│   │   ├── VideoScreen.tsx      # 场景 1：全屏视频播放（react-native-video + 自绘控制浮层）
│   │   └── TripScreen.tsx       # 场景 2：出行（地图 + 路线面板）
│   └── types.ts
├── harmony/
│   ├── entry/src/main/ets/foldPosture/   # 【公共模块·ArkTS 侧】TurboModule 实现与 Package
│   ├── entry/src/main/ets/PackageProvider.ets  # 把 FoldPosturePackage 加进 RN 实例
│   ├── oh-package.json5                  # 由 link-harmony 自动维护（含视频库 har 依赖）
│   └── …                                 # RNOH 宿主工程
└── scripts/build.sh             # 命令行构建：bundle → ohpm install → assembleHap
```

## 基线与修改对比

本工程位于 git 仓库 `PigBomber/rn-sample` 的 `hover-layout/` 目录，`main` 分支保存问题态基线。适配时从 `main` 新建分支再修改，用 `git diff main` 查看修改点。

含签名信息的 `harmony/build-profile.json5`、依赖目录、构建产物和生成的 bundle 都已在 `.gitignore` 中忽略，不要提交。

## 构建、签名与运行

前置：Node ≥ 20、DevEco Studio（本工程在 26.0.0 / API 26 上验证）。

```bash
npm install            # 已配置项目级 .npmrc，走华为云镜像
scripts/build.sh       # 生成 bundle、ohpm install、构建 debug HAP
```

构建的 PreBuild 阶段会自动执行 RNOH 的 `link-harmony` 和 Codegen，重新生成 `RNOHPackagesFactory.ets` / `RNOHPackagesFactory.h` / `autolinking.cmake` / `oh-package.json5`，这四个文件不要手改。

改了 `src/native/foldPosture/NativeFoldPosture.ts` 的接口或 `harmony/` 下的任何文件后，必须重新执行 `scripts/build.sh` 并重新安装；只改页面 JS 时用 Metro 即可。

真机需要签名，签名只能由开发者在 DevEco Studio 里完成一次：

1. 用 DevEco Studio 打开 `harmony/` 目录，等待同步完成。
2. `File > Project Structure > Signing Configs`，勾选 `Support HarmonyOS` 和 `Automatically generate signature`，登录后点 OK。
   签名信息会写进 `harmony/build-profile.json5`。
3. 之后可以直接在 DevEco 里 Run，也可以命令行 `scripts/build.sh` 后用 hdc 安装：

```bash
hdc install harmony/entry/build/default/outputs/default/entry-default-signed.hap
hdc shell aa start -a EntryAbility -b com.example.hoverlayout
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。

Metro 端口固定为 **8084**（`Index.ets` 和 `entry/hvigorfile.ts` 两处一致，和其它 demo 错开）：

```bash
npm start -- --port 8084
hdc rport tcp:8084 tcp:8084
hdc shell aa force-stop com.example.hoverlayout && hdc shell aa start -a EntryAbility -b com.example.hoverlayout
```

## 内置的折叠姿态模块（公共）

`src/native/foldPosture/` 和 `harmony/entry/src/main/ets/foldPosture/` 是一对自包含目录，不含页面逻辑，可以整体拷到别的工程复用（另需在 `package.json` 加 `harmony.codegenConfig`，并在 `PackageProvider.ets` 注册 `FoldPosturePackage`）。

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
};

useFoldSnapshot(): FoldSnapshot                         // hook
watchFoldSnapshot(onChange): () => void                // 先订阅再取初始快照，返回的取消函数幂等
subscribeFoldChange(listener): () => void              // 只订阅事件（foldChange）
getFoldSnapshot(): Promise<FoldSnapshot>               // 只取一次快照
```

ArkTS 侧（`FoldPostureTurboModule.ets`）：

- 模块名 `FoldPosture`，方法 `getSnapshot()`；变化通过 `RCTDeviceEventEmitter` 的 `foldChange` 事件推送，载荷与 `getSnapshot()` 同构。
- 折痕来自 `Display.getLiveCreaseRegion()`（API 20+）：减去窗口原点、`px2vp` 后输出；只保留属于当前显示设备、数值有限且宽高大于 0 的矩形，读不到时返回空数组。
- 监听在模块创建时注册，`__onDestroy__` 用同一引用注销。
- 快照的坐标系是应用窗口；页面内容区不从窗口原点开始时，由页面自己减去内容区的 `onLayout` 偏移。

## 两个场景页

### 场景 1：视频播放（`src/screens/VideoScreen.tsx`）

进页面就是全屏播放：`<Video>` 铺满整个窗口（`resizeMode="contain"`），状态栏隐藏。控制项是浮在画面上的自绘浮层：顶部返回和标题，中间播放/暂停，底部进度条、时间、快退/快进 10 秒、倍速、静音和音量条；点画面切换浮层显隐，播放中 3 秒无操作自动收起。片源是 `src/data.ts` 里的 `VIDEO.url`（华为云上的公开 mp4，需要网络）。

页面没有读取折叠姿态。

**现象**（半折悬停时）：

- 视频铺满整个窗口，折痕横穿画面。
- 控制浮层叠在视频上：进度条和按钮压在折痕或下半屏的画面上，点按时手感被折痕打断。

### 场景 2：出行（`src/screens/TripScreen.tsx`）

地图铺满，底部是路线面板，点标题栏展开路线列表，列表外有遮罩。页面没有读折叠姿态，按 `宽 > 高` 判断横屏并切到「地图 55% + 面板 45%」。

**现象**（半折悬停时）：

- 展开态与半折态窗口同宽同高时分不出来；竖屏半折时完全不变。
- 面板高度按窗口算，跨过折痕；遮罩铺满整个窗口，点上半屏也会收起面板。
- 旋转、折展后路线列表被重建，滚动位置回到顶部。

## 验收标准

通用要求（两个场景页都适用）：

- [ ] 悬停与否只来自折叠姿态模块的 `posture`，不按窗口宽高、宽高比或机型判断；展开态和半折态窗口同宽时表现不同。
- [ ] 分区位置来自 `creaseRects`（减去内容区偏移后的折痕上下边界），不按 50% 或窗口中线；折痕横跨内容区且上下都有可用高度时才上下分区，否则保持普通布局。
- [ ] 上半屏的展示内容按上半区实际宽高约束并保持比例；下半屏的主要操作始终完整可见，次要信息在有界高度内滚动，底部导航条避让单独计入。
- [ ] 进出悬停、旋转、折展时，播放进度、播放/暂停、静音/音量/倍速、路线面板展开状态、列表滚动位置保持；有状态组件（包括 `<Video>`）不被两套条件分支重建。
- [ ] 分区随折展、旋转、窗口尺寸变化重新计算，不只在折叠事件里算一次；离开页面后监听释放，不影响其它页面。
- [ ] 手机、展开态、折叠态、平板、分屏下页面与现在一致，无退化。

逐页补充：

- [ ] 场景 1：悬停时视频限制在上半区（保持比例），控制浮层放到下半区、不再压在画面上；悬停中拖动进度、调音量再展开设备，状态延续。
- [ ] 场景 2：悬停时地图在上、路线面板限制在下半区（卡片限高贴底，内容在面板内滚动），遮罩只盖下半区，点上半屏地图不收起面板。

建议在折叠屏上按「展开 → 半折悬停 → 展开 → 折叠 → 分屏」逐项勾选；半折时分别试折痕水平和折痕竖直两种放法。视频页需要能访问片源的网络。

## 给适配模型的任务书

> 你是 React Native for OpenHarmony 的一多适配工程师。工程位于本目录，请依据 `harmonyos-rn-multi` skill 把两个场景页的悬停态适配好，达到「验收标准」的全部条目。
>
> - 按 skill 的流程先判定输入模式、锁定版本，再定位首个错误点。
> - 不升级 RN / RNOH 版本，不引入新的第三方依赖（`react-native-video` 已在基线里）。折叠姿态模块（`src/native/foldPosture/` 与 `harmony/entry/src/main/ets/foldPosture/`）是公共基础设施，除非 skill 判定其契约本身有缺陷，否则不要改动。
> - 阈值、时长、尺寸等数值来自本 README 或现有代码常量，不要当成平台规范。
> - 交付时说明每页的首个错误链路和修改文件，并逐条报告验收结果；没有真机证据的条目标记 `not_verified`。

## 说明

- 基线已在 HUAWEI Pura X Max（HarmonyOS 7.0 / API 26）真机核对：平放时入口页正常，视频页能联网播放、控制浮层布局正常；半折竖屏时折痕横穿视频画面，问题态成立。半折下控制浮层压在折痕上的截图、出行页在半折下的问题态还没在真机上核对。
- 地图是几个 View 拼的示意图；播放器控制层是 RN core 自绘，没有用库自带的原生控制条。
- 视频库注意：`@react-native-oh-tpl/react-native-video` 是已归档的旧包（原生侧不含自动链接声明，0.82.36 的 CLI 会跳过它），要用迁移后的 `@react-native-ohos/react-native-video`。
- `harmony/build-profile.json5` 含签名信息，已被 `harmony/.gitignore` 忽略；模板见 `harmony/build-profile.template.json5`。
