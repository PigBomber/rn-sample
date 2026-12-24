# RN 折痕避让 Demo（问题态）

用于验证 `harmonyos-rn-multi` skill 的「折痕避让」场景（对应《折叠屏应用 UX 体验标准》4.1.4 折痕避让）：折叠屏半折（悬停）时，收付款码页的二维码压在折痕区域上，需要依据 skill 修好。
本工程是**问题态基线**，不要把它当成正确写法的参考。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-harmony@0.82.36`
- 标题栏、二维码都是 RN core 自绘，没有第三方 UI 库
- bundleName：`com.example.creaseavoidance`，应用名：折痕避让Demo

## 目录结构

```
crease-avoidance/
├── App.tsx                      # 入口：直接渲染收付款码页，没有首页
├── index.js                     # AppRegistry.registerComponent('CreaseAvoidance')
├── package.json
├── src/
│   ├── data.ts                  # 静态演示数据（付款码、二维码模块图）
│   ├── screens/
│   │   └── CodeScreen.tsx       # 场景：收付款码（二维码 + 码号 + 选项行）
│   └── components/Header.tsx    # 标题栏
├── harmony/
│   └── …                                 # RNOH 宿主工程
└── scripts/build.sh             # 命令行构建：bundle → ohpm install → assembleHap
```

## 基线与修改对比

本工程位于 git 仓库 `PigBomber/rn-sample` 的 `crease-avoidance/` 目录，`main` 分支保存问题态基线。适配时从 `main` 新建分支再修改，用 `git diff main` 查看修改点。

含签名信息的 `harmony/build-profile.json5`、依赖目录、构建产物和生成的 bundle 都已在 `.gitignore` 中忽略，不要提交。

## 构建、签名与运行

前置：Node ≥ 20、DevEco Studio（本工程用 26.0.0 / API 26 构建）。

```bash
npm install            # 已配置项目级 .npmrc，走华为云镜像
scripts/build.sh       # 生成 bundle、ohpm install、构建 debug HAP
```

构建的 PreBuild 阶段会自动执行 RNOH 的 `link-harmony`，重新生成 `RNOHPackagesFactory.ets` / `RNOHPackagesFactory.h` / `autolinking.cmake` / `oh-package.json5`，这几个文件不要手改。

改了 `harmony/` 下的任何文件后，必须重新执行 `scripts/build.sh` 并重新安装；只改页面 JS 时用 Metro 即可。

真机需要签名，签名只能由开发者在 DevEco Studio 里完成一次：

1. 用 DevEco Studio 打开 `harmony/` 目录，等待同步完成。
2. `File > Project Structure > Signing Configs`，勾选 `Support HarmonyOS` 和 `Automatically generate signature`，登录后点 OK。
   签名信息会写进 `harmony/build-profile.json5`。
3. 之后可以直接在 DevEco 里 Run，也可以命令行 `scripts/build.sh` 后用 hdc 安装：

```bash
hdc install harmony/entry/build/default/outputs/default/entry-default-signed.hap
hdc shell aa start -a EntryAbility -b com.example.creaseavoidance
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。

Metro 端口固定为 **8087**（`Index.ets` 和 `entry/hvigorfile.ts` 两处一致，和其它 demo 错开）：

```bash
npm start -- --port 8087
hdc rport tcp:8087 tcp:8087
hdc shell aa force-stop com.example.creaseavoidance && hdc shell aa start -a EntryAbility -b com.example.creaseavoidance
```

## 场景：收付款码（`src/screens/CodeScreen.tsx`）

页面根是 `SafeAreaView`，标题栏「收付款码」没有返回键。中间是一组居中的内容（标题、220vp 的二维码、码号、更新说明，直接放在页面底色上、没有卡片背景），再往下是两行选项（优先支付方式、付款码类型）。这组内容在剩余空间里垂直居中。页面没有读取折叠姿态。

**现象**（半折悬停竖放时）：

- 折痕横穿二维码中下部，二维码有相当一部分落在折痕上。

## 场景范围

对应《折叠屏应用 UX 体验标准》4.1.4：**悬停态**下，上半屏内容由折痕中线向上避让 16vp（3 毫米）、下半屏内容由折痕中线向下避让 40vp（7 毫米）。

验收只看悬停态。展开平放时折痕同样在屏幕中间，这个页面在展开态下仍会压在折痕上，这一项目前不在场景范围内，不算未修好。

## 验收标准

- [ ] 悬停与否只来自设备真实的折叠姿态，不按窗口宽高、宽高比或机型判断；展开态和半折态窗口同宽时表现不同。
- [ ] 分区位置来自折痕的真实上下边界（换算到内容区坐标），不按 50% 或窗口中线；折痕横跨内容区且上下都有可用高度时才上下分区，否则保持普通布局。
- [ ] 折痕中线指折痕矩形的中心线：上半屏内容底边 ≤ 中线 − 16vp，下半屏内容顶边 ≥ 中线 + 40vp，并且两边都不进入折痕带；折痕带本身留空，不放控件、不做热区。折痕带比保护间距宽时不重复叠加，不出现过大空白。
- [ ] 悬停时二维码完整在上半屏、不跨折痕；选项行在下半屏的可用区域内，底部止于导航指示条之上，可以点。
- [ ] 进出悬停、旋转、折展时页面状态保持，二维码不因两套条件分支被重建。
- [ ] 分区随折展、旋转、窗口尺寸变化重新计算，不只在折叠事件里算一次；离开页面后监听释放。
- [ ] 非折叠设备、展开态、折叠态、平板、分屏下页面与现在一致，无退化；半折横放（竖向折痕）时保持普通布局。

建议在折叠屏上按「展开 → 半折悬停竖放 → 展开 → 折叠 → 分屏」逐项勾选。

## 给适配模型的任务书

> 你是 React Native for OpenHarmony 的一多适配工程师。工程位于本目录，请依据 `harmonyos-rn-multi` skill 把收付款码页的折痕避让适配好，达到「验收标准」的全部条目。
>
> - 按 skill 的流程先判定输入模式、锁定版本，再定位首个错误点。
> - 不升级 RN / RNOH 版本，不引入新的第三方依赖。
> - 阈值、时长、尺寸等数值来自本 README、现有代码常量或 skill 引用的设计标准，不要自己发明平台规范。
> - 交付时说明首个错误链路和修改文件，并逐条报告验收结果；没有真机证据的条目标记 `not_verified`。

## 说明

- 基线已装到 HUAWEI Pura X Max（HarmonyOS 7.0 / API 26）核对，展开竖屏下的实测：折痕带 434.2～505.5vp（横贯整宽），二维码 306.9～526.9vp，被折痕带切过中下部；码号 541～562vp、选项行 760～888vp 在折痕带下方。半折竖放与展开竖屏窗口同宽同高、折痕位置相同。
- 二维码是真实可扫的（内容是华为开发者网站地址），用 View 按模块画出来，没有用图片或第三方库。
- 实测中出现过一次：设备横屏启动再转回竖屏后，页面整体变窄、内容不在屏幕里居中。那是 RNOH `SafeAreaView` 转屏后多出一个右内边距造成的（竖屏冷启动正常，重启 App 即恢复），和折痕无关。
- `harmony/build-profile.json5` 含签名信息，已被 `harmony/.gitignore` 忽略；模板见 `harmony/build-profile.template.json5`。
