# RN 多窗适配 Demo（问题态）

用于验证 `harmonyos-rn-multi` skill 的「多窗适配」场景：应用要能正常进入系统悬浮窗和分屏，悬浮窗和分屏里的布局正常，进入、拖动分屏边界和退出的过程不出现卡顿、闪屏、变形、错位。本工程是一个商城应用（首页 + 商品详情），全屏下看起来正常；进了分屏或悬浮窗就明显坏掉：首页固定区按整屏设计，上下分屏里商品推荐区和底部页签整个消失、页面滚不动；左右分屏和悬浮窗里金刚区两端、商品列、横幅和「立即购买」被裁或被拉变形；详情页头图按整屏高度写死，上下分屏里看不到价格和规格，规格弹层只剩一条；窗口尺寸一变整棵树重挂，回到启动页、购物车和已选规格清零。宿主还只声明了全屏和分屏两种窗口模式，悬浮窗入口不出现。需要依据 skill 修好。
本工程是**问题态基线**，不要把它当成正确写法的参考。

- RN `0.82.1` + RNOH `@react-native-oh/react-native-openharmony@0.82.36`
- 只依赖 RN core，导航、页签栏、弹层、操作栏全部是自绘组件（图标是 emoji 字形，图片是脚本生成的带文字和圆形的占位图），没有第三方 UI 库，没有桥接
- bundleName：`com.example.multiwindow`，应用名：多窗适配Demo

## 目录结构

```
multi-window/
├── App.tsx                        # 入口；按当前窗口宽高给 Shop 加 key
├── index.js                       # AppRegistry.registerComponent('MultiWindow')
├── src/
│   ├── Shop.tsx                   # 应用壳：启动页、当前路由、购物车数量、已选规格、toast
│   ├── assets/products/           # 横幅和 12 张商品占位图（PNG）
│   ├── components/
│   │   ├── HomeHeader.tsx         # 首页顶部搜索栏（纯展示）
│   │   ├── QuickEntries.tsx       # 金刚区：五个入口横排，各 86 宽
│   │   ├── FlashSaleStrip.tsx     # 限时秒杀横滑条（在推荐区里）
│   │   ├── ProductCard.tsx        # 商品卡片（封面 + 标题 + 价格），三列
│   │   ├── TabBar.tsx             # 首页底部页签：首页 / 分类 / 购物车（角标）/ 我的
│   │   ├── DetailActionBar.tsx    # 详情页底部操作栏：店铺 / 客服 / 购物车 + 加入购物车 + 立即购买
│   │   └── SkuSheet.tsx           # 规格半模态：规格选项、数量、加入购物车 / 立即购买
│   ├── screens/
│   │   ├── MallHomeScreen.tsx     # 商城首页：固定区 + flex: 1 的推荐区 + 底部页签
│   │   └── ProductDetailScreen.tsx# 商品详情：固定头图 + flex: 1 的信息区 + 底部操作栏
│   ├── data.ts                    # 商品数据、屏幕快照常量、带排序计算的模拟推荐请求
│   ├── theme.ts                   # 颜色与尺寸常量
│   └── types.ts
├── harmony/                       # RNOH 宿主工程（@react-native-oh/react-native-harmony-cli init-harmony 生成）
└── scripts/
    ├── build.sh                   # 命令行构建（macOS / Linux）：npm install → bundle → ohpm install → assembleHap
    ├── deploy.sh                  # 一键部署（macOS / Linux）：选设备 → 构建 → 安装 → 启动
    ├── build.bat / deploy.bat     # Windows 下的构建、部署入口
    └── windows.cjs                # 上面两个 .bat 的实现
```

可点的交互：首页商品卡片进详情；详情页返回键回首页；「选择规格」行、底部「加入购物车」「立即购买」打开规格半模态；半模态里选规格、调数量后加入购物车或下单，购物车数量显示在首页页签栏和详情底部栏的角标上；首页其它页签弹 toast。

## 基线与修改对比

本工程位于 git 仓库 `PigBomber/rn-sample` 的 `multi-window/` 目录，`main` 分支保存问题态基线。适配时从 `main` 新建分支再修改，用 `git diff main` 查看修改点。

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
hdc shell aa start -a EntryAbility -b com.example.multiwindow
```

未配置签名时产物是 `entry-default-unsigned.hap`，不能装到真机。

在终端里手动运行 `scripts/build.sh` 时，构建完会接着进入 `scripts/deploy.sh`（选设备 → 安装 → 启动）；直接运行 `scripts/deploy.sh` 可以一键构建并部署。Windows 下用 `scripts\build.bat` 和 `scripts\deploy.bat`。

Metro 端口固定为 **8103**（`Index.ets` 和 `entry/hvigorfile.ts` 两处一致，和其它 demo 错开）：

```bash
npx react-native start --port 8103
hdc rport tcp:8103 tcp:8103
hdc shell aa force-stop com.example.multiwindow && hdc shell aa start -a EntryAbility -b com.example.multiwindow
```

## 宿主窗口声明

`harmony/entry/src/main/module.json5` 的 `EntryAbility` 声明了 `"supportWindowMode": ["fullscreen", "split"]`，没有 `floating`。系统的多任务界面里可以把它拖成分屏，拖不出悬浮窗。`deviceTypes` 只有 `default`，没有设置 `orientation`、`minWindowWidth` / `minWindowHeight`。

## 页面与写法

**商城首页**（`src/screens/MallHomeScreen.tsx`）：`SafeAreaView` 根下是固定的纵向结构，整页不滚动：56 高的搜索栏、横幅（`width: '100%'`，高度 = 屏幕宽快照 ÷ 3.8，`resizeMode="stretch"`）、金刚区（五个入口各 86 宽、不换行、整行居中）、「为你推荐」标题、`flex: 1` 的推荐区（唯一的滚动区，里面是秒杀横滑条和三列商品卡片）、56 高的底部页签栏。商品卡片宽度、横幅高度都用 `data.ts` 里模块顶层的 `Dimensions.get('screen')` 快照算。推荐区的 `useEffect` 依赖 `[width, height]`（`useWindowDimensions`），每次变化都把列表置回骨架态，再做一次 12 × 60000 轮的排序计算，等 600ms 的模拟请求。

**商品详情**（`src/screens/ProductDetailScreen.tsx`）：固定的沉浸式头图，高度 = 屏幕高快照 × 0.45，图片用 `resizeMode="stretch"`；返回键绝对定位在 `top: 39 + 6`（39 是写死的状态栏高度）；头图下面是 `flex: 1` 的信息滚动区（价格标题、规格行、店铺、评价、详情图文）；底部操作栏三个 56 宽的图标项加两个 120 宽的按钮，都不收缩，底部按写死的 28 留导航条高度。规格半模态是页面内的绝对定位浮层，`top` 取屏幕高度快照的 40%，底部同样按写死的 28 留边。

**应用壳**（`src/Shop.tsx`、`App.tsx`）：`App` 用 `` `${Math.round(width)}x${Math.round(height)}` `` 作为 `Shop` 的 `key`；`Shop` 挂载时先显示 800ms 的启动页，路由、购物车数量和每个商品的已选规格都是它的 state。

## 现象

2026-12-31 在 Pura X Max 折叠态实测（窗口 459.6 × 672vp；上下分屏时上半屏窗口 459.6 × 312vp）。展开态左右分屏和悬浮窗的数字按窗口推算，实测后补充。

- **悬浮窗入口不出现。** 宿主只声明了 `fullscreen` 和 `split`，多任务界面里拖不出悬浮窗；补上 `floating` 后进入悬浮窗才能看到下面的现象。
- **全屏下正常。** 折叠态全屏：搜索栏 38.9～94.9，横幅 94.9～216.0（高 121.1），金刚区 224.0～300.0，推荐区 340.0～588.0（高 248，可滚动），页签栏 588.0～644.0，底部避让 28。三列商品卡片各 137.2 宽，五个金刚区入口 430 宽刚好放下。
- **上下分屏里首页只剩头部。** 窗口高 312：搜索栏 78.9～134.9，横幅 134.9～256.0，金刚区 264.0～340.0 已经超出窗口；「为你推荐」、商品推荐区（高度被挤成 0）和底部页签栏都不在布局树里。页面不能滚动，看不到任何商品，购物车入口也没了。根 `SafeAreaView` 还照旧留了上 38.9、下 28 的系统区，尽管分屏窗口本身已经在状态栏之下。
- **详情页在上下分屏里只有一张图。** 头图高 302（屏幕高快照 672 × 0.45），而窗口减掉底栏 84 只剩 228：信息区高度 0，价格、标题、规格行都看不到也滚不到；头图下半截被底栏盖住。
- **规格弹层在上下分屏里只剩一条。** `top` = 269，窗口高 312，弹层只剩 43 高，规格选项和底部按钮都在窗口外。
- **左右分屏 / 悬浮窗里被裁、被拉变形。** 窗口宽不到 459 时金刚区整行 430 宽超出容器，两端入口各被裁一截；商品卡片仍按全屏快照算三列（展开态快照各 205.7 宽），第二列在窗口右边被切、第三列看不见；横幅高不随宽度变（展开态快照 175），330 宽的窗口里横幅被压成 1.9 : 1，图里的圆变成椭圆、文字被压扁；详情头图 3 : 2 的图被拉成竖长，底部操作栏 436 宽，「立即购买」只剩窗口右边一小条。
- **窗口一变就重挂。** 进分屏 / 悬浮窗、拖分屏边界的每一次尺寸变化都会让 `Shop` 整个重建：闪一次红色启动页，回到首页，购物车数量和已选规格清零，推荐区重新做一遍排序计算后再等 600ms。
- 已用 `react-test-renderer` 渲染真实页面组件离线核对：窗口从 665 × 940 变为 330 × 940 时启动页重新出现、购物车清零、规格丢失；只改宽度 10 或只改高度同样重挂并重新加载。

## 场景范围

对应《大屏应用 UX 体验标准》：

- SPEC-10 分屏适配（P0，必须）：分屏运行时应用布局显示良好，无元素截断、遮挡、溢出；支持分屏比例调节，调节时元素无变形、挤压。
- SPEC-15 悬浮窗适配（P1，推荐）：所有应用都应支持悬浮窗运行；直板机和折叠屏支持悬浮窗等比缩放调节。

以下不在本 demo 范围内：用 `startAbility + StartOptions` 另开 UIAbility 的应用内分屏、平行视界、视频类横向悬浮窗（`preferMultiWindowOrientation`）、画中画、平板和 PC 上的自由窗口、分屏里的键盘避让细节、闪退的复现（工程里没有人为制造崩溃，skill 用监听与实例生命周期的检查项覆盖）。

## 验收标准

- [ ] 宿主声明支持悬浮窗和分屏；真机上悬浮窗、上下分屏、左右分屏都能进入，悬浮窗能缩放、分屏边界能拖动。
- [ ] 三种模式下两个页面都没有裁切和溢出：金刚区五个入口完整可见，商品卡片按窗口宽度排布，详情底部五个操作都点得到；悬浮窗取默认和最小两档，分屏把边界拖到两侧极限。
- [ ] 上下分屏（窗口高约 312）里首页能看到商品推荐区和底部页签并能滚动，详情页能看到价格和规格行，规格弹层的选项和按钮够得到。
- [ ] 横幅和头图在任意窗口尺寸下保持原比例，不拉伸。
- [ ] 进入悬浮窗 / 分屏、拖动分屏边界、退出后：不回到启动页，购物车数量、已选规格、列表滚动位置保留；拖动过程中不闪骨架、不明显掉帧。
- [ ] 悬浮窗里详情页的返回键不被窗口顶部控制条挡住。
- [ ] 重复进出多窗 5～10 次不崩溃，窗口监听不累积。
- [ ] 平板、横向悬浮窗等没有对应设备或形态时标记 `not_verified`。
