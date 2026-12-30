#!/usr/bin/env bash
# 一键部署到真机：选设备 → 清理 Metro 端口 → scripts/build.sh 构建 → hdc 安装 → 启动应用
#
# 用法：
#   scripts/deploy.sh                    # 构建 debug HAP 并部署
#   scripts/deploy.sh release            # 构建 release HAP 并部署
#   scripts/deploy.sh --no-build [...]   # 跳过构建，直接部署已有的签名包
#   scripts/deploy.sh <connectKey>...    # 只部署到指定设备，可写多个；以上参数可组合
#
# 在终端里手动运行 scripts/build.sh 时，构建完会自动接上本脚本（--no-build）。
#
# 部署到哪台：
#   - 在终端里手动运行、且连着不止一台时，会列出已连接的设备让你输序号：
#     多个用空格隔开，a = 全部，直接回车 = 下面 DEVICES 里配置的默认设备。
#   - 只连着一台时直接部署到它，不询问。
#   - 不是在终端里运行时（比如由模型调用）不询问，部署到 DEVICES 里当前在线的设备。
#   - 没连上的设备会跳过并提示；一台都没有才报错。
# 包名和 Metro 端口自动从 harmony/ 工程里读取，不用手填。
#
# 关于 Metro 端口：debug 包启动时会先连设备的 localhost:<端口>（经 hdc 反向端口回到主机）。
# 主机该端口上如果跑着别的工程的 Metro，应用会拿到错的 bundle 而红屏（"XXX has not been
# registered"），所以 debug 部署前会先结束该端口上的 Metro。需要热更新时，部署完再自己起 Metro。
set -euo pipefail

# 注意：系统自带的 bash 3.2 会把紧跟在 $变量 后面的中文/全角字符的首字节吞进变量名，
# 报 unbound variable。变量后面挨着非 ASCII 字符时必须写成 ${变量}。

# ====== 手填配置 ======
# 默认设备：直接回车、或非交互运行时用。值是 `hdc list targets` 第一列的 connectKey。
DEVICES=(
  "026129262N043737"   # Pura X Max
  "2SR0224802000012"   # Mate XT
  "6HR0126122000022"   # Pura X Max 典藏版
)
# ======================

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEVECO="${DEVECO_STUDIO_APP:-/Applications/DevEco-Studio.app}/Contents"
ABILITY="EntryAbility"
HAP="$ROOT/harmony/entry/build/default/outputs/default/entry-default-signed.hap"
OUT=""

# 参数：debug/release 是构建模式，--no-build 跳过构建，其余都当作要部署到的设备
MODE="debug" pick="" NO_BUILD=0
for arg in "$@"; do
  case "$arg" in
    debug|release) MODE="$arg" ;;
    --no-build) NO_BUILD=1 ;;
    *) pick="$pick $arg" ;;
  esac
done

# 在指定设备上执行 hdc 命令，输出存到 OUT，返回 hdc 的退出码
hdc_on() {
  local id="$1"
  shift
  OUT="$("$HDC_BIN" -t "$id" "$@" 2>&1)"
}

HDC_BIN="${HDC:-$DEVECO/sdk/default/openharmony/toolchains/hdc}"
[ -x "$HDC_BIN" ] || HDC_BIN="hdc"
command -v "$HDC_BIN" >/dev/null 2>&1 || { echo "错误：找不到 hdc，可用环境变量 HDC 指定路径"; exit 1; }

BUNDLE_NAME="$(grep -oE '"bundleName"[[:space:]]*:[[:space:]]*"[^"]+"' "$ROOT/harmony/AppScope/app.json5" 2>/dev/null | head -n 1 | sed -E 's/.*"([^"]+)"$/\1/' || true)"
[ -n "$BUNDLE_NAME" ] || { echo "错误：没能从 harmony/AppScope/app.json5 读到 bundleName"; exit 1; }

# 机型名用 const.product.name（如 HUAWEI Pura X Max），它为空时退回 const.product.model（内部型号）
device_name() {
  local name
  name="$("$HDC_BIN" -t "$1" shell param get const.product.name 2>/dev/null | tr -d '\r' | head -n 1 || true)"
  [ -n "$name" ] && { echo "$name"; return; }
  echo "$("$HDC_BIN" -t "$1" shell param get const.product.model 2>/dev/null | tr -d '\r' | head -n 1 || true)"
}

# 已连接的设备及其机型。CONN_ID / CONN_MODEL 是下标对应的一对数组，个数为 conn_count；
# 数组可能为空，而 bash 3.2 在 set -u 下不能展开空数组，所以一律先用 conn_count 判断。
CONNECTED="$("$HDC_BIN" list targets 2>/dev/null | tr -d '\r' | awk '{print $1}' | grep -v '^\[Empty\]$' || true)"
CONN_ID=() CONN_MODEL=()
conn_count=0
while IFS= read -r id; do
  [ -n "$id" ] || continue
  CONN_ID[$conn_count]="$id"
  CONN_MODEL[$conn_count]="$(device_name "$id")"
  conn_count=$((conn_count + 1))
done <<<"$CONNECTED"

# online / skipped / missing 是空格分隔的 connectKey（里面没有空白）
online="" skipped=""
if [ -n "$pick" ]; then
  # 明确指定的设备必须都在线
  missing=""
  for id in $pick; do
    grep -Fqx -- "$id" <<<"$CONNECTED" || missing="$missing $id"
  done
  if [ -n "$missing" ]; then
    echo "错误：指定的设备未连接：$missing"
    echo "当前已连接的设备：${CONNECTED:-（无）}"
    exit 1
  fi
  online="$pick"
elif [ "$conn_count" -eq 0 ]; then
  echo "错误：没有已连接的设备"
  exit 1
elif [ "$conn_count" -eq 1 ]; then
  online=" ${CONN_ID[0]}"
elif [ -t 0 ] && [ -t 1 ]; then
  # 在终端里手动运行：列出设备让人选
  echo "已连接 ${conn_count} 台设备："
  n=0
  while [ "$n" -lt "$conn_count" ]; do
    echo "  $((n + 1))) ${CONN_ID[$n]}  ${CONN_MODEL[$n]}"
    n=$((n + 1))
  done
  while true; do
    printf '部署到哪台？输入序号（多个用空格隔开，a = 全部，直接回车 = DEVICES 里的默认设备）：'
    IFS= read -r answer || { echo; echo "已取消"; exit 1; }
    answer="$(echo "$answer" | tr 'A-Z' 'a-z')"
    if [ -z "$answer" ]; then
      for id in "${DEVICES[@]}"; do
        if grep -Fqx -- "$id" <<<"$CONNECTED"; then online="$online $id"; else skipped="$skipped $id"; fi
      done
      if [ -z "$online" ]; then echo "DEVICES 里的默认设备都不在线，请输入序号或 a"; continue; fi
      break
    fi
    if [ "$answer" = "a" ]; then
      n=0
      while [ "$n" -lt "$conn_count" ]; do online="$online ${CONN_ID[$n]}"; n=$((n + 1)); done
      break
    fi
    chosen="" bad=""
    for tok in $answer; do
      case "$tok" in
        ''|*[!0-9]*) bad="$bad $tok" ;;
        *) if [ "$((10#$tok))" -ge 1 ] && [ "$((10#$tok))" -le "$conn_count" ]; then
             chosen="$chosen ${CONN_ID[$((10#$tok - 1))]}"
           else bad="$bad $tok"; fi ;;
      esac
    done
    if [ -n "$bad" ] || [ -z "$chosen" ]; then echo "输入无效（${bad}），请输入 1 到 ${conn_count} 的序号"; continue; fi
    online="$chosen"
    break
  done
else
  # 非交互运行：用 DEVICES 里当前在线的
  for id in "${DEVICES[@]}"; do
    if grep -Fqx -- "$id" <<<"$CONNECTED"; then online="$online $id"; else skipped="$skipped $id"; fi
  done
  if [ -z "$online" ]; then
    echo "错误：DEVICES 里的设备一台都没有连接（${skipped}）"
    echo "当前已连接的设备：${CONNECTED:-（无）}"
    exit 1
  fi
fi
[ -z "$skipped" ] || echo "警告：以下设备未连接，本次跳过：$skipped"

# 先读取构建插件的配置。未配置时查宿主指定的 localhost 端口或无参 Provider 的默认值。
METRO_PORT=""
if [ "$MODE" = debug ]; then
  METRO_PORT="$(grep -oE 'port:[[:space:]]*[0-9]+' "$ROOT/harmony/entry/hvigorfile.ts" 2>/dev/null | head -n 1 | grep -oE '[0-9]+' || true)"
  if [ -z "$METRO_PORT" ]; then
    entry="$ROOT/harmony/entry/src/main/ets/pages/Index.ets"
    METRO_PORT="$(sed -nE "s/.*MetroJSBundleProvider\\.fromServerIp\\([[:space:]]*['\"]localhost['\"][[:space:]]*,[[:space:]]*([0-9]+).*/\\1/p" "$entry" | head -n 1)"
    if [ -z "$METRO_PORT" ] && grep -qE 'new[[:space:]]+MetroJSBundleProvider\([[:space:]]*\)' "$entry"; then
      METRO_PORT=8081
    fi
  fi
fi

# 只结束确认过的 Metro，避免误关同端口的其他程序。
if [ -n "$METRO_PORT" ]; then
  busy="$(lsof -nP -iTCP:"$METRO_PORT" -sTCP:LISTEN -t 2>/dev/null | sort -u || true)"
  if [ -n "$busy" ]; then
    if ! [[ "$busy" =~ ^[0-9]+$ ]] || ! [ "$(curl -q --noproxy '*' -fsS --max-time 3 "http://127.0.0.1:$METRO_PORT/status" 2>/dev/null || true)" = 'packager-status:running' ]; then
      echo "端口 ${METRO_PORT} 被占用，未能确认唯一的 Metro 进程，请先检查。"
      exit 1
    fi
    echo "停止端口 ${METRO_PORT} 的 Metro 进程 ${busy}"
    kill "$busy"
    sleep 1
  fi
fi

if [ "$NO_BUILD" = 1 ]; then
  echo "==> 跳过构建，使用已有的签名包"
else
  echo "==> 构建（${MODE}）"
  # RNOH_DEPLOYING 告诉 build.sh 不要在构建完再接回本脚本
  RNOH_DEPLOYING=1 "$ROOT/scripts/build.sh" "$MODE"
fi

if [ ! -f "$HAP" ]; then
  echo "错误：没有生成签名包：$HAP"
  echo "如果只有 entry-default-unsigned.hap，说明没有配置签名，请按 README 在 DevEco Studio 里勾选一次 Automatically generate signature。"
  exit 1
fi

ok="" failed=""
for id in $online; do
  echo "==> 部署到 $id"
  # 保证设备的 localhost:<端口> 能回到主机。构建插件只在只连着一台设备时自动加这条反向规则，
  # 这里按设备补齐；已存在时不重复加（重复加 hdc 会报 TCP Port listen failed）。
  if [ -n "$METRO_PORT" ]; then
    hdc_on "$id" fport ls || true
    if ! grep -qE "^[[:space:]]*${id}[[:space:]]+tcp:${METRO_PORT} tcp:${METRO_PORT}[[:space:]]+\[Reverse\]" <<<"$OUT"; then
      hdc_on "$id" rport "tcp:${METRO_PORT}" "tcp:${METRO_PORT}" || true
      if grep -q 'Fail' <<<"$OUT"; then
        echo "    警告：反向端口 tcp:${METRO_PORT} 没加上：$OUT"
      fi
    fi
  fi
  # hdc 安装失败时退出码不一定非 0，所以同时看输出
  if hdc_on "$id" install -r "$HAP" && grep -qi 'successfully' <<<"$OUT"; then
    hdc_on "$id" shell aa force-stop "$BUNDLE_NAME" || true
    if hdc_on "$id" shell aa start -a "$ABILITY" -b "$BUNDLE_NAME" && grep -qi 'successfully' <<<"$OUT"; then
      ok="$ok $id"
      continue
    fi
  fi
  echo "$OUT" | sed 's/^/    /'
  failed="$failed $id"
done

echo
[ -z "$skipped" ] || echo "未连接（已跳过）：$skipped"
if [ -z "$failed" ]; then
  echo "部署成功（${BUNDLE_NAME}）：$ok"
else
  echo "部署失败：$failed"
  echo "部署成功：${ok:- 无}"
  exit 1
fi
