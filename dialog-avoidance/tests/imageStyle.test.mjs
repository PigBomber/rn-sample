import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync, statSync} from 'node:fs';
import {join} from 'node:path';

// Image 会把静态资源自带的宽高排在 props.style 前面合并进样式，props.style 只能盖掉同名的 width / height。
// 所以只写 StyleSheet.absoluteFill 或 width + aspectRatio 时，图片按资源尺寸渲染而不是跟着父框
// （2026-12-25 真机上 2×128 的渐变条缩成了 banner 左上角 2vp 宽的一条）。
// 这里守三条：每个 Image 自己的样式写明 width 和 height；不靠 absoluteFill、aspectRatio 定尺寸；
// 宽度写成 100% 的要同时高 100% 并绝对定位（否则会占文档流，把同级内容挤出去）。
const ROOT = new URL('..', import.meta.url).pathname;

function sourceFiles(dir) {
  return readdirSync(dir).flatMap(name => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? sourceFiles(path) : [path];
  });
}

// 从 open（指向左花括号）起找到配对的右花括号
function closeBrace(text, open) {
  let depth = 0;
  for (let i = open; i < text.length; i++) {
    if (text[i] === '{') {
      depth++;
    } else if (text[i] === '}' && --depth === 0) {
      return i;
    }
  }
  throw new Error('花括号不成对');
}

// 对象字面量 `name: { … }` 的内容（不含外层花括号）
function objectBody(source, pattern) {
  const match = pattern.exec(source);
  assert.ok(match, `没找到样式 ${pattern}`);
  const open = match.index + match[0].length - 1;
  return source.slice(open + 1, closeBrace(source, open));
}

// 只留最外层的文本：嵌套对象（如 shadowOffset: {width, height}）里的同名键不算数
function topLevel(text) {
  let depth = 0;
  let out = '';
  for (const ch of text) {
    if (ch === '{') {
      depth++;
    } else if (ch === '}') {
      depth--;
    } else if (depth === 0) {
      out += ch;
    }
  }
  return out;
}

function splitTopLevel(text) {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '{' || ch === '[') {
      depth++;
    } else if (ch === '}' || ch === ']') {
      depth--;
    } else if (ch === ',' && depth === 0) {
      parts.push(text.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(text.slice(start));
  return parts;
}

// 把一个 style 表达式（对象、数组、命名样式或它们的组合）摊平成「键: 值」文本
function styleKeys(expression, source, theme) {
  const text = expression.trim();
  if (text.startsWith('[') && text.endsWith(']')) {
    return splitTopLevel(text.slice(1, -1))
      .map(part => styleKeys(part, source, theme))
      .join(', ');
  }
  if (text.startsWith('{') && text.endsWith('}')) {
    return topLevel(text.slice(1, -1));
  }
  // 本文件 StyleSheet 里的命名样式和共用的 IMAGE_FILL 都换成它们的内容
  const named = /^styles\.(\w+)$/.exec(text);
  if (named) {
    const body = objectBody(source, new RegExp(`\\b${named[1]}:\\s*\\{`));
    return styleKeys(`{${body}}`, source, theme);
  }
  if (text === 'IMAGE_FILL') {
    const body = objectBody(theme, /^export const IMAGE_FILL\b[^=]*=\s*\{/m);
    return styleKeys(`{${body}}`, source, theme);
  }
  return text;
}

function collectImages() {
  const theme = readFileSync(join(ROOT, 'src', 'theme.ts'), 'utf8');
  const files = [join(ROOT, 'App.tsx'), ...sourceFiles(join(ROOT, 'src'))].filter(path =>
    /\.tsx$/.test(path),
  );
  return files.flatMap(path => {
    const source = readFileSync(path, 'utf8');
    const name = path.slice(ROOT.length);
    const images = [];
    const tag = /<Image\b/g;
    let match;
    while ((match = tag.exec(source))) {
      const styleAt = source.indexOf('style={', match.index);
      const tagEnd = source.indexOf('/>', match.index);
      if (styleAt < 0 || styleAt > tagEnd) {
        images.push({name, style: ''});
        continue;
      }
      const open = styleAt + 'style={'.length - 1;
      const expression = source.slice(open + 1, closeBrace(source, open));
      images.push({name, style: styleKeys(expression, source, theme)});
    }
    return images;
  });
}

test('每个 Image 自己的样式都写明 width 和 height', () => {
  const offenders = collectImages().flatMap(({name, style}) => {
    const missing = ['width', 'height'].filter(key => !new RegExp(`\\b${key}\\s*:`).test(style));
    return missing.length ? [`${name}: 缺 ${missing.join('、')}`] : [];
  });
  assert.deepEqual(offenders, []);
});

test('Image 不靠 StyleSheet.absoluteFill 或 aspectRatio 定尺寸', () => {
  const offenders = collectImages()
    .filter(({style}) => /StyleSheet\.absoluteFill|\baspectRatio\s*:/.test(style))
    .map(({name}) => name);
  assert.deepEqual(offenders, []);
});

test('宽度铺满父框的 Image 同时写高 100% 并绝对定位，不占文档流', () => {
  const offenders = collectImages()
    .filter(({style}) => /\bwidth:\s*'100%'/.test(style))
    .filter(
      ({style}) =>
        !/\bheight:\s*'100%'/.test(style) || !/\bposition:\s*'absolute'/.test(style),
    )
    .map(({name}) => name);
  assert.deepEqual(offenders, []);
});
