# RN 留白适中 Demo（问题态）

用于验证 `harmonyos-rn-multi` skill 的「留白适中」场景（对应原生 `hmos-multidevice-screen-window-size` 的 SPEC-09「大屏设备页面/控件留白比例约束」；修法对应 RESP-01 的「图文列表」和「数据表单」两个业务场景）：宽屏上新闻页仍是一列窄栏、热点页是两列定宽小卡片靠左、自选股每行只排三个参数，页面和控件内部留白过大，需要依据 skill 修好。
本工程是**问题态基线**，不要把它当成正确写法的参考。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-harmony@0.82.36`
- 标题栏、列表都是 RN core 自绘，没有第三方 UI 库，没有桥接
- bundleName：`com.example.whitespacebalance`，应用名：留白适中Demo

## 目录结构

```
whitespace-balance/
├── App.tsx                       # 入口；用 state 在入口页和三个场景页之间切换
├── index.js                      # AppRegistry.registerComponent('WhitespaceBalance')
├── src/
│   ├── screens/
│   │   ├── HomeScreen.tsx        # 入口页：三个场景入口
│   │   ├── NewsScreen.tsx        # 场景 1：新闻（单列图文卡片，限宽居中）
│   │   ├── HotScreen.tsx         # 场景 2：热点（两列定宽小卡片，靠左）
│   │   └── StockScreen.tsx       # 场景 3：自选股（行情列表）
│   ├── components/Header.tsx     # 自绘标题栏
│   ├── data.ts                   # 静态演示数据（新闻、自选股及其行情参数）
│   ├── theme.ts                  # 颜色与尺寸常量
│   └── types.ts
├── harmony/                      # RNOH 宿主工程（@react-native-oh/react-native-harmony-cli init-harmony 生成）
└── scripts/build.sh              # 命令行构建：bundle → ohpm install → assembleHap
```

## 基线与修改对比

本工程位于 git 仓库 `PigBomber/rn-sample` 的 `whitespace-balance/` 目录，`main` 分支保存问题态基线。适配时从 `main` 新建分支再修改，用 `git diff main` 查看修改点。

含签名信息的 `harmony/build-profile.json5`、依赖目录、构建产物和生成的 bundle 都已在 `.gitignore` 中忽略，不要提交。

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
hdc shell aa start -a EntryAbility -b com.example.whitespacebalance
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。

Metro 端口固定为 **8089**（`Index.ets` 和 `entry/hvigorfile.ts` 两处一致，和其它 demo 错开）：

```bash
npm start -- --port 8089
hdc rport tcp:8089 tcp:8089
hdc shell aa force-stop com.example.whitespacebalance && hdc shell aa start -a EntryAbility -b com.example.whitespacebalance
```

## 三个场景页

三个页面都没有读取任何窗口或容器尺寸，尺寸按手机宽度写死，在宽屏上不改排法。问题在**展开横屏**（约 940vp 宽）最明显；新闻页和自选股页在折叠态（外屏约 459vp 宽）是正常的手机样式，热点页在折叠态右侧就有一条空白。

### 场景 1：新闻（`src/screens/NewsScreen.tsx`）

标题栏下面是 20 条图文卡片：16:9 的纯色封面、两行标题、来源和时间。卡片宽度 `100%`、`maxWidth: 360`，在列表里水平居中（列表内容区 `alignItems: 'center'`），卡片间距 12。

**现象**：

- 展开横屏：列表区 939.6 × 541.8vp，卡片 360vp 宽居中，两侧各空约 288vp，页面留白率 63.5%。
- 展开竖屏（约 665vp 宽）：两侧各空约 152vp，约 46%。

### 场景 2：热点（`src/screens/HotScreen.tsx`）

标题栏下面是两列小卡片（`FlatList` 的 `numColumns={2}`）：4:3 的纯色封面、两行标题、来源。卡片固定宽 164vp，列内靠左（`columnWrapperStyle` 的 `justifyContent: 'flex-start'`），两列加间距再加两侧内边距正好是 360vp——按手机设计宽写死，窗口再宽也不多排一列、卡片也不放大。

**现象**：

- 展开横屏：两列共 336vp 宽靠左，右侧约 592vp 整片空白，页面留白率约 63%。
- 展开竖屏：右侧约 317vp 空白，约 48%；折叠态右侧约 111vp，约 24%。

### 场景 3：自选股（`src/screens/StockScreen.tsx`）

标题栏下面是表头（名称 / 最新价 / 涨跌额）和 14 行自选股。每行左侧是名称和代码（`flex: 1`），右侧最新价、涨跌额各占 104vp、右对齐，行高 60vp。`src/data.ts` 里每只股票还有涨跌幅、成交量、成交额、总市值、市盈率，页面上没有用到。

**现象**：

- 展开横屏：每行 939.6 × 60vp，名称在左、两个数值贴右，中间约 690～714vp 没有内容，行内最大空白矩形占行面积的 73%～76%；表头是 79%。
- 展开竖屏：中间约 430vp 没有内容，约 64%。

## 场景范围

对应 SPEC-09：在平板、2in1、折叠屏展开态或桌面窗口化等大屏设备上，页面容器或核心业务控件不应出现大面积空白。

- 留白比例不超过 **70%** 是 P0 强制要求；不超过 **60%** 是 P1 推荐做法。本 README 的验收标准按 60% 写，即视为已确认要做这条 P1。
- 测试方法：计算界面的留白区域面积占比，按**屏幕上实际画出来的内容**算：一块区域里和背景同色的面积除以区域面积，就是页面留白率；对列表行这类控件，量控件**内部最大的一块空白矩形**占控件面积的比例。文字外框被拉伸时盖不住这个口径，所以要按像素量，不按布局节点的 bounds 量。
- 修法按 RESP-01 的业务规格：图文列表（RESP-01-B02）按内容父容器宽度排 2 / 3 / 4 / 5 列，以完整新闻条目为分列单元，列宽随内容区宽度变化；数据表单（RESP-01-B07）每行仍是一只股票，宽度够时在基础参数列之上按可用空间追加次要参数列，同一只股票的参数保持在一行内。
- 「列数固定、卡片定宽靠左」和「居中限宽」是同一个问题的两种写法：都没有让内容随父容器宽度铺开。

## 验收标准

- [ ] 判定输入是列表所在内容区的**实测宽度**（`onLayout`），不是窗口宽度减固定值，也不是启动时取一次的快照；窗口不变而容器变宽变窄（如分屏、侧栏）时同样更新。
- [ ] 新闻页、热点页：以完整新闻条目为分列单元，按内容区宽度排布——宽度 < 600vp 单列（热点页保持两列）、[600, 900) 2 列、[900, 1200) 3 列；卡片宽度随列宽变化，同列等宽、列间距一致、整行铺满内容区，不再有居中的窄栏，也不再靠左留尾；封面保持原比例，图片高度不超过屏幕高度的 40%。
- [ ] 自选股页：每行仍是一只股票；名称、最新价、涨跌额是基础列，宽度不够时只显示基础列；宽度够了按可用空间追加次要参数列（涨跌幅、成交量、成交额、总市值、市盈率），同一只股票的参数保持在一行内，文字不截断；表头和数据行的列对齐。
- [ ] 留白率（宽屏下导出 `uitest dumpLayout`、用 `uitest screenCap` 截 PNG，再用 skill 的 `scripts/whitespace-ratio.mjs` 量）：新闻页、热点页的页面留白率 ≤ 60%；自选股每一行内部最大空白矩形 ≤ 行面积的 60%。折叠态手机基线的数字不变或更小。
- [ ] 折展、旋转、分屏来回后：列表不因列数变化整表重建（不用 `key={列数}` 重挂），滚动位置不跳回顶部，不出现先闪一帧旧布局。
- [ ] 折叠态（外屏约 459vp 宽）和直板机宽度下三个页面无退化：新闻页、自选股页与现在一致，热点页不留右侧空白；展开竖屏（约 665vp 宽）下新闻是 2 列、自选股按可用宽度追加列，不出现挤成一团或只有半列的末行。

建议在折叠屏上按「展开竖屏 → 展开横屏 → 折叠 → 分屏」逐项勾选，每个形态都用 `whitespace-ratio.mjs` 量一次。

## 给适配模型的任务书

> 你是 React Native for OpenHarmony 的一多适配工程师。工程位于本目录，请依据 `harmonyos-rn-multi` skill 把新闻页、热点页和自选股页的留白适配好，达到「验收标准」的全部条目。
>
> - 按 skill 的流程先判定输入模式、锁定版本，再定位首个错误点。
> - 不升级 RN / RNOH 版本，不引入新的第三方依赖；只改 JS/TS，`harmony/` 不用动。
> - 阈值、列数、尺寸等数值来自本 README、现有代码常量或 skill 引用的设计标准，不要自己发明平台规范。
> - 交付时说明首个错误链路和修改文件，并逐条报告验收结果；没有真机证据的条目标记 `not_verified`。

## 说明

- 基线已装到 HUAWEI Pura X Max（HarmonyOS 7.0 / API 26，密度 2.75）。**展开横屏实测**（窗口 939.6 × 664.7vp）：新闻页列表区 939.6 × 541.8vp、卡片 360vp 居中，两侧各一条 792px（288vp）宽的空白，页面留白率 63.5%；自选股每行 2584 × 165px，行内最大空白矩形 1888～1964px 宽，占行面积 73.1%～76.0%，表头 79.3%。
- **尚未实测**：热点页横屏数字，以及三个页面的展开竖屏、折叠态数字，都是按窗口尺寸和页面写死的尺寸推算的，核对后更新本节。
- 页面根的 `SafeAreaView` 和首页标题栏都显式写了 `paddingLeft: 0`、`paddingRight: 0`：不写时 RNOH 的 core `SafeAreaView` 在横屏会把摄像头孔的避让区当成整高的左右 inset（41.5vp），页面连同标题栏窄一截；写 0 后标题栏与窗口等宽（939.6vp）。
- 量留白的做法：`hdc shell uitest dumpLayout -p x.json` 取区域矩形，`hdc shell uitest screenCap -p x.png` 截无损图（`snapshot_display` 只出 JPEG），两者在同一页面状态下成对使用；`dumpLayout` 里文字节点的 `bounds` 是文字外框，名称这种被列容器拉伸过的外框会把行内空档盖住，按它量自选股每行只有 1.3% 的空白。
- `harmony/build-profile.json5` 含签名信息，已被 `harmony/.gitignore` 忽略；模板见 `harmony/build-profile.template.json5`。
