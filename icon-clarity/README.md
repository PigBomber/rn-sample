# RN 图标清晰度 Demo（问题态）

“拾途”是一个本地旅行应用样例，供 HarmonyOS React Native 多设备适配练习使用。首页可以进入城市指南和旅行票夹。业务数据与图片均随工程提供，无需登录或调用后端。当前版本有意保留图标和图片的清晰度问题。

- React Native 0.82.1、RNOH 0.82.36、React 19.1.1
- 应用名为“图标清晰度Demo”，包名为 `com.example.iconclarity`，注册名为 `IconClarity`
- 使用 RN 核心组件和 HarmonyOS 宿主，Metro 端口为 `8102`

## 体验路径

1. 首页观察两张入口卡片的封面，进入“城市指南”。
2. 依次切换海岸、山野、古镇和城市。比较同一个图标选中前后的表现，观察路线插画里的细线和边缘。
3. 点标题右侧的收藏按钮，再切换路线。返回首页查看收藏数，重新进入，检查上次选中的路线与收藏状态。
4. 打开“旅行票夹”，比较列车、轮渡、巴士的图形比例。点票面展开或收起信息，切换“全部”“待使用”“已使用”。
5. 在窄窗和宽窗下重复以上操作，分别对照同一窗口尺寸不同像素比、相同像素比不同窗口尺寸的显示效果。

## 验收标准

- 图片式图标清晰可辨，轮廓自然，无明显模糊、拉伸、压扁、锯齿或意外裁切。图案、配色、选中与未选中状态保持一致。
- 路线图标为 32 × 32 vp，收藏图标为 26 × 26 vp。交通工具原图为 2∶1，应在现有展示区内完整显示。首页和指南的风景插画为 2∶1，最大展示宽度为 400 vp。
- 不同设备和 DPI 下使用合适的资源。对照实际打包内容及各状态引用情况，区分像素检查与实际视觉效果，标明未验证项。
- 保留现有页面、交互、点击范围、返回路径、收藏、筛选、票面展开和控件的 `testID`。窗口变化期间保持当前页面状态。

## 运行与构建

使用 Node.js 20 及以上版本。HarmonyOS 构建需要 DevEco Studio 和对应 SDK，宿主使用 API 26 目标配置。

```bash
npm ci
npm run typecheck
npm run bundle
```

在 macOS 下用 `scripts/build.sh` 构建 debug HAP，Windows 下用 `scripts\build.bat`。脚本会准备依赖、打包 JS 和资源并构建宿主，不会自动安装。首次构建时，若 `harmony/build-profile.json5` 不存在，脚本会从同目录模板创建。直接用 DevEco 打开前也可以自行复制模板，不覆盖已有签名配置。

构建输出位于 `harmony/entry/build/default/outputs/default/`。真机安装需要在 DevEco Studio 中配置签名，再运行 `scripts/deploy.sh` 或 `scripts\deploy.bat`。请勿提交本机证书、签名配置和构建产物。

调试已安装的 debug 包时，在工程根目录启动 Metro，再在另一终端配置反向端口。

```bash
npm start
```

```bash
hdc rport tcp:8102 tcp:8102
hdc shell aa start -a EntryAbility -b com.example.iconclarity
```

检查独立包效果时关闭该端口上的 Metro 服务，并确认加载的是本次构建的 bundle。
