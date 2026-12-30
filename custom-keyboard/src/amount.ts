// 金额输入的纯函数：只保留数字和一个小数点，最多 7 位整数、2 位小数
export function normalizeAmount(text: string): string {
  const cleaned = text.replace(/[^0-9.]/g, '');
  const dotIndex = cleaned.indexOf('.');
  let intPart = dotIndex >= 0 ? cleaned.slice(0, dotIndex) : cleaned;
  let decPart = dotIndex >= 0 ? cleaned.slice(dotIndex + 1).replace(/\./g, '') : '';
  intPart = intPart.replace(/^0+(?=\d)/, '');
  if (intPart.length > 7) {
    intPart = intPart.slice(0, 7);
  }
  decPart = decPart.slice(0, 2);
  if (dotIndex < 0) {
    return intPart;
  }
  return `${intPart || '0'}.${decPart}`;
}

export function appendAmountKey(raw: string, key: string): string {
  if (key === '.') {
    return raw.includes('.') ? raw : normalizeAmount(`${raw}.`);
  }
  return normalizeAmount(`${raw}${key}`);
}

export function backspaceAmount(raw: string): string {
  return raw.slice(0, -1);
}
