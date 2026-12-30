# RN 开合流畅 Demo（问题态）

用于验证 `harmonyos-rn-multi` skill 的「开合流畅」场景：折叠/展开过程中布局要有连续动效而不是硬切换，避免明显卡顿、跳变和闪烁，同时保持窗口布局与任务状态连续。本工程的两个页面在折展和窗口尺寸连续变化时都有明显的开合流畅问题：阅读页按断点整棵树换掉并重新加载骨架，当前文章、滚动位置、收藏和快讯动画都重来，每次窗口变化还同步重算全部文章的摘要和高亮；音乐页按断点切换两套播放器树，播放进度、暂停态、倍速、当前曲目和唱片角度全部归零，歌词按宽度重算阻塞动画。需要依据 skill 修好。

本工程是**问题态基线**，不要把它当成正确写法的参考。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-harmony@0.82.36`
- 只依赖 RN core，标题栏、列表、文章、唱片、歌词全部是自绘组件，没有第三方 UI 库，没有桥接
- bundleName：`com.example.foldsmooth`，应用名：开合流畅Demo

## 目录结构

```
fold-smooth/
├── App.tsx                        # 入口；用 state 在入口页和两个场景页之间切换
├── index.js                       # AppRegistry.registerComponent('FoldSmooth')
├── src/
│   ├── components/
│   │   └── Header.tsx             # 自绘标题栏
│   ├── screens/
│   │   ├── HomeScreen.tsx         # 入口页：两个场景入口
│   │   ├── ReadingScreen.tsx      # 场景 1：阅读（资讯列表 + 文章阅读，窄屏单栏 / 宽屏双栏）
│   │   └── MusicScreen.tsx        # 场景 2：音乐播放（唱片、进度、控制、歌词、播放列表）
│   ├── readingModel.ts            # 按窗口宽度生成文章摘要、高频词和高亮区间
│   ├── musicModel.ts              # 按窗口宽度重算全部曲目的歌词折行与逐字偏移
│   ├── data.ts                    # 静态演示数据（20 篇文章、6 首歌曲与歌词）
│   ├── theme.ts                   # 颜色与尺寸常量
│   └── types.ts
├── harmony/                       # RNOH 宿主工程（@react-native-oh/react-native-harmony-cli init-harmony 生成）
└── scripts/
    ├── build.sh                   # 命令行构建（macOS / Linux）：npm install → bundle → ohpm install → assembleHap
    ├── deploy.sh                  # 一键部署（macOS / Linux）：选设备 → 构建 → 安装 → 启动
    ├── build.bat / deploy.bat     # Windows 下的构建、部署入口
    └── windows.cjs                # 上面两个 .bat 的实现
```

## 基线与修改对比

本工程位于 git 仓库 `PigBomber/rn-sample` 的 `fold-smooth/` 目录，`main` 分支保存问题态基线。适配时从 `main` 新建分支再修改，用 `git diff main` 查看修改点。

`harmony/build-profile.json5`（不含签名）已随仓库提交；在 DevEco 里签名后它会带上本机证书信息，这个改动不要提交。依赖目录、构建产物和生成的 bundle 已在 `.gitignore` 中忽略。

## 构建、签名与运行

前置：Node ≥ 20、DevEco Studio（本工程用 26.0.0 / API 26 构建）。

```bash
npm install            # 已配置项目级 .npmrc，走华为云镜像
scripts/build.sh       # 生成 bundle、ohpm install、构建 debug HAP
```

构建的 PreBuild 阶段会自动执行 RNOH 的 `link-harmony`，重新生成 `RNOHPackagesFactory.ets` / `autolinking.cmake` 等文件，这些生成物不要手改。只改页面 JS 时用 Metro 即可，不必重新构建。

真机需要签名，签名只能由开发者在 DevEco Studio 里完成一次：

1. 用 DevEco Studio 打开 `harmony/` 目录，等待同步完成。
2. `File > Project Structure > Signing Configs`，勾选 `Support HarmonyOS` 和 `Automatically generate signature`，登录后点 OK。
   签名信息会写进 `harmony/build-profile.json5`。
3. 之后可以直接在 DevEco 里 Run，也可以命令行 `scripts/build.sh` 后用 hdc 安装：

```bash
hdc install harmony/entry/build/default/outputs/default/entry-default-signed.hap
hdc shell aa start -a EntryAbility -b com.example.foldsmooth
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。新 bundleName 第一次构建时，从别的工程拷来的签名配置会因 bundleName 不一致在 `SignHap` 失败（`00303074`），在 DevEco 的 Signing Configs 里点一次 Fix 重新生成即可。

在终端里手动运行 `scripts/build.sh` 时，构建完会接着进入 `scripts/deploy.sh`（选设备 → 安装 → 启动）；直接运行 `scripts/deploy.sh` 可以一键构建并部署。Windows 下用 `scripts\build.bat` 和 `scripts\deploy.bat`。

Metro 端口固定为 **8100**（`Index.ets` 和 `entry/hvigorfile.ts` 两处一致，和其它 demo 错开）：

```bash
npx react-native start --port 8100
hdc rport tcp:8100 tcp:8100
hdc shell aa force-stop com.example.foldsmooth && hdc shell aa start -a EntryAbility -b com.example.foldsmooth
```

## 两个场景页

窗口宽度 ≥ 600vp 时显示宽屏布局，否则显示紧凑布局。下面的尺寸按 Pura X Max 的窗口尺寸推算（折叠态约 460 × 672vp、展开竖屏约 665 × 940vp、展开横屏约 940 × 665vp）；实际以真机窗口为准。

### 场景 1：阅读（`src/screens/ReadingScreen.tsx`）

资讯列表（20 篇文章，含顶部快讯条）和文章阅读。紧凑态：列表全宽，点一篇文章进入正文页，正文页顶部有「‹ 返回列表」；宽屏：左侧是列表栏、右侧同时显示当前文章，点列表切换文章。每篇文章有分类、标题、来源、阅读时长、点赞和「☆ 收藏 / ★ 已收藏」按钮。

**现象一：按断点换整棵树，开合硬切且任务状态丢失。**

`ReadingScreen` 在顶部用 `useWindowDimensions()` 算 `width >= 600`，然后直接渲染 `WideReading` 或 `CompactReading` 两套完全不同的组件。两套组件各自持有 `selectedId` 状态，各自的列表/正文 `ScrollView` 和收藏状态也在各自的子树里。

- 折叠态打开一篇文章并滚动正文后展开：`CompactReading` 被卸载，切到 `WideReading`，当前文章变成列表第一篇，列表回到顶部，正文回到顶部，收藏状态丢失；折叠回去又回到列表首页。
- 宽屏选中第 N 篇并滚动正文后折叠：`WideReading` 被卸载，回到 `CompactReading`，选中项清空、列表回顶。
- 两个分支是互斥的两棵树，跨档时没有 `LayoutAnimation` 或任何过渡，整个版面在一帧内直接换成另一套，表现为硬切换。

**现象二：每次宽度变化都重新加载并闪一下骨架。**

`CompactReading` 和 `WideReading` 各自调用 `useReadingFeed(width)`：`useEffect` 依赖 `width`，宽度一变就 `setFeed(null)`，等待 260ms 后执行 `buildReadingFeed(width)` 再写回数据。加载期间返回 `ReadingSkeleton`（四张灰色卡片骨架），原来已显示的内容树被整体卸载。

- 打开页面先闪约 260ms 骨架才出现内容。
- 折展时窗口宽度先变：只要宽度事件发生变化，就会重新进入骨架；跨断点时还会连同组件树一起重挂。展开/折叠后能看到整页先变成骨架、再变成新布局，列表和正文的滚动位置随之丢失。
- 同一形态内旋转、拖分屏改变宽度也会重新闪骨架并重建内容。

**现象三：渲染期间同步重算全部文章的摘要和高亮，开合过程卡顿。**

`buildReadingFeed(width)` 每次都按当前宽度遍历全部 20 篇文章的正文：统计高频双字词、逐句扫描关键词打分、按列宽估算每句宽度并拼摘要、为每个关键词扫描全文记录高亮区间，最后返回新的 `items` 数组。整个过程在 JS 线程同步执行，而且依赖 `width`：窗口连续变化时会反复重算，每次计算期间页面无法响应，动画和布局更新被阻塞。顶部快讯条的 `Animated` 位移动画本身也是 `useNativeDriver: false` 的 JS 驱动动画，会随重算一起停顿；又因为它挂在两个断点分支内部，跨档重挂时还会从头开始滚动。

### 场景 2：音乐播放（`src/screens/MusicScreen.tsx`）

一个模拟的本地播放器：唱片（带旋转标记点）、歌曲名/歌手、播放进度条和时间、上一首/播放暂停/下一首、倍速（1x → 1.5x → 2x）、5 行歌词高亮和 6 首播放列表。紧凑态：唱片和控制在上面、歌词卡片和播放列表在下面竖向滚动；宽屏：左侧唱片与控制，右侧歌词和播放列表。

**现象一：按断点切换两套播放器，播放会话和任务状态重置。**

`MusicScreen` 在顶部根据 `width >= 600` 直接渲染 `WidePlayer` 或 `CompactPlayer`，两套组件各自调用 `usePlayback()`：曲目索引、播放/暂停、倍速、当前位置和 250ms 定时器都在这两个组件内部。

- 展开后，播放进度从当前时间回到 `00:00`，当前曲目回到第一首，暂停态恢复为播放中，倍速回到 `1x`，播放列表选中项丢失。
- 从展开折回折叠态同样整棵树重挂，进度和状态再次归零；快速连续折展每次都会重置。
- 跨档是两棵互斥树直接替换，没有布局过渡。

**现象二：唱片旋转动画重挂即回零，且走 JS 驱动。**

`SpinningDisc` 用 `Animated.Value` + `Animated.loop(Animated.timing(...))` 做 7 秒一圈的旋转，但 `useNativeDriver: false`：旋转逐帧在 JS 线程计算。组件被断点分支卸载后重新挂载，角度回到 0°（唱片上的高亮标记点会跳回顶部），动画重新开始；同一形态下歌词重算阻塞 JS 时，旋转会明显停顿。

**现象三：歌词排版按窗口宽度全量重算，阻塞渲染。**

每个播放器都调用 `useLyricLayout(width)`：`useMemo` 依赖 `width`，用 `buildLyricLayout(width)` 为全部 6 首歌曲的每一行歌词按当前列宽重新折行、逐字计算卡拉 OK 偏移，并按 50ms 步长预计算整首歌曲的逐帧高亮时间轴（当前行与逐字进度）。只要窗口宽度变化就同步执行一次；折展过程中的中间宽度事件会反复触发，主线程被阻塞，唱片旋转和进度更新掉帧。歌词折行结果和逐帧时间轴还直接用于渲染，宽度变化时重建了每行文本与进度条内容。

## 场景范围

对应《折叠屏应用 UX 体验标准》4.1.2「开合流畅」（推荐，适用折叠屏）与 4.1.1「开合连续性」（必须）：

- 4.1.2：设备在折叠/展开时，变化过程应有连续动效，而不是硬切换；判定标准是界面动效自然流畅，无卡顿等异常。
- 4.1.1：应用在设备折叠/展开后不应出现操作步骤增加、体验下降，例如页面跳转、滚动位置偏移、输入内容丢失、播放进度变化；页面不跳转、焦点与任务状态连续。
- 本场景在连续性之外还关注开合过程中的动画与渲染性能：不能整页闪白/闪骨架、硬切、明显掉帧，也不能让持续动画、播放进度和滚动位置在开合时从头开始。

与已有场景的分工：开合后的状态连续性归 `RN-06`（`window-and-continuity.md`），动画端点/驱动机制归 `RN-11`（`transform-and-layout-animation.md`），转屏后的布局与状态归 `RN-30`（`orientation-switch.md`）；本 demo 同时暴露了过程硬切/闪烁/卡顿和状态丢失，适配时以 `RN-33`（`fold-smooth.md`）为主，状态连续按 `RN-06` 核对。

以下不在本 demo 范围内：折叠姿态/折痕/帐篷/悬停态、相机、系统输入法键盘、画中画、网络请求与真实媒体解码；不改变业务文案、配色或交互流程。

## 验收标准

通用要求（两个场景页都适用）：

- [ ] 折叠态 ↔ 展开态来回折展时，页面在同一棵组件树上切换布局，有连续的布局过渡（或按项目约定关闭动效时直接落位），不再整块硬切；没有整页闪白、闪骨架或空白帧。
- [ ] 数据只在进入页面时准备一次；开合、同形态内转屏、拖分屏等窗口变化不重新加载、不清空已显示内容、不重新显示骨架、不重建列表或播放器。
- [ ] 开合过程中不再出现明显掉帧；持续动画使用稳定的 `Animated.Value` 和 native driver，不因窗口变化重启或停顿。
- [ ] 反复折展 5～10 次、快速连续折展后，布局、业务状态和动画都不累积漂移；返回入口页再进入正常。
- [ ] 不修改页面业务内容、配色和原有交互入口；返回入口页和再次进入两个场景页都正常。

场景 1（阅读）：

- [ ] 折叠态打开一篇文章并滚动正文后展开：仍停留在同一篇文章，正文阅读位置保留；展开为双栏时左侧列表滚动位置也保留。
- [ ] 宽屏选中列表中部某篇文章、滚动正文后折叠：仍停留在该文章（或至少业务选中项与阅读位置可恢复），列表不被重建、不回顶部；再次展开保持一致。
- [ ] 列表中的收藏状态、文章选中项在开合后保持；开合不被当成「返回列表」。
- [ ] 顶部快讯条在折展过程中继续当前位置，不从头开始或停顿；列表和正文的滚动容器保持挂载。
- [ ] 展开态转屏、拖分屏改变宽度时，不重新进入骨架、不重算全部文章摘要与高亮，列表与正文不回到顶部。

场景 2（音乐播放）：

- [ ] 折叠态播放到非第一首、暂停或切换倍速后展开：当前曲目、播放进度（单调连续，不回 `00:00`）、暂停态、倍速和播放列表选中保持。
- [ ] 展开后选歌/暂停/调倍速再折回折叠态：同样保持，不回到第一首或默认状态。
- [ ] 唱片旋转角度在开合前后连续，不回 0°；暂停时停在当前角度，恢复播放从当前角度继续；歌词当前高亮行不跳回第一行。
- [ ] 开合过程和正在播放时动画流畅，无明显掉帧；歌词排版不因宽度变化在 JS 线程全量重算阻塞动画。
- [ ] 同一形态内转屏或拖分屏时播放不中断、进度不重置、唱片动画不停顿。

建议在 Pura X Max 上依次打开两个页面逐项核对：阅读页先滚列表、打开文章并滚动正文、点收藏，再折叠/展开往返；音乐页切到第 3 首、切到 2x、暂停/继续后折展往返。每次折展观察过程是否有骨架/硬切/卡顿，并对照折前折后的滚动、选中、进度、倍速和唱片角度。
