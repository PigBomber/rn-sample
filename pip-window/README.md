# RN 画中画适配 Demo（问题态）

用于验证 `harmonyos-rn-multi` skill 的「视频画中画」场景：视频播放页离开后不能在系统小窗里续播，需要依据 skill 修好。
本工程是**问题态基线**，不要把它当成正确写法的参考。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-harmony@0.82.36`
- 视频播放用 `@react-native-ohos/react-native-video@6.15.1`（RNOH 官方适配版，npm dist-tag `rnoh0.82`）；标题栏和播放器控制层全部是 RN core 自绘
- bundleName：`com.example.pipwindow`，应用名：画中画适配Demo
- 宿主工程只有自动链接，没有手写的 TurboModule 或 Fabric 组件

## 目录结构

```
pip-window/
├── App.tsx                      # 入口；用 state 在入口页和播放页之间切换
├── index.js                     # AppRegistry.registerComponent('PipWindow')
├── src/
│   ├── data.ts                  # 片源地址
│   ├── components/Header.tsx    # 入口页标题栏
│   ├── screens/
│   │   ├── HomeScreen.tsx       # 入口页：一个「视频播放」卡片
│   │   └── VideoScreen.tsx      # 全屏视频播放（react-native-video + 自绘控制浮层）
│   ├── theme.ts
│   └── types.ts
├── harmony/                     # RNOH 宿主工程
└── scripts/build.sh             # 命令行构建：bundle → ohpm install → assembleHap
```

## 基线与修改对比

本工程位于 git 仓库 `PigBomber/rn-sample` 的 `pip-window/` 目录，`main` 分支保存问题态基线。适配时从 `main` 新建分支再修改，用 `git diff main` 查看修改点。

含签名信息的 `harmony/build-profile.json5`、依赖目录、构建产物和生成的 bundle 都已在 `.gitignore` 中忽略，不要提交。

## 构建、签名与运行

前置：Node ≥ 20、DevEco Studio（本工程在 26.0.0 / API 26 上构建）。

```bash
npm install            # 已配置项目级 .npmrc，走华为云镜像
scripts/build.sh       # 生成 bundle、ohpm install、构建 debug HAP
```

构建的 PreBuild 阶段会自动执行 RNOH 的 `link-harmony`，重新生成 `RNOHPackagesFactory.ets` / `RNOHPackagesFactory.h` / `autolinking.cmake` / `oh-package.json5`，这几个文件不要手改。

真机需要签名，签名只能由开发者在 DevEco Studio 里完成一次：

1. 用 DevEco Studio 打开 `harmony/` 目录，等待同步完成。
2. `File > Project Structure > Signing Configs`，勾选 `Support HarmonyOS` 和 `Automatically generate signature`，登录后点 OK。
   签名信息会写进 `harmony/build-profile.json5`。
3. 之后可以直接在 DevEco 里 Run，也可以命令行 `scripts/build.sh` 后用 hdc 安装：

```bash
hdc install harmony/entry/build/default/outputs/default/entry-default-signed.hap
hdc shell aa start -a EntryAbility -b com.example.pipwindow
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。

Metro 端口固定为 **8086**（`Index.ets` 和 `entry/hvigorfile.ts` 两处一致，和其它 demo 错开）：

```bash
npm start -- --port 8086
hdc rport tcp:8086 tcp:8086
hdc shell aa force-stop com.example.pipwindow && hdc shell aa start -a EntryAbility -b com.example.pipwindow
```

## 播放页现状（`src/screens/VideoScreen.tsx`）

入口页只有一张「视频播放」卡片，点进去就是全屏播放：`<Video>` 铺满整个窗口（`resizeMode="contain"`），状态栏隐藏。控制项是浮在画面上的自绘浮层：顶部返回和标题，中间播放/暂停，底部进度条、时间、快退/快进 10 秒、倍速、静音和音量条；点画面切换浮层显隐，播放中 3 秒无操作自动收起。片源是 `src/data.ts` 里的 `VIDEO.url`（华为云上的公开 mp4，1920×1080，需要网络）。

页面没有任何画中画处理：没有进入小窗的入口，`<Video>` 挂在页面组件里，点返回就卸载。

**现象**：

- 播放中没有办法让视频在小窗里继续播。
- 返回入口页再进来，视频从头开始播（播放器随页面卸载被销毁）。
- 回桌面再回来，视频不在小窗里。

## 基线里已有的能力

`react-native-video` 在 harmony 上解析到 `@react-native-ohos/react-native-video@6.15.1`，这个版本的库自带画中画接口，页面目前一个都没用：

- `<Video enterPictureInPictureOnLeave>`：回桌面时自动进入小窗
- `ref.enterPictureInPicture()` / `ref.exitPictureInPicture()`：启动 / 停止小窗
- `onPictureInPictureStatusChanged({isActive})`：小窗启动、停止时回调
- `onPlaybackStateChanged({isPlaying, isSeeking})`：实际播放状态变化

这些接口在当前版本上的实际行为以真机为准，适配时先核对再用。

## 验收标准

- [ ] 播放页有「小窗播放」入口：点后视频进入系统画中画小窗继续播放，应用回到入口页。小窗的位置、大小和系统控制面板由系统管理。
- [ ] 小窗播放中回到播放页：画面回到页内，进度、播放/暂停、静音/音量/倍速与进入小窗前一致，不重新加载片源。
- [ ] 回桌面时自动进入小窗并继续播放；回到应用后画面回到页内，进度连续。
- [ ] 小窗面板上的播放/暂停和页内状态一致：小窗里暂停后回到播放页，页内显示暂停，不会自己续播；页内播放/暂停时小窗画面同步变化。
- [ ] 关闭小窗后画面回到页内，之后能再次进入小窗。
- [ ] 折展、旋转、分屏时 `<Video>` 不被重建：进度、播放状态、音量、倍速保持；小窗播放中折展或旋转，回到页内画面正常、不黑屏。
- [ ] 不再播放（离开播放页）后小窗关闭，不留后台播放。
- [ ] 进不了小窗时（设备或系统不支持画中画），页内播放不受影响。
- [ ] 入口页和播放页在手机、展开态、折叠态、平板、分屏下与现在一致，无退化。

建议按「页内启动小窗 → 入口页 → 回到播放页 → 回桌面 → 回应用 → 小窗里暂停 → 关闭小窗 → 再进小窗 → 折展」逐项走一遍。视频页需要能访问片源的网络，画中画需要系统设置里的画中画开关打开。

## 给适配模型的任务书

> 你是 React Native for OpenHarmony 的一多适配工程师。工程位于本目录，请依据 `harmonyos-rn-multi` skill 把视频播放页的画中画适配好，达到「验收标准」的全部条目。
>
> - 按 skill 的流程先判定输入模式、锁定版本，再定位首个错误点。
> - 不升级 RN / RNOH 版本，不引入新的第三方依赖，不修改 `node_modules` 里的库（`react-native-video` 已在基线里）。需要原生侧配合而当前工程做不到的，写成对端交接项。
> - 阈值、时长、尺寸等数值来自本 README 或现有代码常量，不要当成平台规范。
> - 交付时说明首个错误链路和修改文件，并逐条报告验收结果；没有真机证据的条目标记 `not_verified`。

## 说明

- 基线用 API 26 构建，已装到 HUAWEI Pura X Max（HarmonyOS 7.0）上；问题态的逐项真机核对还没做，验完更新这一节。
- 播放器控制层是 RN core 自绘，没有用库自带的原生控制条。
- 视频库注意：`@react-native-oh-tpl/react-native-video` 是已归档的旧包（原生侧不含自动链接声明，0.82.36 的 CLI 会跳过它），要用迁移后的 `@react-native-ohos/react-native-video`。
- `harmony/build-profile.json5` 含签名信息，已被 `harmony/.gitignore` 忽略；模板见 `harmony/build-profile.template.json5`。
