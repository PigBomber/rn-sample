import test from 'node:test';
import assert from 'node:assert/strict';
import {appendAmountKey, backspaceAmount, normalizeAmount} from './amount.ts';

test('normalizeAmount 只留数字和一个小数点', () => {
  assert.equal(normalizeAmount('12a3'), '123');
  assert.equal(normalizeAmount('1.2.3'), '1.23');
  assert.equal(normalizeAmount('00'), '0');
  assert.equal(normalizeAmount('007'), '7');
  assert.equal(normalizeAmount('0.50'), '0.50');
  assert.equal(normalizeAmount('12345678'), '1234567');
  assert.equal(normalizeAmount('12.345'), '12.34');
  assert.equal(normalizeAmount(''), '');
});

test('appendAmountKey 追加数字、00 和小数点', () => {
  assert.equal(appendAmountKey('', '1'), '1');
  assert.equal(appendAmountKey('1', '00'), '100');
  assert.equal(appendAmountKey('', '.'), '0.');
  assert.equal(appendAmountKey('12.3', '.'), '12.3');
  assert.equal(appendAmountKey('0.', '5'), '0.5');
  assert.equal(appendAmountKey('0', '0'), '0');
  assert.equal(appendAmountKey('9999999', '9'), '9999999');
  assert.equal(appendAmountKey('12.34', '5'), '12.34');
});

test('backspaceAmount 删掉最后一个字符', () => {
  assert.equal(backspaceAmount('12.3'), '12.');
  assert.equal(backspaceAmount('1'), '');
  assert.equal(backspaceAmount(''), '');
});
