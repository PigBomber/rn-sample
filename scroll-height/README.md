# RN 可滑动控件高度 Demo（问题态）

用于验证 `harmonyos-rn-multi` skill 的「可滑动控件高度」场景，有两个场景页：**日历**（月历 + 选中日的日程）和**攻略详情**（头图 + 页签 + 列表）。两页里用户主要滑动的区域，在窗口变矮以后会被上方的固定内容挤得很矮，需要依据 skill 修好。
本工程是**问题态基线**，不要把它当成正确写法的参考。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-harmony@0.82.36`
- 只依赖 RN core，标题栏、月历、头图、列表都是自绘组件，没有图片、日历和导航库
- bundleName：`com.example.scrollheight`，应用名：可滑动控件高度Demo，Metro 端口：`8091`

## 目录结构

```
scroll-height/
├── App.tsx                        # 入口：首页 / 日历 / 攻略详情
├── index.js                       # AppRegistry.registerComponent('ScrollHeight')
├── src/
│   ├── components/
│   │   └── Header.tsx             # 自绘标题栏
│   ├── data/
│   │   ├── calendar.ts            # 月历网格、演示日程、日期格式化
│   │   └── guide.ts               # 攻略详情页的标题、评论、行程和问答数据
│   ├── screens/
│   │   ├── HomeScreen.tsx         # 首页：两个场景的入口
│   │   ├── CalendarScreen.tsx     # 日历页：月历 + 选中日的日程
│   │   └── GuideScreen.tsx        # 攻略详情页：头图 + 标题信息 + 页签 + 列表
│   ├── theme.ts                   # 颜色与尺寸常量
│   └── types.ts                   # 路由与页面 props
├── harmony/                       # RNOH 宿主工程
└── scripts/build.sh               # 命令行构建：bundle → ohpm install → assembleHap
```

## 基线与修改对比

本工程位于 git 仓库 `PigBomber/rn-sample` 的 `scroll-height/` 目录，`main` 分支保存问题态基线。适配时从 `main` 新建分支再修改，用 `git diff main` 查看修改点。

依赖目录、构建产物和生成的 bundle 都已在 `.gitignore` 中忽略，不要提交。`harmony/build-profile.json5` 随仓库提交的是不含签名的版本，在 DevEco Studio 里自动签名后不要把它的改动提交上去。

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
hdc shell aa start -a EntryAbility -b com.example.scrollheight
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。

改 JS 后用 Metro 推到已安装的 debug 包（不重新构建 HAP）：

```bash
npx react-native start --port 8091                           # Metro 监听 8091
hdc rport tcp:8091 tcp:8091
hdc shell aa force-stop com.example.scrollheight
hdc shell aa start -a EntryAbility -b com.example.scrollheight
```

RNOH 不会热更新，每改一次 JS 都要重新 force-stop 和 start。端口 `8091` 同时写在 `harmony/entry/src/main/ets/pages/Index.ets` 和 `harmony/entry/hvigorfile.ts`，两者要一致。

## 场景：日历（`src/screens/CalendarScreen.tsx`）

- 标题栏（左侧返回，右侧“今天”回到本月）、月份导航、周一到周日的星期栏、6 行月历（今天实心圆、选中日描边、有日程的日期带圆点）、选中日的日程列表。
- 日程列表是页面上唯一可以滑动的区域，占月历下方的剩余高度。月历格子的边长按窗口宽高里更紧的那个算，下限 40。

**现象**（Pura X Max；展开横屏是真机实测，其余形态是按窗口尺寸推算的）：

- 展开态竖屏：日程区约 167vp，占屏幕高度约 18%，只够露出日期和一条日程。
- 展开态横屏（实测，窗口 939.6×664.7vp）：日程区 53.1vp，占 8.0%，只露出日期和第一条日程的边。
- 折叠态竖屏：日程区约 76vp，约占 11%。
- 帐篷态、上下分屏：窗口更矮，月历格子的下限把日程区压到只剩一条缝（约 15～30vp）甚至看不见。

## 场景：攻略详情（`src/screens/GuideScreen.tsx`）

- 头图（宽度铺满，高度随宽度按 16:9 变化）、攻略标题与作者、三个页签（评论 / 行程 / 问答）、当前页签下的列表。
- 列表是页面上唯一可以滑动的区域，占头图、标题信息和页签以下的剩余高度。

**现象**（Pura X Max；三个已列窗口尺寸的形态是真机实测，其余形态是按窗口尺寸推算的）：

- 展开态竖屏（实测，窗口 664.7×939.6vp）：正常，列表 340.4vp，占 36.2%。
- 折叠态竖屏（实测，窗口 459.6×672vp）：正常，列表 166.9vp，占 24.8%。
- 展开态横屏（实测，窗口 939.6×664.7vp）：头图涨到 528.4vp、占 79.5%，标题信息被截在屏幕底部，页签和列表整个在屏幕之外。
- 帐篷态、上下分屏：同样被挤没。

## 验收标准

- [ ] 日历页的日程区、攻略详情页当前页签下的列表，是页面里用户主要滑动的区域；它们的可见高度不低于屏幕高度的 20%。
- [ ] 覆盖形态：折叠态、展开态竖屏和横屏、帐篷态。上下分屏、悬浮窗里窗口比屏幕矮，按**窗口高度**的 20% 算。
- [ ] 攻略详情页的头图是内容区的全宽图，高度不超过屏幕高度的 50%；分屏、悬浮窗里同样按窗口高度算。
- [ ] 竖屏下页面的原有内容、顺序和交互不变：月历仍可翻月、选日期、点“今天”；详情页的头图、标题、页签、列表都在。
- [ ] 列表能滚到最后一项，最后一项不被导航条遮挡；头图、标题、页签不被裁切、不互相重叠。
- [ ] 窗口高度变化时（转屏、折展、拖动分屏分隔线），上方固定内容的高度连续变化，不瞬间跳变；列表仍是独立滚动的区域，不是整页一起滚。
- [ ] 状态连续：翻到的月份、选中的日期、当前页签、列表滚动位置在形态变化后保持。
- [ ] 冷启动或进入页面时，首帧就满足上面的高度要求，不先出现被挤没再恢复的过程。

建议在折叠屏真机（Pura X Max、Mate XT 2 等）上按「展开竖屏 → 展开横屏 → 折叠态竖屏 → 帐篷态 → 上下分屏」逐项检查两个页面，列表滚到最后一项看是否可达。

## 给适配模型的任务书

> 你是 React Native for OpenHarmony 的一多适配工程师。工程位于本目录，请依据 `harmonyos-rn-multi` skill 把两个页面的可滑动控件高度适配好，达到「验收标准」的全部条目。
>
> - 按 skill 的流程先判定输入模式、锁定版本，再定位首个错误点。
> - 不升级 RN / RNOH 版本，不引入新的第三方依赖。
> - 数值来自本 README、现有代码常量或 skill 的说明，不要当成平台规范；产品没有约定的按 skill 给出的默认处理。
> - 交付时说明首个错误链路和修改文件，并逐条报告验收结果；没有真机证据的条目标记 `not_verified`。

## 说明

- 问题态基线已通过 `tsc`、构建和解包核对，并在 Pura X Max 上核对过攻略详情页的展开竖屏、折叠态竖屏、展开横屏，以及日历页的展开横屏；其余形态尚未在真机核对。
- 演示日程按日期固定生成 1～3 条，评论、行程、问答是固定文案，都不是平台规范。
- `harmony/build-profile.json5` 含签名信息时不要提交；不含签名的模板见 `harmony/build-profile.template.json5`。
