# RN 布局缩放 Demo（问题态）

用于验证 `harmonyos-rn-multi` skill 的「布局缩放」场景：两个页面都存在布局缩放问题，需要依据 skill 修好。
本工程是**问题态基线**，不要把它当成正确写法的参考。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-harmony@0.82.36`
- 只依赖 RN core，标题栏是自绘组件，没有导航库
- bundleName：`com.example.layoutscaling`，应用名：布局缩放Demo
- Metro 端口：`8082`（和 `rn-demos` 里其他 demo 错开，可以同时运行）

## 目录结构

```
layout-scaling/
├── App.tsx                      # 入口；用 state 在入口页和两个场景页之间切换
├── index.js                     # AppRegistry.registerComponent('LayoutScaling')
├── src/
│   ├── components/Header.tsx    # 自绘标题栏
│   ├── data.ts                  # 静态演示数据
│   ├── screens/
│   │   ├── HomeScreen.tsx       # 入口页：两个场景入口
│   │   ├── WallpaperGridScreen.tsx  # 场景 1：壁纸宫格（等高宫格）
│   │   └── NewsListScreen.tsx       # 场景 2：新闻图文（分列列表）
│   ├── theme.ts                 # 颜色与尺寸常量
│   └── types.ts
├── harmony/                     # RNOH 宿主工程（@react-native-oh/react-native-harmony-cli init-harmony 生成）
└── scripts/build.sh             # 命令行构建：bundle → ohpm install → assembleHap
```

## 基线与修改对比

本工程位于 git 仓库 `PigBomber/rn-sample` 的 `layout-scaling/` 目录，`main` 分支保存问题态基线。适配时从 `main` 新建分支再修改，用 `git diff main` 查看修改点。

含签名信息的 `harmony/build-profile.json5`、依赖目录、构建产物和生成的 bundle 都已在 `.gitignore` 中忽略，不要提交。

## 构建、签名与运行

前置：Node ≥ 20、DevEco Studio（本工程在 26.0.0 / API 26 上验证）。

```bash
npm install            # 已配置项目级 .npmrc，走华为云镜像
scripts/build.sh       # 生成 bundle、ohpm install、构建 debug HAP
```

> 源码型 HAR 要编译 RNOH 的 C++，耗时取决于机器上的编译缓存：本机出现过约 1 小时 40 分的首次构建，也在缓存已热时 3 分钟内完成。不要随意 clean。

真机需要签名，签名只能由开发者在 DevEco Studio 里完成一次：

1. 用 DevEco Studio 打开 `harmony/` 目录，等待同步完成。
2. `File > Project Structure > Signing Configs`，勾选 `Support HarmonyOS` 和 `Automatically generate signature`，登录后点 OK。
   签名信息会写进 `harmony/build-profile.json5`。
3. 之后可以直接在 DevEco 里 Run，也可以命令行 `scripts/build.sh` 后用 hdc 安装：

```bash
hdc install harmony/entry/build/default/outputs/default/entry-default-signed.hap
hdc shell aa start -a EntryAbility -b com.example.layoutscaling
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。

改 JS 后想不重新构建 HAP 就看效果，用 Metro（debug 包会先从 Metro 加载）：

```bash
npm start                                   # 端口 8082
hdc rport tcp:8082 tcp:8082
hdc shell aa force-stop com.example.layoutscaling
hdc shell aa start -a EntryAbility -b com.example.layoutscaling
```

停掉 Metro 后应用用 HAP 里打包的 bundle，所以改完要 `npm run bundle` 重新生成 `bundle.harmony.js`，下次构建才带上。

## 两个场景页

### 场景 1：壁纸宫格（`src/screens/WallpaperGridScreen.tsx`）

**现象**（第一条为 Mate XT 2 全展开横屏实测，窗口宽约 1061vp 时 6 列；第二条来自代码，需折展或分屏复现）：

- 列数只随窗口宽度变化；窗口不变时双指捏合、张开没有任何反应。
- 列数只在进入页面时算一次：在宽窗口进入后再拖分屏或缩小悬浮窗，卡片被挤成窄条；在窄窗口进入后再展开或放大窗口，卡片过大、一屏放不下几张。退出重进才恢复。

### 场景 2：新闻图文（`src/screens/NewsListScreen.tsx`）

**现象**（Mate XT 2 全展开横屏实测）：

- 列数只随窗口宽度变化，初始 3 列；双指捏合一次加一列、张开一次减一列。
- 没有上限：连续捏合能加到 9 列，卡片被挤成窄条、文字全是省略号；张开到 1 列后不再减少，单张卡片占满整屏。
- 每变一次列数列表都整页重建：卡片瞬间跳到新位置，没有过渡；之前滚动过的位置回到顶部。
- 手指没抬起手势就断了：列数一变，按住的那张卡片已被重建，后面的移动不再响应。
- 拖分屏、折展或悬浮窗尺寸一变，手势选好的列数被冲掉。

## 验收标准

通用要求（两个场景页都适用）：

- [ ] 需求是「支持布局缩放」：窗口变化时按内容区宽度自动重排，窗口不变时用双指改变列数。只做其中一种算没完成。
- [ ] 双指操作时单指滚动、卡片点击照常可用；手势只作用于目标内容。
- [ ] 列数 = 按内容区宽度取的基准列数 + 手动调整量，限制在业务范围内（壁纸 2～6 列，新闻 1～5 列）。拖分屏、折展、悬浮窗尺寸变化后按新宽度重算基准，手动调整保留且不越界。
- [ ] 双指调列：捏合加一列、张开减一列，一次手势只改一档；倍率等于 1、手势取消、已到上下限时列数不变，也不播动画。
- [ ] 调列动画同时覆盖增列和减列，同一张卡片平滑移到新位置；滚动节点不重建，滚动位置保持。
- [ ] 不捏合时的手机基线与现在一致。

逐页补充：

- [ ] 场景 1：加入双指调列；进入页面后拖动分屏、缩放悬浮窗、折展，列数随内容区宽度更新，卡片不被挤压也不过大。
- [ ] 场景 2：手势结束才变一档并有过渡动画；列表不重建、不回到顶部；窗口变化不冲掉手动列数；到 1 列和 5 列后不再响应。

建议在 Mate XT 2 上按「折叠态 → 展开态 → 全展开 → 横屏 → 分屏」逐项勾选。调列验收要固定窗口宽度，从可增可减的列数开始，分别捏合和张开，每次至少检查：是否只变一档、卡片是否平滑移位、滚动位置是否保持、单指滚动和点击是否正常。

## 给适配模型的任务书

> 你是 React Native for OpenHarmony 的一多适配工程师。工程位于本目录，请依据 `harmonyos-rn-multi` skill 把两个场景页的布局缩放适配好，达到「验收标准」的全部条目。
>
> - 按 skill 的流程先判定输入模式、锁定版本，再定位首个错误点。
> - 不升级 RN / RNOH 版本，不引入新的第三方依赖，不改动 `harmony/` 宿主（除非 skill 判定必须）。
> - 阈值、列数范围、倍率范围、动画时长等数值来自本 README 或现有代码常量，不要当成平台规范。
> - 交付时说明每页的首个错误链路和修改文件，并逐条报告验收结果；没有真机证据的条目标记 `not_verified`。

## 说明

- 壁纸的 `CARD_MIN_WIDTH`（160）和新闻的 `LANE_THRESHOLDS`（600/900/1200/1500）都是演示用的业务常量，不是平台规范。
- `harmony/build-profile.json5` 含签名信息，已被 `harmony/.gitignore` 忽略；模板见 `harmony/build-profile.template.json5`。
- `harmony/entry/src/main/ets/pages/Index.ets` 里的 Metro 地址固定为 `localhost:8082`，这是为了和 `rn-demos` 里其他 demo 同时开发，与场景无关。
