const TINTS = [
  '#B9D4FF', '#FFD8A8', '#B9E6C9', '#F9C9D6',
  '#D9C7F2', '#FFE8A3', '#A8DCE8', '#D4E8B0',
];

export type Wallpaper = {
  id: string;
  title: string;
  tint: string;
};

export const WALLPAPERS: Wallpaper[] = Array.from({length: 60}, (_, index) => ({
  id: `wallpaper-${index}`,
  title: `壁纸 ${String(index + 1).padStart(2, '0')}`,
  tint: TINTS[(index * 3) % TINTS.length],
}));

const NEWS_TITLES = [
  '城市漫步：老街区里长出来的新店铺',
  '折叠屏用了半年，阅读习惯变了多少',
  '智能家居怎么选：从一盏灯到一把锁',
  '周末短途骑行路线推荐',
  '低功耗芯片会给日常设备带来什么',
  '老街改造进行时，居民怎么说',
  '亲子阅读：从绘本到章节书',
  '咖啡豆产地小知识',
  '数字化办公工具的得与失',
  '户外跑步入门：装备、路线和节奏',
  '国产动画的新面孔',
  '城市里的口袋公园',
];

const NEWS_SUMMARIES = [
  '从使用者的视角出发，梳理了最近半年的变化和值得留意的细节。',
  '采访了多位从业者，总结出三条最实用的经验，附常见误区。',
  '一次从需求到落地的完整复盘：哪些决定起了作用，哪些弯路可以绕开。',
  '用数据说话：对比了不同方案在实际使用中的表现，结论可能和直觉不同。',
  '图文详解关键步骤，每一步都给出可以照着做的做法。',
];

const NEWS_SOURCES = ['科技日报', '城市生活周刊', '新知研究所', '出行参考', '数码观察'];

export type NewsItem = {
  id: string;
  title: string;
  summary: string;
  source: string;
  time: string;
  tint: string;
};

export const NEWS_ITEMS: NewsItem[] = Array.from({length: 40}, (_, index) => ({
  id: `news-${index}`,
  title: NEWS_TITLES[(index * 5) % NEWS_TITLES.length],
  summary: NEWS_SUMMARIES[(index * 2) % NEWS_SUMMARIES.length],
  source: NEWS_SOURCES[(index * 3) % NEWS_SOURCES.length],
  time: `${String(8 + (index % 12)).padStart(2, '0')}:${String((index * 17) % 60).padStart(2, '0')}`,
  tint: TINTS[(index + 1) % TINTS.length],
}));
