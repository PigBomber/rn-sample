# RN 弹出框大小 Demo（问题态）

用于验证 `harmonyos-rn-multi` skill 的「弹出框大小适中」场景（对应《大屏应用 UX 体验标准》3.2.1.3「弹出框大小适中」：弹出框应随设备与窗口尺寸合理调整，避免过大遮挡或过小影响操作）：商城页和个人主页页的四个弹窗都没有考虑设备形态和窗口尺寸——有的随窗口一起放大、有的在矮窗口里被截断、有的写死了尺寸装不下内容，需要依据 skill 修好。
本工程是**问题态基线**，不要把它当成正确写法的参考。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-harmony@0.82.36`
- 弹窗、标题栏、图标都是 RN core 自绘，没有第三方 UI 库，没有桥接
- bundleName：`com.example.popupsize`，应用名：弹出框大小Demo

## 目录结构

```
popup-size/
├── App.tsx                       # 入口；用 state 在入口页和两个场景页之间切换
├── index.js                      # AppRegistry.registerComponent('PopupSize')
├── src/
│   ├── screens/
│   │   ├── HomeScreen.tsx        # 入口页：两个场景入口
│   │   ├── MallScreen.tsx        # 场景 1：商城（搜索框、活动入口、优惠券、商品网格，两个弹窗）
│   │   └── ProfileScreen.tsx     # 场景 2：个人主页（资料卡、动态列表，两个弹窗）
│   ├── components/
│   │   ├── Header.tsx            # 自绘标题栏
│   │   ├── PromoDialog.tsx       # 活动图文弹窗（页面内浮层）
│   │   ├── CouponDialog.tsx      # 优惠券详情弹窗（页面内浮层）
│   │   ├── EditProfileDialog.tsx # 编辑资料弹窗（RN Modal）
│   │   └── FilterDialog.tsx      # 筛选动态弹窗（RN Modal）
│   ├── data.ts                   # 静态演示数据（活动、优惠券、商品、资料、动态、筛选项）
│   ├── theme.ts                  # 颜色与尺寸常量
│   └── types.ts
├── harmony/                      # RNOH 宿主工程（@react-native-oh/react-native-harmony-cli init-harmony 生成）
└── scripts/build.sh              # 命令行构建：bundle → ohpm install → assembleHap
```

## 基线与修改对比

本工程位于 git 仓库 `PigBomber/rn-sample` 的 `popup-size/` 目录，`main` 分支保存问题态基线。适配时从 `main` 新建分支再修改，用 `git diff main` 查看修改点。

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
hdc shell aa start -a EntryAbility -b com.example.popupsize
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。

Metro 端口固定为 **8093**（`Index.ets` 和 `entry/hvigorfile.ts` 两处一致，和其它 demo 错开）：

```bash
npx react-native start --port 8093
hdc rport tcp:8093 tcp:8093
hdc shell aa force-stop com.example.popupsize && hdc shell aa start -a EntryAbility -b com.example.popupsize
```

## 两个场景页

两个页面的弹窗都没有读取窗口尺寸，也没有考虑设备形态。问题在**折叠态、展开态横屏、展开竖屏**下各不相同，见本节末尾的「问题表现」（Pura X Max 实测；窗口尺寸：折叠态 459.6×672vp，展开竖屏 664.7×939.6vp，展开横屏 939.6×664.7vp）。

### 场景 1：商城（`src/screens/MallScreen.tsx`）

搜索框下面是「周年庆」活动入口，再往下是三张优惠券和一个商品网格（窗口宽 < 600vp 两列、< 840vp 三列、否则四列）。两个弹窗都挂在页面根节点下、显示在窗口正中。

| 触发 | 弹窗 | 内容 |
| --- | --- | --- |
| 活动入口「周年庆」 | 活动图文弹窗（带遮罩） | 3:2 的活动头图 + 标题 + 活动时间 + 四行说明 +「立即抢购」 |
| 任意一张优惠券 | 优惠券详情弹窗（带遮罩） | 券面（金额、门槛、适用范围）+ 有效期 + 适用商品 + 使用规则 +「立即使用」；点「立即使用」后列表里这张券变成「已使用」 |

### 场景 2：个人主页（`src/screens/ProfileScreen.tsx`）

资料卡（头像、昵称、简介、动态 / 关注 / 粉丝）下面是「筛选动态」按钮和动态列表。

| 触发 | 弹窗 | 内容 |
| --- | --- | --- |
| 标题栏「编辑资料」 | 编辑资料弹窗（RN Modal，带遮罩） | 头像、昵称输入框、简介输入框、性别、生日、所在地、手机号 +「取消」「保存」；保存后资料卡跟着更新 |
| 「筛选动态」按钮 | 筛选动态弹窗（RN Modal，带遮罩） | 类型（多选）、发布时间、排序三组选项 +「重置」「确定」；确定后列表按条件过滤排序，按钮上显示已选条件数 |

### 问题表现（Pura X Max 实测；展开竖屏一列仍是推算）

| 弹窗 | 折叠态（窗口高 672vp） | 展开竖屏（窗口高 940vp） | 展开横屏（窗口高 665vp） |
| --- | --- | --- | --- |
| 活动图文 | 约 391×516vp，完整（推算） | 约 565×633vp，高度约为折叠态的 1.23 倍（推算） | 798.5×744.7vp，顶边在 y=−40、底边 704.7：头图 532.4vp 高，「立即抢购」下沿 685.1 在窗口外，右上角关闭按钮整个在屏幕外 |
| 优惠券详情 | 327×464vp：使用规则只露到第 4 条，「立即使用」被裁掉 | 同左 | 327.3×464vp，同左；宽度不到窗口的三分之一 |
| 编辑资料 | 320×756.4vp，顶边在 y=−42.2、底边 714.2：标题和「取消 / 保存」都在屏幕外；弹出键盘（高 297.1vp）后弹窗顶边被顶到 y=−190.9，下半截压在键盘下 | 完整（推算） | 320×756.4vp，顶边 y=−45.8、底边 710.5，标题和按钮在屏幕外；弹出键盘（高 297.1vp）后顶边 y=−194.5 |
| 筛选动态 | 320×537.5vp（窗口的 80%），y=67.3～604.7，完整 | 约 320×752vp，为折叠态的 1.4 倍，又窄又高（推算） | 320×531.6vp（窗口的 80%），完整 |

## 场景范围

对应《大屏应用 UX 体验标准》3.2.1.3「弹出框大小适中」（必须，适用折叠屏、平板、电脑、智慧屏）：

- 双折叠 / 三折叠展开态弹出框高度为折叠态的 1～1.2 倍；阔折叠设备弹出框高度小于 90% ×（屏幕高度 − 信号栏高度 − 导航栏高度）。
- 平板上弹出框高度为直板机的 1～1.2 倍。
- 电脑设备弹出框最小不低于 360×240vp，最大不超过当前应用窗口尺寸。
- 智慧屏设备弹出框宽度 < 36% 屏幕总宽度，高度 < 80% 屏幕总高度。
- 测试方法：在设备的折叠展开、横竖屏旋转状态下，观测并获取弹出框的大小。

Pura X Max 属于阔折叠设备，上面的折叠屏条款和阔折叠条款都能验证；平板、电脑、智慧屏没有设备时如实标注。弹窗跟随触发元素的位置（「弹框易操作」）和半模态面板的呈现形态不属于本场景。

## 验收标准

- [ ] 折叠态（外屏约 459×672vp）：四个弹窗的标题、正文 / 输入项、底部按钮都完整可见，不被状态栏、导航条或弹窗自身裁掉；内容放不下时能在弹窗内滚动看到全部内容。
- [ ] 展开竖屏（约 665×940vp）和展开横屏（约 940×665vp）：同上，四个弹窗都在窗口内，高度不超过窗口内容区（扣掉状态栏和导航条）的 90%。
- [ ] 折叠态、展开竖屏、展开横屏三种形态下逐个量四个弹窗的高度：展开态的高度不超过折叠态高度的 1.2 倍。
- [ ] 弹窗内容和交互不变：条目、输入框、选中态、按钮颜色和文案、点遮罩关闭；保存资料、使用优惠券、筛选动态的结果与现在一致。
- [ ] 编辑资料弹窗弹出软键盘时，正在输入的输入框和「保存」「取消」按钮可见、可点。
- [ ] 弹窗打开期间折叠展开、旋转或拖动分屏：弹窗尺寸随窗口更新，不关闭；已输入的内容和已选的筛选项不丢。
- [ ] 两个页面在折叠态下的布局、返回和滚动不退化；平板、电脑、智慧屏的条款没有设备时标 `not_verified`。

建议在折叠屏上按「折叠态 → 展开竖屏 → 展开横屏 → 分屏」逐项勾选；编辑资料弹窗分别在不弹键盘、点昵称输入框弹出键盘两种状态下看。

## 给适配模型的任务书

> 你是 React Native for OpenHarmony 的一多适配工程师。工程位于本目录，请依据 `harmonyos-rn-multi` skill 把商城页和个人主页页的四个弹窗适配到「验收标准」的全部条目。
>
> - 按 skill 的流程先判定输入模式、锁定版本，再定位首个错误点。
> - 不升级 RN / RNOH 版本，不引入新的第三方依赖；只改 JS/TS，`harmony/` 不用动。
> - 阈值、间距、尺寸等数值来自本 README、现有代码常量或 skill 引用的设计标准，不要自己发明平台规范。
> - 交付时说明首个错误链路和修改文件，并逐条报告验收结果；没有真机证据的条目标记 `not_verified`。

## 说明

- 折叠态和展开横屏的问题表现已用 `uitest dumpLayout` 实测；展开竖屏，以及折叠态下的两个商城弹窗还没量到，对应数字是推算。平板、电脑、智慧屏没有设备。
- 页面根的 `SafeAreaView` 和入口页标题栏都显式写了 `paddingLeft: 0`、`paddingRight: 0`：不写时 RNOH 的 core `SafeAreaView` 在横屏会把摄像头孔的避让区当成整高的左右 inset（41.5vp），页面连同标题栏窄一截。
- 商城页商品网格的列数、个人主页的动态列表在基线里是正常可用的，不属于本场景的问题。
