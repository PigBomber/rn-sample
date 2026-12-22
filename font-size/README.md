# RN 字体大小 Demo（问题态）

用于验证 `harmonyos-rn-multi` skill 的「字体大小」场景：两个页面都违反多设备体验标准对文本字号的要求——场景 1 的字号随窗口宽度等比放大、没有上限，窄窗口下又缩到 12vp 以下；场景 2 的小字写死在 9～11vp。需要依据 skill 修好。
本工程是**问题态基线**，不要把它当成正确写法的参考。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-harmony@0.82.36`
- 只依赖 RN core，标题栏 / 页签 / 商品卡片全部是自绘组件
- bundleName：`com.example.fontsize`，应用名：字号适配Demo

## 目录结构

```
font-size/
├── App.tsx                      # 入口；用 state 在入口页和两个场景页之间切换
├── index.js                     # AppRegistry.registerComponent('FontSize')
├── src/
│   ├── components/
│   │   └── Header.tsx           # 标题栏（自绘）
│   ├── data.ts                  # 静态演示数据：文章、商品
│   ├── screens/
│   │   ├── HomeScreen.tsx       # 入口页：两个场景入口
│   │   ├── ArticleScreen.tsx    # 场景 1：文章阅读
│   │   └── FeedScreen.tsx       # 场景 2：猜你喜欢（商品卡片流）
│   ├── theme.ts                 # 颜色常量、设计稿基准宽度、useRem()
│   └── types.ts
├── harmony/                     # RNOH 宿主工程（@react-native-oh/react-native-harmony-cli init-harmony 生成）
└── scripts/build.sh             # 命令行构建：bundle → ohpm install → assembleHap
```

## 基线与修改对比

本工程位于 git 仓库 `PigBomber/rn-sample` 的 `font-size/` 目录，`main` 分支保存问题态基线。适配时从 `main` 新建分支再修改，用 `git diff main` 查看修改点。

含签名信息的 `harmony/build-profile.json5`、依赖目录、构建产物和生成的 bundle 都已在 `.gitignore` 中忽略，不要提交。

## 构建、签名与运行

前置：Node ≥ 20、DevEco Studio（本工程在 26.0.0 / API 26 上构建）。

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
hdc shell aa start -a EntryAbility -b com.example.fontsize
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。

### 改 JS 时的开发模式

debug 包启动时会先从 Metro 取 bundle。本工程的 Metro 端口固定为 **8090**（`Index.ets` 里是 `MetroJSBundleProvider.fromServerIp('localhost', 8090)`），和 `rn-demos` 里其他 demo 错开；DevEco 同步时会自动执行 `hdc rport tcp:8090 tcp:8090`。改完 JS 在本目录执行 `npm start -- --port 8090`，再重新启动应用即可看到最新代码。8090 上没有 Metro 时，应用使用 HAP 里打包的 bundle（由 `scripts/build.sh` 生成）。

> 不要把它改回默认的 8081：电脑上若有别的 demo 的 Metro 占着 8081，应用会加载到别人的 bundle，启动时报 `"FontSize" has not been registered`。

## 两个场景页

### 场景 1：文章阅读（`src/screens/ArticleScreen.tsx`）

**现象**：标题、正文、作者 / 时间 / 阅读数、图注、「相关阅读」、底部操作栏的字号和行高全部按「窗口宽度 ÷ 375」等比换算（`useRem()`），没有上限也没有下限（下面的字号按窗口宽度推算）：

- 折叠态（外屏，约 460vp 宽）：标题约 27vp、正文约 18vp、说明文字约 12vp。
- 展开态竖屏（约 665vp）：标题约 39vp、正文约 27vp、说明文字约 18vp，一屏只能看到两三段。
- 展开态横屏（约 940vp）：标题约 55vp、正文约 38vp，一行只有十来个字。
- 分屏等窄窗口（约 330vp）：说明文字、图注缩到约 9vp。

### 场景 2：猜你喜欢（`src/screens/FeedScreen.tsx`）

**现象**：

- 页签文字在页签宽度小于 84 时从 12 缩到 10：折叠态（外屏）和分屏时页签文字只有 10vp。
- 秒杀提示条、标签（自营 / 包邮 / 次日达）、优惠券文字写死 9vp；销量、评价数、「找相似」写死 10vp；价格符号和小数、店铺名写死 11vp。这些文字在任何窗口形态下都不足 12vp，标签和优惠券的高度（16 / 18）也是按这个字号写死的。

## 验收标准

通用要求（两个场景页都适用）：

- [ ] 页面上所有文字的字号 ≥ 12vp（官方推荐值；8vp 是任何情况下都不能低于的底线，本 demo 以 12vp 为验收目标）。按**实际显示**的字号判定，包含价格符号 / 小数、标签、图注这类辅助文字。
- [ ] 折叠屏展开态（竖屏、横屏）的文字大小是折叠态的 1～1.2 倍；平板上是直板机的 1～1.5 倍。宽屏上文字可以略大，但不能随窗口宽度等比放大。
- [ ] 窗口变化（折叠 ↔ 展开、旋转、分屏）时，字号随最新窗口重新计算并立即生效；冷启动直接在宽窗口或窄窗口进入时形态已经正确。
- [ ] 行高与字号匹配：放大后不裁切、行间不重叠，缩小后行距不松散。
- [ ] 判定只依赖当前应用窗口或父容器实测尺寸，不按机型、设备类型或折叠姿态分支。
- [ ] 页面原有功能不变：可以滚动、点击，选中的页签在窗口变化后保持。

场景 1（文章阅读）：

- [ ] 折叠态、展开态竖屏、展开态横屏三者之间，同一处文字的大小比例在 1～1.2 以内；横屏下正文一行可读的字数合理。
- [ ] 作者、时间、阅读数、图注、「相关阅读」来源、底部操作栏文字在窄窗口下仍 ≥ 12vp。
- [ ] 内容区保持限宽（680）居中，行宽不过长。

场景 2（猜你喜欢）：

- [ ] 页签文字在折叠态、分屏等窄窗口下不小于 12vp；放不下时用横向滚动、省略号等方式处理，不用缩小字号。
- [ ] 标签、销量、评价数、店铺名、优惠券、秒杀提示、「找相似」、价格符号和小数都 ≥ 12vp；放大后标签、优惠券不裁切，卡片内各行不重叠、不互相挤压。
- [ ] 价格整数部分的层次可以保留。

建议在折叠屏上按「折叠态（外屏）→ 展开态竖屏 → 展开态横屏 → 分屏」逐项查看。平板（1.5 倍上限）没有设备时如实标 `not_verified`。

## 给适配模型的任务书

> 你是 React Native for OpenHarmony 的一多适配工程师。工程位于本目录，请依据 `harmonyos-rn-multi` skill 把两个场景页的字体大小适配好，达到「验收标准」的全部条目。
>
> - 按 skill 的流程先判定输入模式、锁定版本，再定位首个错误点。
> - 不升级 RN / RNOH 版本，不引入新的第三方依赖，不改动 `harmony/` 宿主（除非 skill 判定必须）。
> - 阈值、宽度等数值来自本 README 或现有代码常量，不要当成平台规范。
> - 交付时说明每页的首个错误链路和修改文件，并逐条报告验收结果；没有真机证据的条目标记 `not_verified`。

## 说明

- 12vp / 8vp、展开态 ≤ 1.2 倍、平板 ≤ 1.5 倍来自原生场景规格（SPEC-11 字体大小合规、SPEC-13 大屏设备图标文字大小适中），是本 demo 的验收依据。
- 设计稿基准宽度 375、内容区限宽 680 / 720、页签宽度阈值 84、各处 9～11 的字号，都是演示用的业务常量或待修正的问题写法，不是平台规范。
- 系统字体大小（在设置里调大字体）不在本 demo 的验收范围；验证时保持系统默认字号。
- 两个场景页的字号目前是按窗口宽度推算的，尚未在真机上逐项核对，核对后更新本节。
