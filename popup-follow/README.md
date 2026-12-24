# RN 弹窗跟手 Demo（问题态）

用于验证 `harmonyos-rn-multi` skill 的「弹窗跟手」场景（对应《大屏应用 UX 体验标准》的「弹框易操作」：由特定上下文内容或特定控件元素触发的弹出框，位置应跟随触发元素）：文件页和聊天页的弹窗在任何窗口尺寸下都固定出现在窗口底部或正中，宽屏上离触发它的按钮、图标、气泡很远，需要依据 skill 修好。
本工程是**问题态基线**，不要把它当成正确写法的参考。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-harmony@0.82.36`
- 弹窗、标题栏、图标都是 RN core 自绘，没有第三方 UI 库，没有桥接
- bundleName：`com.example.popupfollow`，应用名：弹窗跟手Demo

## 目录结构

```
popup-follow/
├── App.tsx                       # 入口；用 state 在入口页和两个场景页之间切换
├── index.js                      # AppRegistry.registerComponent('PopupFollow')
├── src/
│   ├── screens/
│   │   ├── HomeScreen.tsx        # 入口页：两个场景入口
│   │   ├── FileScreen.tsx        # 场景 1：文件（卡片网格，四个弹窗）
│   │   └── ChatScreen.tsx        # 场景 2：聊天（长按气泡弹菜单）
│   ├── components/
│   │   ├── Header.tsx            # 自绘标题栏
│   │   ├── ActionSheet.tsx       # 贴窗口底部的操作面板（页面内浮层）
│   │   ├── ConfirmDialog.tsx     # 屏幕正中的确认弹窗（RN Modal）
│   │   └── ContextMenu.tsx       # 屏幕正中的菜单（RN Modal）
│   ├── data.ts                   # 静态演示数据（文件、聊天消息）
│   ├── theme.ts                  # 颜色与尺寸常量
│   └── types.ts
├── harmony/                      # RNOH 宿主工程（@react-native-oh/react-native-harmony-cli init-harmony 生成）
└── scripts/build.sh              # 命令行构建：bundle → ohpm install → assembleHap
```

## 基线与修改对比

本工程位于 git 仓库 `PigBomber/rn-sample` 的 `popup-follow/` 目录，`main` 分支保存问题态基线。适配时从 `main` 新建分支再修改，用 `git diff main` 查看修改点。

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
hdc shell aa start -a EntryAbility -b com.example.popupfollow
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。

Metro 端口固定为 **8092**（`Index.ets` 和 `entry/hvigorfile.ts` 两处一致，和其它 demo 错开）：

```bash
npx react-native start --port 8092
hdc rport tcp:8092 tcp:8092
hdc shell aa force-stop com.example.popupfollow && hdc shell aa start -a EntryAbility -b com.example.popupfollow
```

## 两个场景页

两个页面的弹窗都没有读取窗口尺寸，也没有关心触发它的元素在哪里，任何形态下都是同一套手机写法。问题只在**展开态**看得到；折叠态（外屏约 459vp 宽）下两页都是正常的手机样式。

### 场景 1：文件（`src/screens/FileScreen.tsx`）

标题栏右侧是「排序」「更多」两个按钮，下面是 16 个文件卡片的网格：窗口宽 < 600vp 两列、< 840vp 三列、否则四列。每张卡片有类型角标、文件名、大小和修改时间，右下角是删除和更多两个图标。

四个弹窗：

| 触发 | 弹窗 | 内容 |
| --- | --- | --- |
| 标题栏「排序」 | 贴窗口底部的操作面板 | 排序方式：名称 / 修改时间 / 大小，选中项带勾，选择后列表重排 |
| 标题栏「更多」 | 贴窗口底部的操作面板 | 显示隐藏文件 / 回收站 / 导出全部 |
| 卡片「更多」图标 | 贴窗口底部的操作面板 | 标题是文件名；分享 / 复制到 / 移动到 / 添加到收藏 |
| 卡片「删除」图标 | 屏幕正中的确认弹窗（带遮罩） | 删除「文件名」？取消 / 删除；删除后卡片消失 |

### 场景 2：聊天（`src/screens/ChatScreen.tsx`）

18 条左右交替的气泡，底部是可以输入和发送的输入栏（发送后消息追加在列表末尾）。

长按任意气泡，弹出屏幕正中的菜单（带遮罩）：复制 / 回复 / 引用 / 收藏 / 删除 / 多选；选「删除」后这条消息消失。

## 场景范围

对应《大屏应用 UX 体验标准》「弹框易操作」（推荐，适用折叠屏、平板、电脑）：

- 应用内由特定上下文内容或特定控件元素触发的弹出框，建议弹出框位置跟随其触发元素，例如点击某个按钮触发的弹出框、长按某一段文本后触发的菜单。
- 默认带出输入键盘的弹出框、没有上下文关联性的弹出框不要求跟随。本 demo 不含这两类。
- 测试方法：触发跟手弹出框，检测弹出框位置是否跟手。
- 跟手弹出框样式适用于窗口宽度和高度都不小于 600vp 的情况；更小的窗口沿用原有形态。

## 验收标准

- [ ] 折叠态（外屏约 459vp 宽）：两页的弹窗保持现有形态和操作不变（底部操作面板、正中确认弹窗、正中菜单）。
- [ ] 展开竖屏（约 665 × 940vp）和展开横屏（约 940 × 665vp）：文件页的「排序」「更多」、卡片「更多」、卡片「删除」，以及聊天页长按气泡的菜单，都出现在触发它的按钮 / 图标 / 气泡旁边：默认与触发元素左右居中对齐，一侧放不下时靠近窗口边缘对齐；整块弹窗在窗口内，不压状态栏和导航条；下方放不下时改到触发元素上方。
- [ ] 弹窗的内容和交互不变：条目、选中态、删除的红色、点弹窗外部关闭；排序、删除等操作结果与现在一致。
- [ ] 弹窗打开期间折展、旋转或拖动分屏：弹窗仍贴着触发元素（按新窗口重新定位），不停在旧坐标上，也不被裁掉；弹窗打开期间滚动列表，弹窗随触发元素移动或关闭，不停在半空。
- [ ] 聊天页输入栏的键盘避让、两页在折叠态下的表现不退化。

建议在折叠屏上按「展开竖屏 → 展开横屏 → 折叠 → 分屏」逐项勾选；文件页分别点四个位置的触发元素（标题栏右上角、网格左上、右下、滚动后的卡片），聊天页分别长按最上面、正中、最下面的左右气泡。

## 给适配模型的任务书

> 你是 React Native for OpenHarmony 的一多适配工程师。工程位于本目录，请依据 `harmonyos-rn-multi` skill 把文件页和聊天页的弹窗跟手适配好，达到「验收标准」的全部条目。
>
> - 按 skill 的流程先判定输入模式、锁定版本，再定位首个错误点。
> - 不升级 RN / RNOH 版本，不引入新的第三方依赖；只改 JS/TS，`harmony/` 不用动。
> - 阈值、间距、尺寸等数值来自本 README、现有代码常量或 skill 引用的设计标准，不要自己发明平台规范。
> - 交付时说明首个错误链路和修改文件，并逐条报告验收结果；没有真机证据的条目标记 `not_verified`。

## 说明

- 基线尚未在真机上逐项核对，核对后在本节补充各形态的实测数字。
- 页面根的 `SafeAreaView` 和入口页标题栏都显式写了 `paddingLeft: 0`、`paddingRight: 0`：不写时 RNOH 的 core `SafeAreaView` 在横屏会把摄像头孔的避让区当成整高的左右 inset（41.5vp），页面连同标题栏窄一截。
- 聊天页的输入栏用 `KeyboardAvoidingView` 避让软键盘（RNOH 宿主不会为软键盘缩小窗口）。这部分在基线里应当是可用的，不属于本场景的问题。
