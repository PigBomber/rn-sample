# RN 滑动沉浸 Demo（问题态）

用于验证 `harmonyos-rn-multi` skill 的「滑动沉浸」场景：三个页面都存在滑动沉浸问题，需要依据 skill 修好。
本工程是**问题态基线**，不要把它当成正确写法的参考。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-harmony@0.82.36`
- 只依赖 RN core，标题栏 / 底部页签 / 侧栏全部是自绘组件，没有导航库
- bundleName：`com.example.scrollimmersion`，应用名：滑动沉浸Demo

## 目录结构

```
scroll-immersion/
├── App.tsx                      # 入口；用 state 在入口页和三个场景页之间切换
├── index.js                     # AppRegistry.registerComponent('ScrollImmersion')
├── src/
│   ├── components/              # Header / TabBar / SideBar（自绘）
│   ├── data.ts                  # 静态演示数据
│   ├── screens/
│   │   ├── HomeScreen.tsx       # 入口页：三个场景入口
│   │   ├── MessageListScreen.tsx# 场景 1：消息列表
│   │   ├── FeedScreen.tsx       # 场景 2：资讯流
│   │   └── FavoritesScreen.tsx  # 场景 3：收藏（宽屏常驻侧栏）
│   ├── theme.ts                 # 颜色与尺寸常量
│   └── types.ts
├── harmony/                     # RNOH 宿主工程（@react-native-oh/react-native-harmony-cli init-harmony 生成）
└── scripts/build.sh             # 命令行构建：bundle → ohpm install → assembleHap
```

## 基线与修改对比

本工程位于 git 仓库 `PigBomber/rn-sample` 的 `scroll-immersion/` 目录，`main` 分支保存问题态基线。适配时从 `main` 新建分支再修改，用 `git diff main` 查看修改点。

含签名信息的 `harmony/build-profile.json5`、依赖目录、构建产物和生成的 bundle 都已在 `.gitignore` 中忽略，不要提交。

## 构建、签名与运行

前置：Node ≥ 20、DevEco Studio（本工程在 26.0.0 / API 26 上验证）。

```bash
npm install            # 已配置项目级 .npmrc，走华为云镜像
scripts/build.sh       # 生成 bundle、ohpm install、构建 debug HAP
```

> 源码型 HAR 的构建很慢：首次全量编译 RNOH 的 C++，本机实测约 1 小时 40 分钟；之后每次构建实测仍要 16～33 分钟。改 JS 时预留好时间，不要随意 clean。

真机需要签名，签名只能由开发者在 DevEco Studio 里完成一次：

1. 用 DevEco Studio 打开 `harmony/` 目录，等待同步完成。
2. `File > Project Structure > Signing Configs`，勾选 `Support HarmonyOS` 和 `Automatically generate signature`，登录后点 OK。
   签名信息会写进 `harmony/build-profile.json5`。
3. 之后可以直接在 DevEco 里 Run，也可以命令行 `scripts/build.sh` 后用 hdc 安装：

```bash
hdc install harmony/entry/build/default/outputs/default/entry-default-signed.hap
hdc shell aa start -a EntryAbility -b com.example.scrollimmersion
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。

## 三个场景页

### 场景 1：消息列表（`src/screens/MessageListScreen.tsx`）

**现象**：顶部标题栏和底部页签固定占位。任何形态下滑动列表，两栏都不动。

### 场景 2：资讯流（`src/screens/FeedScreen.tsx`）

**现象**：

- 全屏形态下滑动沉浸整体不生效，只有窗口比较矮时（例如分屏）才会动。
- 生效时标题栏只是渐隐：完全透明后仍盖在列表顶部，那一行点不到，空间也没有让给列表。
- 只有手动滚回最顶部才恢复；往下拉一点不会恢复，停下来也不会自动恢复。
- 在矮窗口滚到半收起再回到全屏，标题栏停在半透明，之后怎么滚都不恢复。
- 底部悬浮页签始终显示，不跟随标题栏联动。

### 场景 3：收藏（`src/screens/FavoritesScreen.tsx`）

**现象**：

- 宽屏（页签迁到左侧侧栏）时标题栏完全不随滚动收起。
- 在窄屏收起后再展开到宽屏，左侧常驻侧栏跟着变淡甚至消失，且无法恢复。
- 宽窄形态切换后列表被重建，滚动位置回到顶部。
- 同样没有下滑恢复、停留恢复，尺寸变化后不重置。

## 验收标准

通用要求（三个场景页都适用）：

- [ ] 未限定范围时，手机、折叠屏各折展态、平板、横竖屏、分屏下都响应滚动，不按窗口宽高断点或宽高比限制启用。
- [ ] 上滑时顶部标题栏和**实际位于底部的页签**一起收起；反向下滑恢复；停止滚动约 2 秒后自动恢复。停留时长和恢复动画时长分开配置。
- [ ] 收起与恢复过程跟手，和滚动位移线性对应，不是越过阈值后整块跳变；快速反向、回弹、过度滚动时进度保持在 0～1。
- [ ] 折叠/展开、旋转、分屏切换后栏位还原为显示，不停留在中间态；列表不重挂，滚动位置和当前页签保持。
- [ ] 栏位收起后原位置可以操作下层列表；列表末项不被悬浮栏遮挡。
- [ ] 宽屏已切换为常驻侧栏时，侧栏不参与收起动画，始终可见可点；标题栏仍随滚动收起。

逐页补充：

- [ ] 场景 1：标题栏和底部页签都能收起与恢复，列表末项可达。
- [ ] 场景 2：全屏形态下也生效；标题栏收起后原位置可点击；矮窗口收起后回到全屏不残留半透明状态；底部悬浮页签与标题栏联动。
- [ ] 场景 3：宽屏只收标题栏，侧栏常驻；窄屏标题栏和底部页签联动；宽窄来回切换不重挂列表、不残留收起状态。

建议在 Mate XT 2 上按「折叠态 → 展开态 → 全展开 → 横屏 → 分屏」逐项勾选，每一项至少检查：上滑收起、下滑恢复、停留恢复、尺寸变化后还原。

## 给适配模型的任务书

> 你是 React Native for OpenHarmony 的一多适配工程师。工程位于本目录，请依据 `harmonyos-rn-multi` skill 把三个场景页的滑动沉浸适配好，达到「验收标准」的全部条目。
>
> - 按 skill 的流程先判定输入模式、锁定版本，再定位首个错误点。
> - 不升级 RN / RNOH 版本，不引入新的第三方依赖，不改动 `harmony/` 宿主（除非 skill 判定必须）。
> - 阈值、时长、距离等数值来自本 README 或现有代码常量，不要当成平台规范。
> - 交付时说明每页的首个错误链路和修改文件，并逐条报告验收结果；没有真机证据的条目标记 `not_verified`。

## 说明

- `FeedScreen` 里的 `700`、`FavoritesScreen` 里的 `840`、两处的 `80` 都是演示用的业务常量，不是平台规范。
- `harmony/build-profile.json5` 含签名信息，已被 `harmony/.gitignore` 忽略；模板见 `harmony/build-profile.template.json5`。
