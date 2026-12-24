# RN 界面图标 Demo（问题态）

用于验证 `harmonyos-rn-multi` skill 的「界面图标」场景：宽屏适配时应通过延伸布局露出更多图标入口，并避免页面内图标的放大倍数超过标准要求。本工程两个页面的图标尺寸都跟着窗口宽度走，折叠屏展开后图标是折叠态的 1.5～2 倍；一排放几个入口又是写死的，宽屏上露出的入口并不比折叠态多。需要依据 skill 修好。
本工程是**问题态基线**，不要把它当成正确写法的参考。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-harmony@0.82.36`
- 只依赖 RN core，标题栏、入口、工具栏、图标全部是自绘组件，没有第三方 UI 库，没有桥接
- bundleName：`com.example.uiicons`，应用名：界面图标Demo

## 目录结构

```
ui-icons/
├── App.tsx                        # 入口；用 state 在入口页、两个场景页和入口的二级页之间切换
├── index.js                       # AppRegistry.registerComponent('UiIcons')
├── src/
│   ├── screens/
│   │   ├── HomeScreen.tsx         # 入口页：两个场景入口
│   │   ├── QuickEntriesScreen.tsx # 场景 1：生活服务首页的快捷入口（16 个）
│   │   ├── EntryDetailScreen.tsx  # 点某个入口后进入的二级页
│   │   └── EditorScreen.tsx       # 场景 2：图片编辑（底部工具栏 12 个工具）
│   ├── components/
│   │   ├── Header.tsx             # 自绘标题栏
│   │   └── IconTile.tsx           # 自绘图标：宽、高相同的一块圆角方形，中间是字形
│   ├── data.ts                    # 静态演示数据（16 个入口、12 个工具）
│   ├── theme.ts                   # 颜色与尺寸常量
│   └── types.ts
├── harmony/                       # RNOH 宿主工程（@react-native-oh/react-native-harmony-cli init-harmony 生成）
└── scripts/build.sh               # 命令行构建：bundle → ohpm install → assembleHap
```

## 基线与修改对比

本工程位于 git 仓库 `PigBomber/rn-sample` 的 `ui-icons/` 目录，`main` 分支保存问题态基线。适配时从 `main` 新建分支再修改，用 `git diff main` 查看修改点。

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
hdc shell aa start -a EntryAbility -b com.example.uiicons
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。

Metro 端口固定为 **8094**（`Index.ets` 和 `entry/hvigorfile.ts` 两处一致，和其它 demo 错开）：

```bash
npx react-native start --port 8094
hdc rport tcp:8094 tcp:8094
hdc shell aa force-stop com.example.uiicons && hdc shell aa start -a EntryAbility -b com.example.uiicons
```

## 两个场景页

两个页面在**折叠态（外屏约 459vp 宽）下看着是正常的手机样式**；展开后图标明显变大，一排的入口数量却没变。下面的尺寸按窗口宽度推算（Pura X Max：折叠态约 459vp、展开竖屏约 665vp、展开横屏约 940vp）。

### 场景 1：快捷入口（`src/screens/QuickEntriesScreen.tsx`）

「生活服务」首页有 16 个快捷入口（图标 + 名称），一排固定 4 个，共 4 排，可以上下滚动。点任意入口进入它的二级页。

**现象**：图标宽度取格子宽度的 44%，而格子宽度是窗口宽度减去左右留白后均分成 4 份，所以图标随窗口变宽：

| 形态 | 格子宽度 | 图标宽高 | 相对折叠态 | 一排几个 |
| --- | --- | --- | --- | --- |
| 折叠态（约 459vp） | 约 107vp | 约 47vp | — | 4 |
| 展开竖屏（约 665vp） | 约 158vp | 约 70vp | 约 1.48 倍 | 4 |
| 展开横屏（约 940vp） | 约 227vp | 约 100vp | 约 2.12 倍 | 4 |

任何形态下一排都是 4 个，宽屏多出来的宽度全部分给了这 4 个格子。

### 场景 2：工具栏（`src/screens/EditorScreen.tsx`）

「图片编辑」页底部是工具栏，12 个工具里一排只放前 5 个，其余 7 个收在「更多」里（点「更多」在工具栏上方展开，点某个工具后收起）。点某个工具会选中它（图标带浅色底、名称变蓝）。

**现象**：图标尺寸按「24 × 窗口宽度 ÷ 375」换算，一排可见的工具数固定：

| 形态 | 图标宽高 | 相对折叠态 | 一排可见 |
| --- | --- | --- | --- |
| 折叠态（约 459vp） | 约 29vp | — | 5 个 + 更多 |
| 展开竖屏（约 665vp） | 约 43vp | 约 1.45 倍 | 5 个 + 更多 |
| 展开横屏（约 940vp） | 约 60vp | 约 2.05 倍 | 5 个 + 更多 |

## 场景范围

对应多设备体验标准的界面图标条款（`SPEC-12` 界面图标大小合规、`SPEC-13` 大屏设备图标文字大小适中）和「宽屏图标延伸」：

- 页面图标指导航、工具栏、列表项、快捷入口等的图标；启动图标、内容配图和视频封面不在其内。
- 图标本体的宽、高在手机、折叠屏、平板上不小于 8vp（推荐不小于 12vp）。
- 折叠屏展开态的图标大小是折叠态的 1～1.2 倍；平板上是直板机的 1～1.5 倍。
- 一排图标的数量（建议）：双折叠展开态横竖屏、平板竖屏不超过 8 个；三折叠三屏态横屏、平板横屏不超过 13 个；智慧屏不超过 12 个。
- 还有更多同类入口时，宽屏上应随可用宽度露出更多入口；入口已全部可见时只需优化间距，不必新增图标或强改成滚动。固定导航和必须常显的操作保留原有交互。
- 图标的点击热区、启动图标不在本 demo 范围内。

## 验收标准

- [ ] 折叠态（外屏约 459vp 宽）：两页保持现在的入口数量和操作——快捷入口一排 4 个，工具栏一排 5 个加「更多」；图标本体不小于 8vp。
- [ ] 展开竖屏（约 665 × 940vp）和展开横屏（约 940 × 665vp）：两页的图标本体都不超过折叠态同一图标的 1.2 倍。
- [ ] 展开态露出更多入口：快捷入口一排的入口数比折叠态多（一排建议不超过 8 个），16 个入口都还在页面上、顺序不变；工具栏一排完整可见的工具比 5 个多（建议不超过 8 个），放不下的仍能通过「更多」到达，顺序不变。
- [ ] 点击结果不变：点哪个入口就进哪个入口的二级页；点哪个工具就选中哪个工具，选中态可见；「更多」能展开、收起。
- [ ] 折展、旋转或拖动分屏后：选中的工具、「更多」的开合状态不丢；窗口变窄后末项仍可达（快捷入口能滚到最后一排，工具栏放不下的工具仍能点到）。
- [ ] 分屏窄窗口：图标本体不小于 8vp，入口名称不被截断。
- [ ] 平板、三折叠、智慧屏：没有对应设备时标记 `not_verified`。

建议在折叠屏上按「折叠态 → 展开竖屏 → 展开横屏 → 再折叠」逐项勾选；工具栏页分别点前 5 个工具和「更多」里的工具。

## 给适配模型的任务书

> 你是 React Native for OpenHarmony 的一多适配工程师。工程位于本目录，请依据 `harmonyos-rn-multi` skill 把快捷入口页和工具栏页的图标适配好，达到「验收标准」的全部条目。
>
> - 按 skill 的流程先判定输入模式、锁定版本，再定位首个错误点。
> - 不升级 RN / RNOH 版本，不引入新的第三方依赖；只改 JS/TS，`harmony/` 不用动。
> - 阈值、间距、尺寸等数值来自本 README、现有代码常量或 skill 引用的设计标准，不要自己发明平台规范。
> - 交付时说明首个错误链路和修改文件，并逐条报告验收结果；没有真机证据的条目标记 `not_verified`。

## 说明

- 基线尚未在真机上逐项核对，核对后在本节补充各形态的实测数字。
- 图标是自绘组件：图标本体指 `IconTile` 画的那块圆角方形，不是中间的字形。
- 入口二级页上的大图标、标题栏的返回箭头和各处文字都是固定尺寸，不属于本场景的问题。
- 页面根的 `SafeAreaView` 和入口页标题栏都显式写了 `paddingLeft: 0`、`paddingRight: 0`：不写时 RNOH 的 core `SafeAreaView` 在横屏会把摄像头孔的避让区当成整高的左右 inset（41.5vp），页面连同标题栏窄一截。
