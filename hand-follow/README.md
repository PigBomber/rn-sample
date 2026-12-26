# RN 按钮易点击 Demo（问题态）

用于验证 `harmonyos-rn-multi` skill 的「按钮易点击」场景：导航、悬浮按钮、工具栏等核心控件支持跟手，单手使用手机时容易点到。本工程两个页面的核心控件都按右手习惯固定停在屏幕右侧，页面不感知用户用哪只手握持、用哪只手操作，换成左手后它们都在拇指够不着的那一头。需要依据 skill 修好。
本工程是**问题态基线**，不要把它当成正确写法的参考。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-openharmony@0.82.36`
- 只依赖 RN core，标题栏、页签栏、工具栏、弹层全部是自绘组件，没有第三方 UI 库，没有桥接
- bundleName：`com.example.handfollow`，应用名：按钮易点击Demo

## 目录结构

```
hand-follow/
├── App.tsx                        # 入口；用 state 在入口页和两个场景页之间切换
├── index.js                       # AppRegistry.registerComponent('HandFollow')
├── src/
│   ├── screens/
│   │   ├── HomeScreen.tsx         # 入口页：两个场景入口
│   │   ├── FeedScreen.tsx         # 场景 1：资讯首页（信息流 + 悬浮页签 + 悬浮按钮），页签和已发布内容的状态在这一层
│   │   └── EditorScreen.tsx       # 场景 2：图片编辑（预览 + 子面板 + 工具栏），编辑状态在这一层
│   ├── components/
│   │   ├── Header.tsx             # 自绘标题栏
│   │   ├── FeedCard.tsx           # 资讯卡片（图文卡片、视频卡片）
│   │   ├── FloatingTabBar.tsx     # 悬浮页签栏
│   │   ├── ComposeSheet.tsx       # 发布动态的底部弹层（页面内浮层，带输入框）
│   │   ├── ToolBar.tsx            # 图片编辑的底部工具栏
│   │   ├── ToolPanel.tsx          # 工具对应的子面板（裁剪比例 / 滤镜 / 亮度）
│   │   └── PhotoCanvas.tsx        # 自绘“照片”预览，随编辑状态变化
│   ├── data.ts                    # 静态演示数据（4 个页签的资讯、工具和选项）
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

本工程位于 git 仓库 `PigBomber/rn-sample` 的 `hand-follow/` 目录，`main` 分支保存问题态基线。适配时从 `main` 新建分支再修改，用 `git diff main` 查看修改点。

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
hdc shell aa start -a EntryAbility -b com.example.handfollow
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。

在终端里手动运行 `scripts/build.sh` 时，构建完会接着进入 `scripts/deploy.sh`（选设备 → 安装 → 启动）；直接运行 `scripts/deploy.sh` 可以一键构建并部署。Windows 下用 `scripts\build.bat` 和 `scripts\deploy.bat`。

Metro 端口固定为 **8096**（`Index.ets` 和 `entry/hvigorfile.ts` 两处一致，和其它 demo 错开）：

```bash
npx react-native start --port 8096
hdc rport tcp:8096 tcp:8096
hdc shell aa force-stop com.example.handfollow && hdc shell aa start -a EntryAbility -b com.example.handfollow
```

## 两个场景页

两个页面在任何形态下都是同一个样子：核心控件固定在右侧。右手握持时用起来正常；换成左手单手握持，页签栏、悬浮按钮、工具栏和「导出」都在拇指够不着的另一头。屏幕越宽越明显（折叠态外屏上已经能看出左侧空着一截，展开态和平板上更远）。下面的尺寸按 Pura X Max 的窗口尺寸推算（折叠态约 460 × 672vp、展开竖屏约 665 × 940vp、展开横屏约 940 × 665vp）；Mate XT 等其它机型现象相同，实测后在本页补充数字。

### 场景 1：资讯首页（`src/screens/FeedScreen.tsx`）

顶部标题栏，下面是信息流，内容随页签切换（首页 / 关注 / 视频 / 我的）。底部靠右是一组悬浮控件：

- **悬浮页签栏**：胶囊形，四个页签带图标和文字，停靠在右下角。
- **悬浮按钮「＋」**：蓝色圆钮，贴着右缘停在页签栏上方。点开后出现发布动态的底部弹层，输入文字点「发布」，新动态插到当前页签信息流的最上面；在「我的」页签里能看到全部已发布的内容。

**现象一：悬浮页签固定在右下角。** 页签栏宽约 304vp（每项 72vp），离右边缘 16vp。折叠态外屏上它左侧空出约 140vp，展开竖屏上空出约 345vp；最左边的「首页」离左边缘也至少有 140vp，左手拇指很难点到。

**现象二：悬浮按钮固定贴右缘。** 56vp 圆钮，离右边缘 16vp，停在页签栏上方 16vp，在整页的最右下角。

**现象三：换手后什么都不变。** 换成左手握持、或者一直用左手点按，页签栏和悬浮按钮仍停在右侧。

### 场景 2：图片编辑（`src/screens/EditorScreen.tsx`）

中间是自绘的“照片”预览，底部是工具栏：裁剪 / 滤镜 / 调节 / 旋转，以及主操作「导出」。点裁剪、滤镜、调节会在工具栏上方展开一行选项（裁剪比例、滤镜、亮度），再点一次收起；旋转每点一次顺时针转 90°；点「导出」后页面顶部出现两秒的提示。

**现象一：工具栏整组停靠在右端。** 四个工具各 64vp，加上「导出」和内边距一共约 350vp，全部贴右排列。折叠态外屏上工具栏左侧空出约 110vp，展开竖屏上空出约 315vp；「导出」在最右端，是这一页离左手最远的控件。

**现象二：子面板也靠右。** 裁剪比例、滤镜、亮度这些选项和工具栏对齐，停在右半边。

**现象三：换手后什么都不变。**

## 场景范围

对应《大屏应用 UX 体验标准》3.3.1.1「按钮易点击」（必须）：

- 页面布局满足折叠屏 / 平板等大屏设备持握时拇指的易操作性，高频操作的控件，例如导航、悬浮按钮、工具栏的核心操作等，避开难交互区域。

跟手的做法对应设计规范「智感握姿」：

- 系统能感知两种状态：**握持手**（设备当前被哪只手握着）和**交互手**（用户当前用哪只手在屏幕上操作）。
- 只让“高频且单手难触达”的组件跟手。本 demo 里是悬浮页签栏、悬浮按钮、工具栏连同它的子面板；返回键、搜索这类不在此列。
- 组件跟手位移到易操作区后，功能、状态、行为都与原来完全一致；成组的组件整组迁移，组内顺序和间距不变。
- 跟手组件的移动不要过于频繁，不移动用户正按着的目标，也不打断进行中的操作。
- 移动方式：贴边的组件从屏外绕行到对侧；在底部或较宽的组件，直接在屏内平移过去。悬浮组件跟手时垂直高度不变，侧边距左右一致。
- 动效：组件出场位移动画、从屏幕外移出或移入的动画都用弹性曲线（具体参数见 skill 引用的设计规范）。

以下不在本 demo 范围内：来电横幅那种“原位置不动、在握持手一侧再加一组同功能按钮”的做法；低频 / 非操作类组件、广告 / 诱导类组件；控件放在顶部难触达区的静态布局问题。

## 验收标准

- [ ] 右手握持（或用右手点按）时，两页与现在完全一致：页签栏停靠右下角，悬浮按钮贴右缘，工具栏整组靠右。
- [ ] 换成左手握持后（机型不支持握持手识别时，用左手连续点按屏幕几次）：资讯首页的悬浮页签整体平移到左侧，组内顺序和间距不变；悬浮按钮从右侧滑出屏幕外，再从左侧滑入，垂直位置不变，左右边距一致；图片编辑的工具栏连同上方的子面板整组移到左侧，顺序和间距不变。
- [ ] 换回右手后，按同样的方式回到右侧。
- [ ] 跟手过程不打断操作：资讯页的当前页签、信息流滚动位置、已发布的内容保持；发布弹层打开时输入到一半的文字不丢。编辑页当前展开的工具，以及滤镜、亮度、裁剪、旋转的设置和导出计数保持。控件在原来的组件上换位置，不靠卸载重挂。
- [ ] 手指正按在页签、悬浮按钮或工具上时不移动，松开后再移。
- [ ] 移动有过渡动画：页签栏和工具栏在屏内平移过去，悬浮按钮从屏外绕行；没有闪现和跳变。
- [ ] 设备放在桌上没有握持、或双手握持时，按交互手决定（用哪只手点就跟到哪一侧）；两种状态都拿不到时保持默认的右侧布局，页面不报错、不闪动。
- [ ] 进入页面或冷启动时如果已经知道握持手 / 交互手，控件直接出现在对应一侧，不在右侧闪一下再移过去。
- [ ] 折叠态（外屏）、展开竖屏、展开横屏下以上各条都成立；转屏、折展前后跟手状态保持。
- [ ] 不支持这项能力的机型上保持默认布局，不报错。
- [ ] 平板、其它机型：没有对应设备时标记 `not_verified`。

建议先用右手握持走一遍两个页面（点页签、发布一条动态、调一下滤镜和亮度、导出一次），再换成左手握持逐项核对；最后放回桌上用左右手各点几下，看是否按交互手切换。
