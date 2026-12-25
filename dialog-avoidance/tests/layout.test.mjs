import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getBannerMetrics,
  getIsMD,
  groupSections,
  nextPage,
  padForPages,
} from '../src/logic/layout.ts';

const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-6, `${actual} ≠ ${expected}`);

test('窗口宽 600vp 及以上算宽屏', () => {
  assert.equal(getIsMD(600), true);
  assert.equal(getIsMD(599.9), false);
});

test('窄屏 banner 一页一张，高度是宽度的 1/2.32', () => {
  const metrics = getBannerMetrics(665, false, 3);
  assert.equal(metrics.cardWidth, 633);
  assert.equal(metrics.cardHeight, 633 / 2.32);
  assert.equal(metrics.pageInterval, 633);
  assert.equal(metrics.pageCount, 3);
});

test('宽屏 banner 一页两张，翻页距离含两个间距', () => {
  const metrics = getBannerMetrics(939.6, true, 3);
  near(metrics.cardWidth, 447.8);
  near(metrics.pageInterval, 2 * (447.8 + 12));
  assert.equal(metrics.pageCount, 2);
});

test('自动播放翻到末页后回到第一页', () => {
  assert.equal(nextPage(0, 3), 1);
  assert.equal(nextPage(2, 3), 0);
});

test('最后一页不足时用开头的卡片补齐', () => {
  const items = ['a', 'b', 'c'];
  assert.deepEqual(padForPages(items, 2), ['a', 'b', 'c', 'a']);
  assert.deepEqual(padForPages(items, 1), ['a', 'b', 'c']);
  assert.deepEqual(padForPages(['a', 'b', 'c', 'd'], 2), ['a', 'b', 'c', 'd']);
});

test('商品卡两两一组', () => {
  const items = ['a', 'b', 'c', 'd', 'e'];
  assert.deepEqual(groupSections(items), [['a', 'b'], ['c', 'd'], ['e']]);
  assert.deepEqual(groupSections([]), []);
});
