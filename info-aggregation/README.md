# RN 信息聚合 Demo（问题态）

用于验证 `harmonyos-rn-multi` skill 的「大屏信息聚合」场景：两个页面都沿用窄屏的纵向堆叠形态，在任何窗口宽度下都不聚合，需要依据 skill 修好。
本工程是**问题态基线**，不要把它当成正确写法的参考。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-harmony@0.82.36`
- 只依赖 RN core，标题栏 / 搜索框 / 子页签 / 胶囊页签 / MiniBar 全部是自绘组件
- bundleName：`com.example.infoaggregation`，应用名：信息聚合Demo

## 目录结构

```
info-aggregation/
├── App.tsx                      # 入口；用 state 在入口页和两个场景页之间切换
├── index.js                     # AppRegistry.registerComponent('InfoAggregation')
├── src/
│   ├── components/
│   │   ├── Header.tsx           # 标题栏（自绘，含顶部状态栏避让）
│   │   ├── SubTabs.tsx          # 横向可滚动的子页签
│   │   ├── SearchBox.tsx        # 搜索框
│   │   ├── FloatTabBar.tsx      # 悬浮胶囊页签
│   │   └── MiniPlayer.tsx       # 播放条：compact 为 MiniBar 胶囊，默认为完整播放条
│   ├── data.ts                  # 静态演示数据
│   ├── screens/
│   │   ├── HomeScreen.tsx       # 入口页：两个场景入口
│   │   ├── NewsScreen.tsx       # 场景 1：新闻（标题栏 + 搜索框 + 子页签）
│   │   └── FloatScreen.tsx      # 场景 2：悬浮页签（胶囊页签 + MiniBar）
│   ├── theme.ts                 # 颜色与尺寸常量
│   └── types.ts
├── harmony/                     # RNOH 宿主工程（@react-native-oh/react-native-harmony-cli init-harmony 生成）
└── scripts/build.sh             # 命令行构建：bundle → ohpm install → assembleHap
```

## 基线与修改对比

本工程位于 git 仓库 `PigBomber/rn-sample` 的 `info-aggregation/` 目录，`main` 分支保存问题态基线。适配时从 `main` 新建分支再修改，用 `git diff main` 查看修改点。

含签名信息的 `harmony/build-profile.json5`、依赖目录、构建产物和生成的 bundle 都已在 `.gitignore` 中忽略，不要提交。

## 构建、签名与运行

前置：Node ≥ 20、DevEco Studio（本工程在 26.0.0 / API 26 上验证）。

```bash
npm install            # 已配置项目级 .npmrc，走华为云镜像
scripts/build.sh       # 生成 bundle、ohpm install、构建 debug HAP
```

> 宿主依赖的是源码型 HAR。本机实测一次完整构建约 4 分钟（同一份 RNOH 源码的编译缓存命中时）；缓存失效时会明显更久，不要随意 clean。

真机需要签名，签名只能由开发者在 DevEco Studio 里完成一次：

1. 用 DevEco Studio 打开 `harmony/` 目录，等待同步完成。
2. `File > Project Structure > Signing Configs`，勾选 `Support HarmonyOS` 和 `Automatically generate signature`，登录后点 OK。
   签名信息会写进 `harmony/build-profile.json5`。
3. 之后可以直接在 DevEco 里 Run，也可以命令行 `scripts/build.sh` 后用 hdc 安装：

```bash
hdc install harmony/entry/build/default/outputs/default/entry-default-signed.hap
hdc shell aa start -a EntryAbility -b com.example.infoaggregation
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。

### 改 JS 时的开发模式

debug 包启动时会先从 Metro 取 bundle。本工程的 Metro 端口固定为 **8083**（`Index.ets` 里是 `MetroJSBundleProvider.fromServerIp('localhost', 8083)`），和 `rn-demos` 里其他 demo 错开；DevEco 同步时会自动执行 `hdc rport tcp:8083 tcp:8083`。改完 JS 在本目录执行 `npm start -- --port 8083`，再重新启动应用即可看到最新代码。8083 上没有 Metro 时，应用使用 HAP 里打包的 bundle（由 `scripts/build.sh` 生成）。

> 不要把它改回默认的 8081：电脑上若有别的 demo 的 Metro 占着 8081，应用会加载到别人的 bundle，启动时报 `"InfoAggregation" has not been registered`。

## 两个场景页

### 场景 1：新闻（`src/screens/NewsScreen.tsx`）

**现象**：标题栏、搜索框、子页签在任何窗口宽度下都竖排占三行；宽屏下搜索框被拉到和窗口同宽。

### 场景 2：悬浮页签（`src/screens/FloatScreen.tsx`）

**现象**：

- 任何窗口下 MiniBar 都叠在居中胶囊页签的上方（相距 8），胶囊宽度固定 248，不随页签数和窗口变化。
- 内容滑动后底部组合没有任何变化，没有“页签收为圆钮、MiniBar 展开”的形态。

## 验收标准

通用要求（两个场景页都适用）：

- [ ] 折叠/展开、旋转、分屏切换后，搜索词、选中页签、播放状态保持；列表不重挂，滚动位置不丢。
- [ ] 判定只依赖当前窗口或父容器尺寸，不按机型、设备类型或折叠姿态分支。
- [ ] 冷启动直接在宽窗口进入时形态已经正确，不出现先窄屏形态再切换的闪动。
- [ ] 读屏顺序与视觉阅读顺序一致，仅图标的控件有可访问名称；屏幕朗读未经真机验证时如实写明。

场景 1（页签搜索）：

- [ ] 标题区父宽 < 600 时保持原形态：标题栏、搜索框、子页签竖排三行。
- [ ] 标题区父宽 ≥ 600 时标题栏、搜索框、子页签合并到同一行，只占一行。
- [ ] 合并后搜索框宽度限制在 216～400 之间，随剩余空间增长，到 400 封顶；子页签放不下时内部横向滚动，不被挤出。
- [ ] 宽窄来回切换：搜索框里已输入的文字和选中的子页签保持，列表不重挂、滚动位置不变。
- [ ] 窄屏基线无退化：搜索框可点可输入，子页签可横向滚动。

场景 2（悬浮底栏）：

- [ ] 胶囊宽度：3 项时 W < 600 固定 248、W ≥ 600 固定 272；实现同时覆盖 2 项（168 / 184）、4 项（最大 328）、5 项及以上（最大 360）。只约束胶囊本身，空间不足时内部横向滚动，不挤出页签，也不自行改成其他档的折叠形态。
- [ ] 左右联动按窗口实测 W、H 判定（保留小数，不取整）：
  - 320 ≤ W < 440：组合居中（上下排列）。
  - 440 ≤ W < 600：展开项居中，另一项收为侧边圆钮。
  - 600 ≤ W < 840：W/H < 0.8 时沿用“展开项居中”，否则左右吸边。
  - W ≥ 840：左右吸边。
- [ ] 上下联动（320 ≤ W < 440）：MiniBar 位于页签上方，相距 8。内容实际累计滑动位移达到 80 后改为左右排列：页签收为圆钮，MiniBar 展开；点击圆钮恢复上下排列。慢速滑动也要能触发（按累计位移，不按单帧）；一次滚动交互结束后清理累计量。
- [ ] 展开项是业务状态：初始为页签；处于左右排列且只有一项展开时，点击圆钮切换展开项。窗口或页签数变化后，按最新的选中页、展开项和播放状态重算。
- [ ] 左右吸边时 MiniBar 在左、页签在右，RTL 下镜像。
- [ ] 胶囊的收起/展开与“滑动隐藏工具栏”分开判断（本 demo 不涉及滑动隐藏）。
- [ ] 列表末项不被底部悬浮组合遮挡。

建议在 Mate XT 2 上按「折叠态（外屏）→ 展开态 → 全展开 → 横屏 → 分屏」逐项勾选。外屏约 380vp 宽，落在上下联动区间；全展开竖屏和横屏分别覆盖“展开项居中”与“左右吸边”。

## 给适配模型的任务书

> 你是 React Native for OpenHarmony 的一多适配工程师。工程位于本目录，请依据 `harmonyos-rn-multi` skill 把两个场景页的信息聚合适配好，达到「验收标准」的全部条目。
>
> - 按 skill 的流程先判定输入模式、锁定版本，再定位首个错误点。
> - 不升级 RN / RNOH 版本，不引入新的第三方依赖，不改动 `harmony/` 宿主（除非 skill 判定必须）。
> - 阈值、时长、距离等数值来自本 README 或现有代码常量，不要当成平台规范。
> - 交付时说明每页的首个错误链路和修改文件，并逐条报告验收结果；没有真机证据的条目标记 `not_verified`。

## 说明

- 合并阈值 600、搜索框 216～400、胶囊各档宽度、区间 320/440/600/840 与比值 0.8、间距 8 来自原生场景规格，是本 demo 的验收依据。
- 累计位移 80、`FLOAT_BAR_BOTTOM` 的 16、MiniBar 的 200×48、展开项初始为页签、吸边时 MiniBar 在左，都是演示用的业务常量或约定，不是平台规范。
- `harmony/build-profile.json5` 含签名信息，已被 `harmony/.gitignore` 忽略；模板见 `harmony/build-profile.template.json5`。
