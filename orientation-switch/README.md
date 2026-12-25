# RN 横竖屏切换 Demo（问题态）

用于验证 `harmonyos-rn-multi` skill 的「横竖屏切换」场景：折叠屏展开态和平板要支持横竖屏切换，切换后布局正确，内容与交互状态保持连续；屏幕比例接近 1:1 时，横竖屏布局保持一致。本工程两个页面都是按竖屏写死的：转屏后布局不跟着窗口变化，正在进行的操作状态会丢，横屏下也没有按又宽又矮的窗口排版。需要依据 skill 修好。
本工程是**问题态基线**，不要把它当成正确写法的参考。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-openharmony@0.82.36`
- 只依赖 RN core，标题栏、相册入口、照片方块、封面、评论输入栏全部是自绘组件，没有第三方 UI 库，没有桥接
- bundleName：`com.example.orientationswitch`，应用名：横竖屏切换Demo

## 目录结构

```
orientation-switch/
├── App.tsx                        # 入口；用 state 在入口页和两个场景页之间切换
├── index.js                       # AppRegistry.registerComponent('OrientationSwitch')
├── src/
│   ├── screens/
│   │   ├── HomeScreen.tsx         # 入口页：两个场景入口
│   │   ├── GalleryScreen.tsx      # 场景 1：图库，按横竖屏选择排法
│   │   ├── PortraitGallery.tsx    # 图库竖屏排法：相册入口横排 + 网格
│   │   ├── LandscapeGallery.tsx   # 图库横屏排法：左侧相册列表 + 网格
│   │   ├── ArticleScreen.tsx      # 场景 2：文章阅读
│   │   └── ArticleBody.tsx        # 文章正文：封面、作者、字号、点赞收藏、段落、评论
│   ├── components/
│   │   ├── Header.tsx             # 自绘标题栏
│   │   ├── PhotoTile.tsx          # 自绘“照片”：固定边长的色块，多选时带勾选圈
│   │   ├── AlbumPicker.tsx        # 相册入口：顶部横排（chips）或左侧竖排（list）
│   │   ├── GalleryActionBar.tsx   # 图库多选时贴在底部的操作栏
│   │   └── CommentBar.tsx         # 文章页底部的评论输入栏
│   ├── hooks/useGallery.ts        # 图库的业务状态（当前相册、多选、已选、已删除）
│   ├── layout.ts                  # 图库方块的边长等布局常量
│   ├── data.ts                    # 静态演示数据（5 个相册、48 张照片、一篇 12 段的文章、3 条评论）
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

本工程位于 git 仓库 `PigBomber/rn-sample` 的 `orientation-switch/` 目录，`main` 分支保存问题态基线。适配时从 `main` 新建分支再修改，用 `git diff main` 查看修改点。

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
hdc shell aa start -a EntryAbility -b com.example.orientationswitch
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。

在终端里手动运行 `scripts/build.sh` 时，构建完会接着进入 `scripts/deploy.sh`（选设备 → 安装 → 启动）；直接运行 `scripts/deploy.sh` 可以一键构建并部署。Windows 下用 `scripts\build.bat` 和 `scripts\deploy.bat`。

Metro 端口固定为 **8095**（`Index.ets` 和 `entry/hvigorfile.ts` 两处一致，和其它 demo 错开）：

```bash
npx react-native start --port 8095
hdc rport tcp:8095 tcp:8095
hdc shell aa force-stop com.example.orientationswitch && hdc shell aa start -a EntryAbility -b com.example.orientationswitch
```

## 两个场景页

两个页面在**折叠态（外屏约 460vp 宽，不旋转）和展开竖屏下是正常的手机样式**；转屏之后才出问题，横屏冷启动时文章页也能直接看到问题。下面的尺寸按 Pura X Max 的窗口尺寸推算（折叠态约 460 × 672vp、展开竖屏约 665 × 940vp、展开横屏约 940 × 665vp）；Mate XT（双屏态约 712 × 776vp、三屏态横屏约 1106 × 776vp）上现象相同，实测后在本页补充数字。

### 场景 1：图库（`src/screens/GalleryScreen.tsx`）

顶部相册入口（全部 / 风景 / 人物 / 旅行 / 美食），下面是一排三张的方块网格，共 48 张。点标题栏的「选择」进入多选：点方块勾选，底部出现「已选 n 项 · 复制 删除」操作栏；「复制」显示两秒提示，「删除」把选中的照片从网格里去掉。

页面按方向选排法：竖屏时相册入口横排在标题栏下面，横屏时换成左侧竖排的相册列表。

**现象一：方块边长是按启动时的窗口宽度算的，转屏后不跟着变。**

| 启动与形态 | 方块边长 | 每行占宽 / 可用宽 | 现象 |
| --- | --- | --- | --- |
| 折叠态（不旋转） | 约 153vp | 459.6 / 459.6 | 正常 |
| 展开竖屏 | 约 222vp | 664.7 / 664.7 | 正常 |
| 竖屏启动 → 转到展开横屏 | 约 168vp | 504.7 / 779.6（相册栏 160 以外） | 网格只占左边一截，右侧空出约 275vp |
| 横屏启动（展开横屏） | 约 260vp | 779.6 / 779.6 | 正常 |
| 横屏启动 → 转到展开竖屏 | 约 313vp | 939.6 / 664.7 | 每行第三张被右边裁掉，只露出约 38vp |

**现象二：转屏那一刻页面整体重来。** 竖屏转横屏（或反过来）之后：相册回到「全部」，多选模式退出、已选的照片全部取消，刚删除的照片又回来，网格滚回最上面。

**现象三：横竖屏各自是一套排法。** 窗口高宽比在 0.8～1.2 之间（接近正方形）时，宽高只要互换，相册入口就在顶部横条和左侧竖栏之间来回切换。

**现象四：横屏启动后转回竖屏**，多选操作栏贴到窗口最底边，压在导航指示条上。

### 场景 2：文章阅读（`src/screens/ArticleScreen.tsx`）

封面、标题、作者行（「+ 关注」可切换）、字号调节（A- / A+，小 / 标准 / 大三档）、点赞和收藏、12 段正文、评论列表；页面底部是评论输入栏，发送后新评论加到列表末尾。

**现象一：横屏下封面和正文没有按宽矮窗口排版。**

| 形态 | 封面 | 封面占窗口高 | 正文一行（标准档） |
| --- | --- | --- | --- |
| 折叠态（不旋转） | 约 420 × 236vp | 约 35% | 约 25 字 |
| 展开竖屏 | 约 625 × 351vp | 约 37% | 约 36 字 |
| 展开横屏 | 约 900 × 506vp | **约 76%** | **约 52 字** |

横屏下封面占去大半屏，正文被挤到下面，每行文字从屏幕左边一直拉到右边。

**现象二：转屏那一刻页面整体重来。** 阅读位置回到文章开头；字号档回到「标准」；关注、点赞、收藏都恢复成没点过的样子；评论输入框里打了一半的草稿被清空。

**现象三：横屏启动后转回竖屏**，评论输入栏压在导航指示条上。

## 场景范围

对应《大屏应用 UX 体验标准》3.1.1「横竖屏适配」（必须）和折叠屏设计指南的「横屏适配」：

- 应用支持在折叠屏展开态、平板设备上的横竖屏切换显示。
- 适配横屏显示，横竖屏切换过程流畅，不卡顿。
- 屏幕比例接近 1:1 的设备，横竖屏布局需保持一致。
- 横竖屏切换时，图片等界面元素不能错位、截断、变形。
- 宫格图片的单行高度不低于屏幕高度的 10%，不超过 50%；展开态一行文字不超过 40 个字（建议）。
- 以下不在本 demo 范围内：视频全屏时主动请求横屏、页面级方向锁定、折叠开合、分屏与悬浮窗内的一般布局。

## 验收标准

- [ ] 折叠态（外屏约 460vp 宽，不旋转）：两页保持现在的样子和操作。
- [ ] 展开竖屏（约 665 × 940vp）：与现在一致。
- [ ] 展开横屏（约 940 × 665vp）：图库网格铺满可用宽度，每张完整可见，方块高度在窗口高的 10%～50% 之间；文章封面保持 16:9、高度不超过窗口高的 50%，正文一行不超过 40 个字。
- [ ] 无论从哪个方向启动，转屏后都符合上一条；转过去再转回来也符合。
- [ ] 连续性（两个方向各转一次，再转回来）：图库的多选模式、已选照片、当前相册、网格滚动位置、已删除的照片都保持；文章正在读的段落仍在屏幕内，字号档、关注、点赞、收藏、评论草稿和已发出的评论都保持。
- [ ] 横屏启动后转回竖屏：图库多选操作栏、文章评论输入栏都在导航指示条之上，不被遮挡。
- [ ] 近方形窗口（窗口高宽比在 0.8～1.2 之间，例如 Mate XT 双屏态，或把 demo 拖成接近正方形的悬浮窗）：宽高互换前后，两页的结构一致，图库的相册入口不会在顶部横条和左侧竖栏之间切换。
- [ ] 转屏过程中没有整页闪白或肉眼可见的卡顿。
- [ ] 平板、其它折叠屏：没有对应设备时标记 `not_verified`。

建议在展开态按「竖屏冷启动 → 转横屏 → 转回竖屏 → 横屏冷启动 → 转竖屏」逐项勾选；转屏前先制造一些状态：图库选一个相册、进入多选勾两三张、把网格往下滚；文章把字号调到「大」、点关注和点赞、往下读到中间、在输入框里打几个字不发送。

## 给适配模型的任务书

> 你是 React Native for OpenHarmony 的一多适配工程师。工程位于本目录，请依据 `harmonyos-rn-multi` skill 把图库页和文章阅读页的横竖屏切换适配好，达到「验收标准」的全部条目。
>
> - 按 skill 的流程先判定输入模式、锁定版本，再定位首个错误点。
> - 不升级 RN / RNOH 版本，不引入新的第三方依赖；只改 JS/TS，`harmony/` 不用动。
> - 阈值、间距、尺寸等数值来自本 README、现有代码常量或 skill 引用的设计标准，不要自己发明平台规范。
> - 交付时说明首个错误链路和修改文件，并逐条报告验收结果；没有真机证据的条目标记 `not_verified`。

## 说明

- 基线尚未在真机上逐项核对，核对后在本节补充各形态的实测数字。
- 转屏验证的前提是控制中心的「自动旋转」处于打开状态；折叠态（外屏）和三折叠双屏态默认不随传感器转屏，属于正常。悬浮窗、分屏里系统也不跟随传感器转屏，这类窗口的宽高变化靠拖动窗口边界来做。
- 页面根的 `SafeAreaView` 显式写了 `paddingLeft: 0`、`paddingRight: 0`：不写时 RNOH 的 core `SafeAreaView` 在横屏会把摄像头孔的避让区当成整高的左右 inset（41.5vp），页面连同标题栏窄一截。
- 照片方块和封面是自绘色块，不代表真实图片资源。
- 照片、文章正文和评论都是静态演示数据，重启应用后恢复。
