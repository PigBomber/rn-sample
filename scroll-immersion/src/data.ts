const NAMES = [
  '张伟', '王芳', '李娜', '刘强', '陈静', '杨洋', '赵敏', '黄磊',
  '周杰', '吴倩', '徐峥', '孙丽', '马超', '朱琳', '胡军', '郭涛',
  '林悦', '何平', '高远', '罗兰',
];

const PREVIEWS = [
  '今晚一起吃饭吗？',
  '方案我看过了，明天讨论。',
  '文件已经发到群里了。',
  '周末去爬山，要不要一起？',
  '这个季度的报表记得今天提交。',
  '收到，谢谢！',
  '会议改到下午三点了。',
  '图片你看一下，有问题随时说。',
  '项目进度正常，按计划推进。',
  '假期安排出来了吗？',
];

const AVATAR_TINTS = ['#DCEBFF', '#E3F1DC', '#FFF0D9', '#FBE0E6'];

export type MessageCategory = 'work' | 'family' | 'friends' | 'service';

export type Message = {
  id: string;
  name: string;
  preview: string;
  time: string;
  unread: number;
  category: MessageCategory;
  tint: string;
};

const MESSAGE_CATEGORIES: MessageCategory[] = [
  'work', 'family', 'friends', 'service',
];

export const MESSAGES: Message[] = Array.from({length: 80}, (_, index) => {
  const category = MESSAGE_CATEGORIES[index % MESSAGE_CATEGORIES.length];
  return {
    id: `message-${index}`,
    name: NAMES[(index * 7) % NAMES.length],
    preview: PREVIEWS[(index * 3 + category.length) % PREVIEWS.length],
    time: `${String(8 + (index % 12)).padStart(2, '0')}:${String((index * 17) % 60).padStart(2, '0')}`,
    unread: index % 5 === 0 ? (index % 4) + 1 : 0,
    category,
    tint: AVATAR_TINTS[index % AVATAR_TINTS.length],
  };
});

const FEED_TOPICS = [
  '城市漫步指南', '新一轮消费趋势观察', '折叠屏上的阅读体验',
  '智能家居如何选', '周末短途出行清单', '数字化办公新工具',
  '咖啡豆产地小知识', '国产动画的新面孔', '户外跑步入门',
  '老街改造进行时', '低功耗芯片新进展', '亲子阅读方法',
];

const FEED_SUMMARIES = [
  '从用户视角出发，梳理了最近半年的变化和值得关注的细节，帮助你在新场景里更快上手。',
  '我们采访了多位从业者，总结出三条最实用的经验，附带完整清单和常见误区。',
  '一次从需求到落地的完整复盘：哪些决定起了作用，哪些弯路可以避免。',
  '用数据说话：对比了不同方案在实际使用中的表现，结论可能和直觉不一样。',
  '图文详解关键步骤，每一步都给出可执行的做法，适合刚接触的读者。',
];

const FEED_SOURCES = ['科技日报', '城市生活周刊', '新知研究所', '出行参考', '数码观察'];

export type FeedCategory = 'follow' | 'video' | 'hot';

export type FeedItem = {
  id: string;
  title: string;
  summary: string;
  source: string;
  category: FeedCategory;
  tint: string;
};

const FEED_CATEGORIES: FeedCategory[] = ['follow', 'video', 'hot'];

export const FEED_ITEMS: FeedItem[] = Array.from({length: 90}, (_, index) => ({
  id: `feed-${index}`,
  title: `${FEED_TOPICS[(index * 5) % FEED_TOPICS.length]}（${index + 1}）`,
  summary: FEED_SUMMARIES[(index * 2) % FEED_SUMMARIES.length],
  source: FEED_SOURCES[(index * 3) % FEED_SOURCES.length],
  category: FEED_CATEGORIES[(index * 5) % FEED_CATEGORIES.length],
  tint: AVATAR_TINTS[(index + 1) % AVATAR_TINTS.length],
}));

const FAVORITE_TITLES = [
  '效率工具合集', '经典文章精选', '周末片单', '设计参考',
  '数据分析入门', '徒步路线', '家常菜谱', '摄影基础',
];

export type FavoriteCategory = 'article' | 'video' | 'folder';

export type FavoriteItem = {
  id: string;
  title: string;
  owner: string;
  count: number;
  category: FavoriteCategory;
};

const FAVORITE_CATEGORIES: FavoriteCategory[] = ['article', 'video', 'folder'];

export const FAVORITE_ITEMS: FavoriteItem[] = Array.from({length: 70}, (_, index) => ({
  id: `favorite-${index}`,
  title: `${FAVORITE_TITLES[index % FAVORITE_TITLES.length]} · 第${index + 1}辑`,
  owner: NAMES[(index * 11) % NAMES.length],
  count: 3 + ((index * 13) % 40),
  category: FAVORITE_CATEGORIES[(index + 1) % FAVORITE_CATEGORIES.length],
}));
