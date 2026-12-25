import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync, statSync} from 'node:fs';
import {join} from 'node:path';

// RN 把 8 位十六进制按 #RRGGBBAA（透明度在最后）解析，和 ArkUI 的 #AARRGGBB 正相反。
// 从 ArkUI 工程照搬 '#33000000' 这种写法，本该是 20% 黑的遮罩会变成全透明，所以带透明度的颜色只写 rgba()。
const ROOT = new URL('..', import.meta.url).pathname;
const EIGHT_DIGIT_HEX = /'#[0-9A-Fa-f]{8}'/g;

function sourceFiles(dir) {
  return readdirSync(dir).flatMap(name => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? sourceFiles(path) : [path];
  });
}

test('样式里不出现 8 位十六进制颜色，带透明度的颜色写 rgba()', () => {
  const files = [join(ROOT, 'App.tsx'), ...sourceFiles(join(ROOT, 'src'))].filter(path =>
    /\.tsx?$/.test(path),
  );
  const offenders = files.flatMap(path =>
    (readFileSync(path, 'utf8').match(EIGHT_DIGIT_HEX) ?? []).map(
      literal => `${path.slice(ROOT.length)}: ${literal}`,
    ),
  );
  assert.deepEqual(offenders, []);
});
