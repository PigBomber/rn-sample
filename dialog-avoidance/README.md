# Demo1 鸿蒙 RN 版（商城首页）

`../demo1`（原生 ArkUI 工程）的 React Native for OpenHarmony 移植版：商城首页、4 个占位页签、底部悬浮页签、活动弹窗，带宽屏（窗口宽 ≥ 600vp）两档布局。页面的数值和交互逐项照搬 `../demo1/entry/src/main/ets/pages/Index.ets`。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-harmony@0.82.36`
- 页面全部用 RN core 组件手写，没有第三方库，没有桥接
- bundleName：`com.example.demo1rn`，应用名：Demo1RN

## 目录结构

```
demo1-rn/
├── App.tsx                          # 根：安全区容器、页签切换、悬浮页签、活动弹窗
├── index.js                         # AppRegistry.registerComponent('Demo1Rn')
├── src/
│   ├── logic/layout.ts              # 纯计算：宽屏判定、banner 分页、末页补齐、商品分组
│   ├── components/
│   │   ├── ActivityBanner.tsx       # 轮播 banner
│   │   ├── ActivityDialog.tsx       # 活动弹窗
│   │   ├── FloatingTabBar.tsx       # 底部悬浮页签
│   │   ├── SectionCard.tsx          # 商品卡
│   │   └── WelfareBlock.tsx         # 福利专区
│   ├── screens/
│   │   ├── BlankTab.tsx             # 占位页（分类 / 发现 / 购物车 / 我的）
│   │   └── HomeScreen.tsx           # 首页
│   ├── assets/                      # 占位图、图标、渐变条（PNG）
│   ├── data.ts                      # 静态数据
│   ├── theme.ts                     # 颜色、尺寸常量、铺满父框的 IMAGE_FILL
│   └── types.ts
├── tests/                           # Node 自带测试器，不引入测试框架
│   ├── layout.test.mjs              # src/logic/layout.ts 的单元测试
│   ├── colors.test.mjs              # 检查颜色写法
│   └── imageStyle.test.mjs          # 检查 Image 的写法
├── harmony/                         # RNOH 宿主工程
└── scripts/build.sh                 # 命令行构建：bundle → ohpm install → assembleHap
```

## 和 ArkUI 版的差异

RNOH 0.82.36 上做不了等价实现的几处，处理方式如下，其余数值都照搬原工程：

| 原写法 | 这里 |
|---|---|
| `SymbolGlyph` 系统图标 | `src/assets/icons/` 下的 PNG，形状近似 |
| `backgroundBlurStyle` 毛玻璃（悬浮页签） | 半透明白底 `rgba(255, 255, 255, 0.91)` 加阴影 |
| 颜色的 8 位十六进制写法 | ArkUI 是 `#AARRGGBB`（透明度在前），RN 是 `#RRGGBBAA`（透明度在后）。带透明度的颜色这里一律写 `rgba()`，`tests/colors.test.mjs` 会拦住 8 位十六进制 |
| `Image` 上直接写宽度、比例或铺满父组件 | RN 的 `Image` 会把静态资源自带的宽高排在 `props.style` 前面合并，只写 `absoluteFill` 或 `width: '100%' + aspectRatio` 时按资源尺寸渲染。铺满父框用 `theme.ts` 的 `IMAGE_FILL`，比例放在父 `View` 上，`tests/imageStyle.test.mjs` 会拦住别的写法 |
| `linearGradient` | `src/assets/gradients/` 下的渐变图拉伸铺满 |
| 页面从状态栏下沿开始 | RNOH 宿主默认全屏布局，根节点包 core `SafeAreaView` 避让状态栏和导航条 |
| `CustomDialog` | 页内绝对定位浮层，没有过渡动画；返回键关闭用 `BackHandler` |
| `Swiper` 循环播放 | 从最后一页回到第一页是反向滚回去的 |

## 构建、签名与运行

前置：Node ≥ 20（跑 `npm test` 需要 ≥ 22.18）、DevEco Studio（本工程用 26.0.0 / API 26 构建）。

```bash
npm install            # 已配置项目级 .npmrc，走华为云镜像
npm run typecheck
npm test
scripts/build.sh       # 生成 bundle、ohpm install、构建 debug HAP
```

构建的 PreBuild 阶段会自动执行 RNOH 的 `link-harmony`，重新生成 `RNOHPackagesFactory.ets` / `autolinking.cmake` 等文件，这些生成物不要手改。只改页面 JS 时用 Metro 即可，不必重新构建。

真机需要签名，签名只能由开发者在 DevEco Studio 里完成一次：

1. 用 DevEco Studio 打开 `harmony/` 目录，等待同步完成。
2. `File > Project Structure > Signing Configs`，勾选 `Support HarmonyOS` 和 `Automatically generate signature`，登录后点 OK。
   签名信息会写进 `harmony/build-profile.json5`（已被 `harmony/.gitignore` 忽略，不要外传）。
3. 之后可以直接在 DevEco 里 Run，也可以命令行 `scripts/build.sh` 后用 hdc 安装：

```bash
hdc -t <设备号> install -r harmony/entry/build/default/outputs/default/entry-default-signed.hap
hdc -t <设备号> shell aa start -a EntryAbility -b com.example.demo1rn
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。

Metro 端口固定为 **8099**（`Index.ets` 和 `entry/hvigorfile.ts` 两处一致，和其它 demo 错开）：

```bash
npx react-native start --port 8099
hdc -t <设备号> fport ls                                  # 没有 tcp:8099 的反向转发就建一条
hdc -t <设备号> rport tcp:8099 tcp:8099
hdc -t <设备号> shell aa force-stop com.example.demo1rn
hdc -t <设备号> shell aa start -a EntryAbility -b com.example.demo1rn
```

RNOH 上 Metro 不会热更新，改了 JS 要重新执行最后两条。DevEco 同步工程时 hvigor 插件也会建这条转发，设备重连后它会消失，启动报 `None of the provided JSBundleProviders was able to load a bundle` 时先查 `hdc fport ls`。

## 页面说明

- 首页内容型的点击（banner、搜索框、「更多 >」、「立即领券」、福利专区、商品卡）都打开同一个活动弹窗；「立即抢购」、点遮罩、按返回键关闭它。
- 首页常驻，切到别的页签再切回，滚动位置和趋势页签不变。
- banner 每 10 秒自动翻一页；宽屏一页两张，最后一页不足两张时把开头的卡片接在后面（第 2 页是第 3 张 + 第 1 张）。

## 说明

- 已验证：`npm run typecheck`、`npm test`（10 条：6 条布局逻辑，1 条颜色写法，3 条图片写法）、`npm run bundle`（15 张图片都进了 bundle）、Metro 在 8099 上能服务本工程、`scripts/build.sh` 能出 `entry-default-unsigned.hap`（首次全量 2 分 20 秒；未签名，装不到真机）。
- 2026-12-25 修过两个移植错误，都先加了会失败的测试再改：
  - 带透明度的颜色第一版照搬了 ArkUI 的 8 位十六进制，遮罩被解析成全透明，弹窗和页面分不开；现在 5 处都写成 `rgba()`。同样的修改装到真机后核过首页（Mate XT 展开态：banner 圆点是淡白、页签底半透明、「用券价」是浅灰底），弹窗本身还没有截图。
  - `Image` 第一版只写了 `StyleSheet.absoluteFill` 或 `width: '100%' + aspectRatio`，渐变条按原图尺寸缩在左上角（banner 看起来是一整片纯色），商品图变成 1024vp 的方块溢出卡片；现在铺满父框的都写 `IMAGE_FILL`，商品卡的比例放在父 `View` 上。**修好后的效果还没有在真机上看**。
- 未验：真机上的所有表现（折叠态、展开竖屏、展开横屏、轮播、页签切换、弹窗）。核对后在此补上各形态的结论。
