#!/usr/bin/env bash
# 命令行构建：npm install → JS bundle → ohpm install → hvigor assembleHap
#
# 用法：
#   scripts/build.sh            # 构建 debug HAP
#   scripts/build.sh release    # 构建 release HAP
#
# 本脚本只构建。需要安装并启动时，单独运行 scripts/deploy.sh。
#
# 签名：harmony/build-profile.json5 里需要有 signingConfigs。
# 首次使用请在 DevEco Studio 打开 harmony/ 工程勾选一次“Automatically generate signature”。
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEVECO="${DEVECO_STUDIO_APP:-/Applications/DevEco-Studio.app}/Contents"
MODE="${1:-debug}"

export DEVECO_SDK_HOME="${DEVECO_SDK_HOME:-$DEVECO/sdk}"
export NODE_HOME="${NODE_HOME:-$DEVECO/tools/node}"
if [ -z "${JAVA_HOME:-}" ] && [ -x "$DEVECO/jbr/Contents/Home/bin/java" ]; then
  export JAVA_HOME="$DEVECO/jbr/Contents/Home"
fi
export PATH="${JAVA_HOME:+$JAVA_HOME/bin:}$NODE_HOME/bin:$DEVECO/tools/ohpm/bin:$DEVECO/tools/hvigor/bin:$PATH"

cd "$ROOT"
if [ ! -f harmony/build-profile.json5 ]; then
  cp harmony/build-profile.template.json5 harmony/build-profile.json5
fi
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
