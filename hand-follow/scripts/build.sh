#!/usr/bin/env bash
# 命令行构建：npm install → JS bundle → ohpm install → hvigor assembleHap
#
# 用法：
#   scripts/build.sh            # 构建 debug HAP
#   scripts/build.sh release    # 构建 release HAP
#
# 在终端里手动运行时，构建完会自动接上 scripts/deploy.sh（选设备 → 安装 → 启动）；
# 非交互运行（比如由模型调用）只构建。
#
# 签名：harmony/build-profile.json5 里需要有 signingConfigs。
# 首次使用请在 DevEco Studio 打开 harmony/ 工程勾选一次“Automatically generate signature”。
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEVECO="${DEVECO_STUDIO_APP:-/Applications/DevEco-Studio.app}/Contents"
MODE="${1:-debug}"

export DEVECO_SDK_HOME="${DEVECO_SDK_HOME:-$DEVECO/sdk}"
export NODE_HOME="${NODE_HOME:-$DEVECO/tools/node}"
export PATH="$NODE_HOME/bin:$DEVECO/tools/ohpm/bin:$DEVECO/tools/hvigor/bin:$PATH"

cd "$ROOT"
npm install
if [ "$MODE" = "release" ]; then
  npm run bundle:release
else
  npm run bundle
fi

cd harmony
ohpm install --all
if [ "$MODE" = "release" ]; then
  hvigorw --mode module -p module=entry@default -p product=default -p buildMode=release assembleHap --no-daemon
else
  hvigorw --mode module -p module=entry@default -p product=default -p buildMode=debug assembleHap --no-daemon
fi

echo
echo "HAP 输出："
find "$ROOT/harmony/entry/build" -name '*.hap' -newer "$ROOT/package.json" 2>/dev/null

# 在终端里手动运行时，构建完接着选设备、安装、启动。deploy.sh 自己调用本脚本时会设置
# RNOH_DEPLOYING，那种情况不再接回去（否则会部署两遍）。
if [ -t 0 ] && [ -t 1 ] && [ -z "${RNOH_DEPLOYING:-}" ] && [ -f "$ROOT/scripts/deploy.sh" ]; then
  exec "$ROOT/scripts/deploy.sh" --no-build "$MODE"
fi
