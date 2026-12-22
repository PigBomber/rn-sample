# RN 帐篷态 Demo（问题态）

用于验证 `harmonyos-rn-multi` skill 的「折叠屏帐篷态」场景，只有一个日历场景：**折叠态、展开态都是同一套月历查看，帐篷态切成“今天”的单日放大显示**。折叠姿态桥接已经作为公共模块写进工程（`src/native/foldPosture/`），问题出在日历页怎么用这些数据，需要依据 skill 修好。
本工程是**问题态基线**，不要把它当成正确写法的参考。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-harmony@0.82.36`
- 只依赖 RN core，标题栏、月历、日程都是自绘组件，没有日历库和导航库
- bundleName：`com.example.tentmode`，应用名：帐篷态Demo，Metro 端口：`8085`

## 目录结构

```
tent-mode/
├── App.tsx                        # 入口，直接渲染日历页
├── index.js                       # AppRegistry.registerComponent('TentMode')
├── src/
│   ├── components/
│   │   └── Header.tsx             # 自绘标题栏
│   ├── data/
│   │   └── calendar.ts            # 月历网格、演示日程、日期格式化
│   ├── native/foldPosture/        # 公共桥接模块（JS 侧）：折叠状态、显示模式、折痕、重力、角度、isTent、窗口方向读写
│   ├── hooks/
│   │   └── useTentByFold.ts       # 问题写法：读了桥接，但只按“合拢 + 外屏 + 窗口横屏”判
│   ├── screens/
│   │   └── CalendarScreen.tsx     # 日历页：MonthCalendar（普通布局）/ TentToday（帐篷布局）
│   └── theme.ts                   # 颜色与尺寸常量
├── harmony/                       # RNOH 宿主工程
│   └── entry/src/main/ets/foldPosture/   # 公共桥接模块（ArkTS 侧）：TurboModule + Package
└── scripts/build.sh               # 命令行构建：bundle → ohpm install → assembleHap
```

## 折叠姿态桥接（公共模块，不是问题态）

`FoldPosture` 是一个 ArkTS TurboModule，`getSnapshot()` 返回快照，变化时通过 `RCTDeviceEventEmitter` 的 `foldChange` 事件推送同构载荷；JS 侧封装在 `src/native/foldPosture/index.ts`：

| 导出 | 用途 |
| --- | --- |
| `useFoldSnapshot()` | 订阅并返回最新快照，先订阅再取初始快照，按 `sequence` 丢弃过期数据 |
| `watchFoldSnapshot(onChange)` / `subscribeFoldChange(listener)` | 不依赖 React 的订阅方式，返回的函数幂等 |
| `getFoldSnapshot()` | 主动读一次快照 |
| `getPreferredOrientation()` / `setPreferredOrientation(name)` | 读、写 RN 所在窗口的方向策略，`name` 用 `PreferredOrientation` 里的枚举名 |

快照字段：

- `supported`、`foldStatus`、`displayMode`、`posture`（`unknown` / `folded` / `expanded` / `half-folded`，双折轴组合态已归一）、`creaseRects`（vp，相对应用窗口）、`sequence`；
- 帐篷判定相关：`gravity`、`gravityReady`、`angles`、`anglesKnown`、`physicalLandscape`、`creaseHorizontal`、`angleOk`、`isTent`。

`isTent` 在 ArkTS 侧按原生参考实现组合判定：重力已有采样 + `FOLD_STATUS_FOLDED` + 角度落在窗口内（未收到过角度事件时回退到折叠状态）+ 重力物理横放 + 原生坐标系横折痕 + 显示在外屏（`MAIN`）。阈值在 `FoldPostureTurboModule.ets` 的 `TENT_CONFIG`，是实测起点，按设备校准。重力约 10Hz 回调，模块只在离散判定变化时才发事件。宿主工程里它已经注册好（`PackageProvider.ets`、`package.json` 的 `harmony.codegenConfig`、`module.json5` 的 `ohos.permission.ACCELEROMETER`），适配页面时**不需要改宿主，也不要再写第二套桥接**。

## 基线与修改对比

本工程位于 git 仓库 `PigBomber/rn-sample` 的 `tent-mode/` 目录，`main` 分支保存问题态基线。适配时从 `main` 新建分支再修改，用 `git diff main` 查看修改点。

含签名信息的 `harmony/build-profile.json5`、依赖目录、构建产物、Codegen 生成物和生成的 bundle 都已在 `.gitignore` 中忽略，不要提交。

## 构建、签名与运行

前置：Node ≥ 20、DevEco Studio（本工程用 26.0.0 / API 26 构建）。

```bash
npm install            # 已配置项目级 .npmrc，走华为云镜像
scripts/build.sh       # 生成 bundle、ohpm install、构建 debug HAP
```

> 源码型 HAR 要编译 RNOH 的 C++，耗时波动很大（编译缓存命中时几分钟，否则更久）。只改 JS 时可以不起 HAP 构建，见下面的 Metro 方式。

真机需要签名，签名只能由开发者在 DevEco Studio 里完成一次：

1. 用 DevEco Studio 打开 `harmony/` 目录，等待同步完成。
2. `File > Project Structure > Signing Configs`，勾选 `Support HarmonyOS` 和 `Automatically generate signature`，登录后点 OK。
   签名信息会写进 `harmony/build-profile.json5`。
3. 之后可以直接在 DevEco 里 Run，也可以命令行 `scripts/build.sh` 后用 hdc 安装：

```bash
hdc install harmony/entry/build/default/outputs/default/entry-default-signed.hap
hdc shell aa start -a EntryAbility -b com.example.tentmode
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。

改 JS 后用 Metro 推到已安装的 debug 包（不重新构建 HAP）：

```bash
npm start                                                   # Metro 监听 8085
hdc rport tcp:8085 tcp:8085
hdc shell aa force-stop com.example.tentmode
hdc shell aa start -a EntryAbility -b com.example.tentmode
```

RNOH 不会热更新，每改一次 JS 都要重新 force-stop 和 start。端口 `8085` 同时写在 `harmony/entry/src/main/ets/pages/Index.ets` 和 `harmony/entry/hvigorfile.ts`，两者要一致。

## 场景：日历（`src/screens/CalendarScreen.tsx`）

- 普通布局 `MonthCalendar`（折叠态、展开态相同）：标题栏（右侧“今天”回到本月）、月份导航、周一到周日的星期栏、6 行月历（今天实心圆、选中日描边、有日程的日期带圆点）、选中日的日程列表。
- 帐篷布局 `TentToday`：“今天”的单日放大显示——大号日期数字、月份和星期、年份，右侧是今日日程。
- 页面用 `tent ? <TentToday /> : <MonthCalendar />` 渲染两棵完全独立的树；判定在 `src/hooks/useTentByFold.ts`，读了桥接，但只按 `posture === 'folded'` + 显示在外屏 + 窗口横向 判，不使用 `isTent`，也没有防抖和方向请求。

**现象**：

- 合拢后手持横屏、平放在桌面横屏：同样满足“合拢 + 外屏 + 横屏”，被当成帐篷态，月历被换成单日放大显示。
- 系统关闭自动旋转时把手机合拢支起来：窗口仍是竖屏，进不了单日放大显示，页面也不会主动请求横屏。
- 冷启动时手机已经支好：同样只能等窗口变成横向。
- 进出帐篷态时 `MonthCalendar` 和 `TentToday` 整棵替换：之前翻到的月份、选中的日期丢失，回到今天的月份。
- 内屏半折（悬停）时 `posture` 是 `half-folded`，这里只是碰巧不满足条件，并没有和悬停互斥的处理。

## 验收标准

- [ ] 折叠态、展开态都是同一套月历查看；合拢手持横屏、合拢平放在桌面、上下分屏、横向悬浮窗也保持月历，不进入单日放大显示。
- [ ] 帐篷态（合拢后立起支在桌面、外屏朝向用户）进入“今天”的单日放大显示；系统自动旋转打开和关闭两种设置下都能进入，关闭时由应用主动请求横屏。
- [ ] 单日放大显示里大号日期、月份和星期、今日日程完整可见，不溢出，不被状态栏和导航条遮挡。
- [ ] 退出帐篷态后恢复月历，并恢复进入前的窗口方向策略（不是硬编码竖屏）；回到月历后方向策略不被遗留。
- [ ] 冷启动时已在帐篷态：首帧不闪现月历，稳定后进入单日放大显示；非折叠设备或拿不到重力数据（`gravityReady` 一直为 false）时保持月历，不报错。
- [ ] 进出有防抖（进入短、退出长），持续的重力事件不会让切换永远不触发；拿起、放下不会反复抖动。
- [ ] 切换不重挂月历：翻到的月份、选中的日期在进出帐篷态、折叠展开后都保持。
- [ ] 悬停与帐篷互斥：帐篷判定不得把半折（`posture === 'half-folded'`）当成帐篷，也不得覆盖工程已有的悬停处理。

建议在折叠屏真机（Mate XT 2、Pura X Max 等）上按「合拢手持竖屏（先翻到别的月份、选一个日期）→ 合拢手持横屏 → 合拢平放横屏 → 合拢支起（帐篷）→ 拿起 → 内屏半折（悬停）→ 展开 → 上下分屏」逐项检查，系统自动旋转分别开、关各走一遍。

## 给适配模型的任务书

> 你是 React Native for OpenHarmony 的一多适配工程师。工程位于本目录，请依据 `harmonyos-rn-multi` skill 把日历页的帐篷态适配好，达到「验收标准」的全部条目。
>
> - 按 skill 的流程先判定输入模式、锁定版本，再定位首个错误点。
> - 不升级 RN / RNOH 版本，不引入新的第三方依赖。折叠状态、显示模式、折痕、重力、角度、`isTent` 和窗口方向读写已经由 `src/native/foldPosture/` 提供，直接使用，不要改宿主，也不要另写一套桥接或用窗口形状代替姿态判定。
> - 阈值、时长等数值来自本 README、现有代码常量或 skill 的说明，不要当成平台规范；产品没有约定的按 skill 给出的默认处理。
> - 交付时说明首个错误链路和修改文件，并逐条报告验收结果；没有真机证据的条目标记 `not_verified`。

## 说明

- 问题态基线已通过 `tsc`、构建和解包核对，**尚未在真机上逐项核对**上面列出的现象；`isTent` 的组合规则和阈值也还没在真机上对照系统行为校准，合拢后显示外屏时系统是否仍上报折痕尤其要确认。
- 演示日程按日期固定生成 1～3 条，`TENT_CONFIG` 里的角度窗口、轴比和模长阈值是原生参考实现的实测起点，都不是平台规范。
- `harmony/build-profile.json5` 含签名信息，已被 `harmony/.gitignore` 忽略；模板见 `harmony/build-profile.template.json5`。
