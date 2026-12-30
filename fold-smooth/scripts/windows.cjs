const fs = require('node:fs');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const {createInterface} = require('node:readline/promises');

// Windows 手填配置。也可以直接设置同名环境变量，无需修改文件。
const DEVECO_STUDIO_HOME = process.env.DEVECO_STUDIO_HOME || String.raw`C:\Program Files\Huawei\DevEco Studio`;
// SDK 单独安装时，把下面的 path.join(...) 换成 String.raw`D:\HarmonyOS\sdk`。
const DEVECO_SDK_HOME = process.env.DEVECO_SDK_HOME || path.join(DEVECO_STUDIO_HOME, 'sdk');
const DEVICES = ['026129262N043737', '2SR0224802000012', '6HR0126122000022'];

const root = path.resolve(__dirname, '..');
const harmony = path.join(root, 'harmony');
const tools = path.join(DEVECO_STUDIO_HOME, 'tools');
const hdcPath = path.join(DEVECO_SDK_HOME, 'default', 'openharmony', 'toolchains', 'hdc.exe');
const hdc = process.env.HDC || (fs.existsSync(hdcPath) ? hdcPath : 'hdc.exe');
const output = path.join(harmony, 'entry', 'build', 'default', 'outputs', 'default');
const signedHap = path.join(output, 'entry-default-signed.hap');
const interactive = process.stdin.isTTY && process.stdout.isTTY;

function build(mode) {
  if (!fs.existsSync(DEVECO_SDK_HOME)) {
    throw new Error('找不到 SDK，请检查 DEVECO_SDK_HOME ' + DEVECO_SDK_HOME);
  }
  const nodeHome = process.env.NODE_HOME || path.join(tools, 'node');
  process.env.DEVECO_SDK_HOME = DEVECO_SDK_HOME;
  process.env.NODE_HOME = nodeHome;
  process.env.PATH = [
    nodeHome, path.join(nodeHome, 'bin'), path.join(tools, 'ohpm', 'bin'),
    path.join(tools, 'hvigor', 'bin'), path.dirname(hdcPath), process.env.PATH,
  ].join(path.delimiter);

  // 仅用 cmd 执行固定的批处理命令。设备 ID 和文件路径均作为独立参数传给 hdc.exe。
  const steps = [
    [root, 'npm.cmd install'],
    [root, mode === 'release' ? 'npm.cmd run bundle:release' : 'npm.cmd run bundle'],
    [harmony, 'ohpm.bat install --all'],
    [harmony, 'hvigorw.bat --mode module -p module=entry@default -p product=default -p buildMode=' +
      mode + ' assembleHap --no-daemon'],
  ];
  for (const [cwd, command] of steps) {
    console.log('==> ' + command);
    const result = spawnSync(command, {cwd, shell: true, stdio: 'inherit'});
    if (result.error) throw result.error;
    if (result.status !== 0) throw new Error('构建步骤失败 ' + command);
  }
  const files = fs.existsSync(output) ? fs.readdirSync(output).filter(f => f.endsWith('.hap')) : [];
  if (!files.length) throw new Error('没有找到 HAP，请检查构建输出 ' + output);
  for (const file of files) console.log(path.join(output, file));
}

function runHdc(...args) {
  const result = spawnSync(hdc, args, {cwd: root, encoding: 'utf8', windowsHide: true});
  if (result.error?.code === 'ENOENT') {
    throw new Error('找不到 hdc.exe，请检查 DEVECO_SDK_HOME 或设置 HDC 为完整文件路径');
  }
  if (result.error) throw result.error;
  const text = [result.stdout, result.stderr].filter(Boolean).join('\n').trim();
  return {ok: result.status === 0 && !/\[Fail\]/i.test(text), text};
}

function deviceName(id) {
  for (const key of ['const.product.name', 'const.product.model']) {
    const result = runHdc('-t', id, 'shell', 'param', 'get', key);
    if (result.ok && result.text) return result.text.split(/\r?\n/)[0];
  }
  return '';
}

async function selectDevices(requested) {
  const result = runHdc('list', 'targets');
  if (!result.ok) throw new Error('获取设备列表失败 ' + result.text);
  const ids = result.text.split(/\r?\n/).map(line => line.trim().split(/\s+/)[0])
    .filter(id => id && !id.startsWith('['));
  if (!ids.length) throw new Error('没有已连接的设备');
  if (requested.length) {
    const missing = requested.filter(id => !ids.includes(id));
    if (missing.length) throw new Error('指定的设备未连接 ' + missing.join(' '));
    return [...new Set(requested)];
  }
  if (ids.length === 1) return ids;
  const defaults = DEVICES.filter(id => ids.includes(id));
  const skipped = DEVICES.filter(id => !ids.includes(id));
  if (skipped.length) console.warn('默认设备未连接 ' + skipped.join(' '));
  if (!interactive) {
    if (!defaults.length) throw new Error('默认设备均不在线，请指定设备 ID。在线设备 ' + ids.join(' '));
    return defaults;
  }
  ids.forEach((id, i) => console.log((i + 1) + ') ' + id + ' ' + deviceName(id)));
  const rl = createInterface({input: process.stdin, output: process.stdout});
  try {
    while (true) {
      const answer = (await rl.question('选择设备（空格分隔序号，a 全部，回车用默认设备）> ')).trim();
      if (!answer && defaults.length) return defaults;
      if (answer.toLowerCase() === 'a') return ids;
      const tokens = answer.split(/\s+/);
      if (tokens.every(s => /^\d+$/.test(s) && Number(s) >= 1 && Number(s) <= ids.length)) {
        return [...new Set(tokens.map(s => ids[Number(s) - 1]))];
      }
      console.warn(answer ? '请输入有效序号' : '默认设备均不在线，请按序号选择');
    }
  } finally {
    rl.close();
  }
}

function clearMetro(port) {
  // 只停止占用该端口的 Metro，保留无法确认身份的监听进程。
  const script = String.raw`
$ErrorActionPreference = 'Stop'
$owners = @(Get-NetTCPConnection -State Listen | Where-Object { $_.LocalPort -eq ${port} } |
  Select-Object -ExpandProperty OwningProcess -Unique)
if ($owners.Count -gt 1) { throw 'Multiple processes listening on the Metro port' }
if ($owners.Count -eq 1) {
  $process = Get-Process -Id $owners[0]
  if ($process.ProcessName -ne 'node') { throw ('Port in use by PID ' + $process.Id) }
  $status = Invoke-WebRequest -UseBasicParsing -TimeoutSec 3 -MaximumRedirection 0 -Uri 'http://127.0.0.1:${port}/status'
  $body = $status.Content
  if ($body -is [byte[]]) { $body = [Text.Encoding]::UTF8.GetString($body) }
  if ($body.Trim() -ne 'packager-status:running') { throw ('Not Metro, PID ' + $process.Id) }
  Write-Host ('Stopping Metro PID ' + $process.Id)
  Stop-Process -InputObject $process
}`;
  const result = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script],
    {stdio: 'inherit'});
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error('请检查 Metro 端口 ' + port + ' 的占用情况');
}

function deployTo(id, bundle, ability, port) {
  const onDevice = (...args) => runHdc('-t', id, ...args);
  if (port) {
    const tcp = 'tcp:' + port;
    const exists = onDevice('fport', 'ls').text.split(/\r?\n/).some(line => {
      const fields = line.trim().split(/\s+/);
      return fields[0] === id && fields[1] === tcp && fields[2] === tcp && fields[3] === '[Reverse]';
    });
    if (!exists) {
      const result = onDevice('rport', tcp, tcp);
      if (!result.ok || /fail/i.test(result.text)) console.warn('反向端口设置失败 ' + result.text);
    }
  }
  function requireSuccess(...args) {
    const result = onDevice(...args);
    if (!result.ok || !/\bsuccessfully\b/i.test(result.text)) {
      throw new Error(result.text || 'hdc 命令失败 ' + args.join(' '));
    }
  }
  requireSuccess('install', '-r', signedHap);
  onDevice('shell', 'aa', 'force-stop', bundle);
  requireSuccess('shell', 'aa', 'start', '-a', ability, '-b', bundle);
}

async function main([action, ...args]) {
  const mode = args.includes('release') ? 'release' : 'debug';
  const devices = args.filter(arg => !['debug', 'release', '--no-build', '--build-only'].includes(arg));
  if (!['build', 'deploy'].includes(action) || devices.some(arg => arg.startsWith('-')) ||
      (action === 'build' && (devices.length || args.includes('--no-build'))) ||
      (action === 'deploy' && args.includes('--build-only'))) {
    throw new Error('用法 build.bat [debug|release] [--build-only] 或 deploy.bat [debug|release] [--no-build] [设备 ID ...]');
  }
  if (action === 'build') {
    build(mode);
    if (!interactive || args.includes('--build-only') || process.env.RNOH_DEPLOYING) return;
  }
  const ids = await selectDevices(devices);
  const read = file => fs.readFileSync(path.join(harmony, file), 'utf8');
  const bundle = read('AppScope/app.json5').match(/["']?bundleName["']?\s*:\s*["']([^"']+)["']/)?.[1];
  const ability = read('entry/src/main/module.json5').match(/["']?mainElement["']?\s*:\s*["']([^"']+)["']/)?.[1];
  if (!bundle || !ability) throw new Error('未读到 bundleName 或 mainElement');
  let port = read('entry/hvigorfile.ts').match(/\bmetro\s*:\s*\{[^}]*?\bport\s*:\s*(\d+)/)?.[1];
  if (!port) {
    const entry = read('entry/src/main/ets/pages/Index.ets');
    port = entry.match(/MetroJSBundleProvider\.fromServerIp\(\s*['"]localhost['"]\s*,\s*(\d+)/)?.[1];
    if (!port && /new\s+MetroJSBundleProvider\(\s*\)/.test(entry)) port = '8081';
  }
  if (action === 'deploy' && !args.includes('--no-build')) build(mode);
  if (!fs.existsSync(signedHap)) {
    throw new Error('未找到签名包 ' + signedHap + '\n请先在 DevEco Studio 配置自动签名并重新构建。');
  }
  if (port && mode === 'debug') clearMetro(port);
  const failed = [];
  for (const id of ids) {
    try {
      console.log('==> 部署到 ' + id);
      deployTo(id, bundle, ability, mode === 'debug' ? port : undefined);
      console.log('部署成功 ' + id + ' ' + bundle);
    } catch (e) {
      console.error('部署失败 ' + id + ' ' + e.message);
      failed.push(id);
    }
  }
  if (failed.length) throw new Error('部署失败的设备 ' + failed.join(' '));
}

main(process.argv.slice(2)).catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
