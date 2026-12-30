# RN 点击热区 Demo（问题态）

用于验证 `harmonyos-rn-multi` skill 的「点击热区」场景：手机、平板、折叠屏上主要交互元素或控件的可点击热区至少 48vp×48vp（推荐），不得小于 40vp×40vp（必须）。本工程是一个带底部页签的应用，四个页签的可点范围只有图标本身的大小（24 × 24vp）：点页签的文字标签、或点页签项里图标以外的位置都不会切换，只有点中图标才切换。放到折叠屏展开态或平板上，页签项被拉宽，可点范围仍是 24 × 24vp。需要依据 skill 修好。
本工程是**问题态基线**，不要把它当成正确写法的参考。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-openharmony@0.82.36`
- 只依赖 RN core，页签栏和四个页签页全部是自绘组件（图标是 emoji 字形），没有第三方 UI 库，没有桥接
- bundleName：`com.example.touchtarget`，应用名：点击热区Demo

## 目录结构

```
touch-target/
├── App.tsx                        # 入口；当前页签的 state 在这一层，页面根是 SafeAreaView
├── index.js                       # AppRegistry.registerComponent('TouchTarget')
├── src/
│   ├── components/
│   │   ├── TabBar.tsx             # 底部页签栏：四个页签项，每项由一个只包着图标的 Pressable 和一个文字标签组成
│   │   └── PageHeader.tsx         # 自绘标题栏（纯展示）
│   ├── screens/
│   │   ├── HomeScreen.tsx         # 首页：横幅 + 推荐卡片
│   │   ├── DiscoverScreen.tsx     # 发现：话题宫格
│   │   ├── InboxScreen.tsx        # 消息：会话列表
│   │   └── ProfileScreen.tsx      # 我的：资料卡与信息行
│   ├── data.ts                    # 静态演示数据
│   ├── tabs.ts                    # 页签配置（key、名称、图标）
│   ├── theme.ts                   # 颜色与尺寸常量（TAB_BAR_HEIGHT、TAB_ICON_HIT 等）
│   └── types.ts
├── harmony/                       # RNOH 宿主工程（@react-native-oh/react-native-harmony-cli init-harmony 生成）
└── scripts/
    ├── build.sh                   # 命令行构建（macOS / Linux）：npm install → bundle → ohpm install → assembleHap
    ├── deploy.sh                  # 一键部署（macOS / Linux）：选设备 → 构建 → 安装 → 启动
    ├── build.bat / deploy.bat     # Windows 下的构建、部署入口
    └── windows.cjs                # 上面两个 .bat 的实现
```

四个页签页都是纯展示内容，整个应用里只有页签栏带点击处理。

## 基线与修改对比

本工程位于 git 仓库 `PigBomber/rn-sample` 的 `touch-target/` 目录，`main` 分支保存问题态基线。适配时从 `main` 新建分支再修改，用 `git diff main` 查看修改点。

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
hdc shell aa start -a EntryAbility -b com.example.touchtarget
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。

在终端里手动运行 `scripts/build.sh` 时，构建完会接着进入 `scripts/deploy.sh`（选设备 → 安装 → 启动）；直接运行 `scripts/deploy.sh` 可以一键构建并部署。Windows 下用 `scripts\build.bat` 和 `scripts\deploy.bat`。

Metro 端口固定为 **8101**（`Index.ets` 和 `entry/hvigorfile.ts` 两处一致，和其它 demo 错开）：

```bash
npx react-native start --port 8101
hdc rport tcp:8101 tcp:8101
hdc shell aa force-stop com.example.touchtarget && hdc shell aa start -a EntryAbility -b com.example.touchtarget
```

## 页签栏

底部页签栏（`src/components/TabBar.tsx`）高 56vp，四个页签「首页 / 发现 / 消息 / 我的」等分宽度。每个页签项是一个纵向容器：上面是图标，下面是文字标签（10 号字）。图标外面包着一个 24 × 24vp 的 `Pressable`，点击处理只挂在这个 `Pressable` 上；文字标签是它的兄弟节点，页签项容器本身也不响应点击。

2026-12-30 在 Pura X Max 展开竖屏（窗口约 665 × 940vp）实测：页签栏高 56.0vp，位于 y 855.6～911.6vp；每个页签项 166.2 × 38.2vp；图标的可点框 24.0 × 24.0vp。点文字标签、点图标右侧 7.6vp 处、点页签项左右两侧的空白都不切换；落在图标框内（包括字形四周的透明留白）才切换。折叠态和展开横屏的尺寸按窗口宽度推算（折叠态约 460 × 672vp、展开横屏约 940 × 665vp），Mate XT 等其它机型现象相同，实测后在本页补充数字。

**现象：页签的可点范围只有图标那么大。** 可点范围是 24 × 24vp，低于 40 × 40vp 的必须线，也低于 48 × 48vp 的推荐值。点文字标签、点图标旁边的空白都没有反应，必须点中图标才能切换页签；图标是 20 号字形，实际要点的面积更小。

**现象：换到大屏也不变。** 页签项按窗口宽度等分，折叠态每项约 115vp 宽、展开竖屏约 166vp、展开横屏约 235vp，但可点范围仍是 24 × 24vp，页签项里绝大部分区域点了没有反应。图标加文字的内容高约 38vp，页签栏上下的留白同样不响应点击。

## 场景范围

对应《通用应用 UX 体验标准》2.1.3.3「点击热区」（必须，适用手机、折叠屏、平板）：

- 标准：手机 / 平板 / 折叠屏设备点击热区需满足最小尺寸要求：主要交互元素或控件的可点击热区至少为 48vp×48vp（推荐），不得小于 40vp×40vp（必须）。
- 测试方法：观察并计算应用界面点击按钮所占大小。判定标准：触屏可点击热区尺寸需大于或等于 40vp × 40vp。

以下不在本 demo 范围内：宽屏下底部页签迁到侧边（走页面响应式布局场景）、页签栏的避让区与折叠姿态处理、键盘鼠标的交互热区、页签切换动效。

## 验收标准

- [ ] 四个页签的可点范围两轴都 ≥ 48 × 48vp（推荐），任何形态下不得小于 40 × 40vp（必须）；点图标、点文字标签、点页签项内任意位置都能切换页签。
- [ ] 视觉保持原样：页签栏高度、图标与文字的尺寸和间距、选中态样式不变。
- [ ] 四个页签的切换和选中态正确；页签栏以外的区域点击不切换页签，相邻页签的可点范围不互相串。
- [ ] 折叠态、展开态（竖屏 / 横屏）、上下分屏、悬浮窗、平板上都满足；转屏、折展之后可点范围不缩小、不错位。
- [ ] 读屏时每个页签有可访问名称和选中状态，顺序与视觉一致；屏幕朗读未经真机验证时如实写明。
- [ ] 平板、其它机型：没有对应设备时标记 `not_verified`。
