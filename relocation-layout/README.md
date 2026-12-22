# RN 高效布局 Demo（问题态）

用于验证 `harmonyos-rn-multi` skill 的「宽屏左右布局」场景（对应原生「挪移布局 RESP-03」里的音乐播放、边看边评两个业务场景）：宽屏上两个页面都没有把歌词、评论区挪到右侧，需要依据 skill 修好。
本工程是**问题态基线**，不要把它当成正确写法的参考。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-harmony@0.82.36`
- 标题栏、封面、图标全部是 RN core 自绘；短视频页用 `@react-native-ohos/react-native-video@6.15.1` 播放在线片源（需联网）
- bundleName：`com.example.relocationlayout`，应用名：高效布局Demo

## 目录结构

```
relocation-layout/
├── App.tsx                        # 入口；用 state 在入口页和两个场景页之间切换
├── index.js                       # AppRegistry.registerComponent('RelocationLayout')
├── src/
│   ├── components/Header.tsx      # 自绘标题栏
│   ├── data.ts                    # 静态演示数据（曲目与歌词、评论、片源）
│   ├── screens/
│   │   ├── HomeScreen.tsx         # 入口页：两个场景入口
│   │   ├── MusicScreen.tsx        # 场景 1：音乐播放
│   │   └── ShortVideoScreen.tsx   # 场景 2：短视频 + 评论
│   ├── theme.ts                   # 颜色与尺寸常量
│   └── types.ts
├── harmony/                       # RNOH 宿主工程（@react-native-oh/react-native-harmony-cli init-harmony 生成）
└── scripts/build.sh               # 命令行构建：bundle → ohpm install → assembleHap
```

## 基线与修改对比

本工程位于 git 仓库 `PigBomber/rn-sample` 的 `relocation-layout/` 目录，`main` 分支保存问题态基线。适配时从 `main` 新建分支再修改，用 `git diff main` 查看修改点。

含签名信息的 `harmony/build-profile.json5`、依赖目录、构建产物和生成的 bundle 都已在 `.gitignore` 中忽略，不要提交。

## 构建、签名与运行

前置：Node ≥ 20、DevEco Studio（本工程用 26.0.0 / API 26 构建）。

```bash
npm install            # 已配置项目级 .npmrc，走华为云镜像
scripts/build.sh       # 生成 bundle、ohpm install、构建 debug HAP
```

构建的 PreBuild 阶段会自动执行 RNOH 的 `link-harmony`，把视频库的原生部分接进宿主，并重新生成 `RNOHPackagesFactory.ets` / `autolinking.cmake` 等文件，这些生成物不要手改。

真机需要签名，签名只能由开发者在 DevEco Studio 里完成一次：

1. 用 DevEco Studio 打开 `harmony/` 目录，等待同步完成。
2. `File > Project Structure > Signing Configs`，勾选 `Support HarmonyOS` 和 `Automatically generate signature`，登录后点 OK。
   签名信息会写进 `harmony/build-profile.json5`。
3. 之后可以直接在 DevEco 里 Run，也可以命令行 `scripts/build.sh` 后用 hdc 安装：

```bash
hdc install harmony/entry/build/default/outputs/default/entry-default-signed.hap
hdc shell aa start -a EntryAbility -b com.example.relocationlayout
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。

Metro 端口固定为 **8088**（`Index.ets` 和 `entry/hvigorfile.ts` 两处一致，和其它 demo 错开）：

```bash
npm start -- --port 8088
hdc rport tcp:8088 tcp:8088
hdc shell aa force-stop com.example.relocationlayout && hdc shell aa start -a EntryAbility -b com.example.relocationlayout
```

## 两个场景页

### 场景 1：音乐播放（`src/screens/MusicScreen.tsx`）

标题栏下面从上到下是：方形封面、歌曲名和歌手、进度条、上一首 / 播放 / 下一首、歌词列表。播放是用计时器模拟的，歌词随进度高亮并自动滚动；手指碰过歌词后不再自动滚动，点任意一行会跳到那一句并恢复跟随。页面在任何形态下都是这一种上下排列，封面边长取「窗口宽度减留白」和「窗口高度的 34%」里较小的那个。

**现象**（全展开横屏）：

- 封面、歌名、进度、控件、歌词竖着挤在屏幕中间，封面两侧各空出三百五十多 vp，宽度没有被利用。
- 歌词区被上方内容压到约 134vp 高，一屏只能看到三行。
- 折叠态、竖屏展开态下看起来是正常的手机布局（这两种形态本来就该上下排列）。

### 场景 2：短视频（`src/screens/ShortVideoScreen.tsx`）

视频铺满整个窗口（状态栏和导航指示条下面也是视频），按原比例完整显示，页面没有标题栏；左上角是浮在视频上的返回键，右下角是赞 / 评论 / 分享，左下角是文案，底部一条细进度线，点画面暂停或继续。点「评论」弹出评论面板（标题 + 列表 + 输入行），面板从底部弹出、盖住画面下方约 60%；输入后点「发送」会插到列表最前面。评论入口不看窗口尺寸，任何形态都是底部面板。

**现象**（全展开横屏）：

- 点「评论」后面板仍然从底部盖上来（高约 332vp），视频只剩上面约 220vp 的一条，没法边看边评。
- 折叠态、竖屏展开态下是正常的（这两种形态本来就该是底部面板）。

## 验收标准

两个页面都用**内容区父容器的实测宽高**判断（音乐页是标题栏以下的内容区，短视频页是整屏的视频区；W、H 取 `onLayout` 的值，单位 vp），宽或高任意一个变化都要重新判断；不按整个窗口的宽度断点判断，也不按机型或折叠状态判断。

通用要求（两个场景页都适用）：

- [ ] 左右布局下两栏等高、占满内容区高度；左右各自的滚动区有明确的可滚动高度，不随内容无限撑高，也不被压成 0。
- [ ] 横竖屏、折展、分屏导致形态切换时页面不重建：播放状态、滚动位置、打开状态都保留（细项见下）。
- [ ] 不满足左右布局条件时沿用原来的上下排列，和现在看到的一致。

场景 1：音乐播放

- [ ] W ≥ 600vp 且 H/W < 1.2 时改为左右布局：左侧是播放区（封面、曲目信息、进度条、播放控件作为一个整体），右侧是可滚动的歌词区。两栏宽度没有规定，按封面和歌词的展示需要分配，交付时写明取值依据。
- [ ] 其余情况（W < 600vp 或 H/W ≥ 1.2）保持上下排列：歌词在封面下方可滚动，播放控件保持可见。竖屏展开态宽度够 600 但高宽比大，必须仍是上下排列。
- [ ] 左右布局下两侧不再有大片空白，歌词区高度占满内容区。
- [ ] 切换布局时播放状态不变（在播 / 暂停、当前曲目、进度），歌词滚动位置保留（手动滚过的不跳回），跟随状态保留。
- [ ] 上下排列时封面不把控件挤出屏幕，歌词区可滚动。

场景 2：短视频

- [ ] 700vp ≤ W < 1000vp 且 H/W < 1.2 时评论在右侧：右栏最宽 400vp（这是上限，不是固定宽），视频区占剩余宽度，视频随可用空间变小并按原比例完整显示（不裁剪、不拉伸）。
- [ ] W ≥ 1000vp 且 H/W < 1.2 时视频与评论按净宽 3:2 分配（去掉间距后）。本机到不了这个宽度，可以标 `not_verified`。
- [ ] W < 700vp 或 H/W ≥ 1.2 时评论仍从底部覆盖，高度 60%，和现在一致。
- [ ] 关闭评论后释放占位：视频区恢复到整个内容区宽度；再打开按当时的尺寸重新选形态。
- [ ] 形态切换时评论保持打开：已打开的评论不会关掉，不会同时出现右侧栏和底部面板，也不会留下空栏；已发的评论、输入框里的草稿都还在。
- [ ] 打开 / 关闭评论、形态切换的过程中视频不中断、进度连续（播放器不重建）。
- [ ] 右侧形态下标题在左、关闭按钮在右且可点；评论列表可滚动；输入行在底部可达，不被导航指示条挡住。

建议在 Pura X Max 上按「折叠态竖屏 → 展开态竖屏 → 展开态横屏 → 折展来回 → 分屏」逐项勾选；两个页面在展开态横屏（窗口约 940 × 665vp）下都应进入左右布局，在竖屏展开态（窗口约 665 × 940vp）下都应保持上下排列。

## 给适配模型的任务书

> 你是 React Native for OpenHarmony 的一多适配工程师。工程位于本目录，请依据 `harmonyos-rn-multi` skill 把两个场景页的宽屏左右布局适配好，达到「验收标准」的全部条目。
>
> - 按 skill 的流程先判定输入模式、锁定版本，再定位首个错误点。
> - 不升级 RN / RNOH 版本，不引入新的第三方依赖，不改动 `harmony/` 宿主（除非 skill 判定必须）。
> - 阈值、宽高比、栏宽等数值来自本 README 或 skill 引用的业务规格，不要自己发明平台规范。
> - 交付时说明每页的首个错误链路和修改文件，并逐条报告验收结果；没有真机证据的条目标记 `not_verified`。

## 说明

- 已装到 Pura X Max（密度 2.75）实测。竖屏展开态：音乐页封面 319vp、歌词区高 314vp；短视频页评论面板高 495.6vp，输入行在导航指示条之上。横屏展开态（窗口约 940 × 665vp）：音乐页封面 226vp、歌词区高 134.5vp；短视频页评论面板高 332.4vp、从底部盖住。数字都和上文一致。
- 封面边长里的 `0.34`、评论面板的 `60%`、页面留白 `24` 都是演示用的业务常量，不是平台规范。
- 歌词是演示用的原创占位文案；片源是华为云上的公开 mp4（1920×1080），和画中画 demo 用的是同一个。
- 歌词滚动位置保存在歌词 `ScrollView` 自己手里，输入草稿保存在评论面板组件内部：形态切换时如果重建了这些节点，状态会丢，验收时专门看这两项。
- `harmony/build-profile.json5` 含签名信息，已被 `harmony/.gitignore` 忽略；模板见 `harmony/build-profile.template.json5`。
