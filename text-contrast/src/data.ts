import type {ArticleParagraph, NewsCategory, NewsItem} from './types';

export const CATEGORIES: {key: NewsCategory; label: string}[] = [
  {key: 'recommend', label: '推荐'},
  {key: 'tech', label: '科技'},
  {key: 'life', label: '生活'},
  {key: 'video', label: '视频'},
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'night-run',
    category: 'life',
    title: '城市夜跑路线更新：沿江 8 座桥一次跑完',
    summary:
      '新路线从滨江公园出发，经过三座步行桥和两处补给点，全程约 9.6 公里，夜间照明已经全部开放。',
    source: '城市生活',
    time: '2 小时前',
    likes: 128,
    tint: '#DCE8F5',
  },
  {
    id: 'foldable',
    category: 'tech',
    title: '折叠屏应用适配进入深水区，多窗口成为常态',
    summary:
      '越来越多应用开始同时适配折叠态、展开态和分屏窗口，开发者需要重新思考布局、字号与颜色的可读性。',
    source: '数字前沿',
    time: '5 小时前',
    likes: 86,
    tint: '#E6E1F5',
  },
  {
    id: 'coffee',
    category: 'life',
    title: '夏夜咖啡地图：六家开到凌晨的小店',
    summary:
      '我们走访了老城区和江边的六家咖啡馆，记录下它们的招牌饮品、营业时间和最舒服的座位。',
    source: '城市生活',
    time: '昨天',
    likes: 243,
    tint: '#F5E8D7',
  },
  {
    id: 'short-video',
    category: 'video',
    title: '一分钟看完本周城市影像',
    summary:
      '航拍、街拍和延时摄影混剪，记录这一周里城市的日出、晚霞和周末市集。',
    source: '影像周刊',
    time: '昨天',
    likes: 57,
    tint: '#D9F0E4',
  },
  {
    id: 'reading',
    category: 'tech',
    title: '屏幕阅读报告：夜间模式不只是把背景变黑',
    summary:
      '一份面向五千名用户的阅读报告指出，夜间阅读时的文字亮度、对比度和行距，直接决定长时间阅读的舒适度。',
    source: '数字前沿',
    time: '2 天前',
    likes: 41,
    tint: '#F2DCE0',
  },
];

export const ARTICLE = {
  category: '科技',
  title: '屏幕阅读报告：夜间模式不只是把背景变黑',
  author: '林晚',
  date: '2026-12-29',
  tags: ['屏幕阅读', '夜间模式', '无障碍'],
};

export const ARTICLE_PARAGRAPHS: ArticleParagraph[] = [
  {
    id: 'p1',
    kind: 'body',
    text: '很多人以为夜间模式就是把白底换成黑底，把黑字换成白字。但真正影响阅读体验的，是文字与它所在位置的最终颜色之间的关系。',
  },
  {
    id: 'p2',
    kind: 'body',
    text: '同一组灰色文字，放在纯白卡片上可能刚好及格，放到深色卡片上就可能变得难以辨认。背景越复杂，文字实际覆盖的区域越需要逐块检查。',
  },
  {
    id: 'q1',
    kind: 'quote',
    text: '“对比度不是设计稿里的一组色值，而是用户最终看到的前景和背景。”',
  },
  {
    id: 'p3',
    kind: 'body',
    text: '报告建议，正文保持足够高的对比度，标题、图标和次要信息也不能无限降低亮度。透明的文字、整组透明度和叠在图片上的文字，都需要按实际合成后的颜色重新核对。',
  },
  {
    id: 'p4',
    kind: 'body',
    text: '除了页面内部，顶部状态栏也是阅读体验的一部分。深色背景上的状态栏需要浅色图标，亮色背景上则需要深色图标；进入、退出页面以及切换主题时，都应该随之更新。',
  },
];
