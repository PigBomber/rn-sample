import type {SectionItem} from '../types';

// 窗口宽度 ≥ 600vp 算宽屏，和 ArkUI 版的 isMD 一致
export function getIsMD(width: number): boolean {
  return width >= 600;
}

export type BannerMetrics = {
  cardWidth: number;
  cardHeight: number;
  // 每翻一页滚动的距离
  pageInterval: number;
  pageCount: number;
};

// 内容区左右各留 16；宽屏一页两张、卡片间距 12，卡片高是宽的 1/2.32
export function getBannerMetrics(
  windowWidth: number,
  isMD: boolean,
  itemCount: number,
): BannerMetrics {
  const cols = isMD ? 2 : 1;
  const itemSpace = isMD ? 12 : 0;
  const cardWidth = (windowWidth - 32 - itemSpace) / cols;
  return {
    cardWidth,
    cardHeight: cardWidth / 2.32,
    pageInterval: cols * (cardWidth + itemSpace),
    pageCount: Math.ceil(itemCount / cols),
  };
}

export function nextPage(page: number, pageCount: number): number {
  return (page + 1) % pageCount;
}

// 循环播放时最后一页不足一页，用开头的卡片补齐（ArkUI Swiper 的 loop 行为）
export function padForPages<T>(items: readonly T[], cols: number): T[] {
  const remainder = items.length % cols;
  return remainder === 0 ? [...items] : [...items, ...items.slice(0, cols - remainder)];
}

// 商品卡两两一组排成一行
export function groupSections(items: readonly SectionItem[], groupSize = 2): SectionItem[][] {
  const groups: SectionItem[][] = [];
  for (let i = 0; i < items.length; i += groupSize) {
    groups.push(items.slice(i, i + groupSize));
  }
  return groups;
}
