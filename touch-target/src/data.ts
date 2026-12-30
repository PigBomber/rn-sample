export type FeedItem = {
  id: string;
  title: string;
  summary: string;
  meta: string;
  tint: string;
};

export const FEED: FeedItem[] = [
  {
    id: 'f1',
    title: '城市骑行路线推荐：沿江慢行 18 公里',
    summary:
      '从老码头出发，途经三座跨江大桥下的滨江步道，全程铺装路面，适合傍晚骑行。',
    meta: '运动 · 2 小时前',
    tint: '#E8F0FF',
  },
  {
    id: 'f2',
    title: '一周菜单：三道快手晚餐',
    summary: '番茄牛腩、蒜香虾仁、菌菇焖饭，下班后 30 分钟内上桌。',
    meta: '美食 · 昨天',
    tint: '#FFE9D6',
  },
  {
    id: 'f3',
    title: '入门胶片相机选购指南',
    summary: '从旁轴到单反，按预算梳理五台适合新手的机型和注意事项。',
    meta: '影像 · 昨天',
    tint: '#E6F4EA',
  },
  {
    id: 'f4',
    title: '阳台种菜：小空间也能收获一篮青菜',
    summary: '选择浅盆、耐阴品种和自动浇水器，两周就能看到第一批收成。',
    meta: '生活 · 3 天前',
    tint: '#F3E8FF',
  },
  {
    id: 'f5',
    title: '周末短途：高铁两小时内的五座小城',
    summary: '避开人流的老街、菜市场和本地馆子，一份不赶时间的行程。',
    meta: '旅行 · 4 天前',
    tint: '#FFF1D6',
  },
];

export type Topic = {
  id: string;
  name: string;
  emoji: string;
  count: string;
};

export const TOPICS: Topic[] = [
  {id: 't1', name: '摄影', emoji: '📷', count: '2.1 万篇'},
  {id: 't2', name: '读书', emoji: '📚', count: '1.8 万篇'},
  {id: 't3', name: '健身', emoji: '🏃', count: '1.5 万篇'},
  {id: 't4', name: '手账', emoji: '🖊️', count: '9,600 篇'},
  {id: 't5', name: '旅行', emoji: '🧳', count: '8,700 篇'},
  {id: 't6', name: '咖啡', emoji: '☕', count: '7,300 篇'},
  {id: 't7', name: '数码', emoji: '🎧', count: '6,100 篇'},
  {id: 't8', name: '园艺', emoji: '🪴', count: '4,900 篇'},
];

export type Conversation = {
  id: string;
  name: string;
  preview: string;
  time: string;
  unread: number;
  tint: string;
};

export const CONVERSATIONS: Conversation[] = [
  {
    id: 'c1',
    name: '骑行小队',
    preview: '周六早上七点老码头集合，记得带水。',
    time: '09:12',
    unread: 3,
    tint: '#E8F0FF',
  },
  {
    id: 'c2',
    name: '林晓',
    preview: '那份路线图我发你了，看看哪段想跳过。',
    time: '昨天',
    unread: 1,
    tint: '#E6F4EA',
  },
  {
    id: 'c3',
    name: '系统通知',
    preview: '你的账号已于新设备登录，如非本人操作请及时修改密码。',
    time: '昨天',
    unread: 0,
    tint: '#F1F3F5',
  },
  {
    id: 'c4',
    name: '陈默',
    preview: '照片导出来发我一份，谢谢！',
    time: '周三',
    unread: 0,
    tint: '#FFE9D6',
  },
  {
    id: 'c5',
    name: '读书会',
    preview: '这个月的共读是一本讲城市植物的随笔。',
    time: '周二',
    unread: 0,
    tint: '#F3E8FF',
  },
  {
    id: 'c6',
    name: '客服小助手',
    preview: '您反馈的问题已经记录，会在两个工作日内回复。',
    time: '周一',
    unread: 0,
    tint: '#FFF1D6',
  },
];

export type ProfileRow = {
  id: string;
  label: string;
  value: string;
};

export const PROFILE_ROWS: ProfileRow[] = [
  {id: 'p1', label: '地区', value: '浙江 · 杭州'},
  {id: 'p2', label: '加入时间', value: '2023 年 4 月'},
  {id: 'p3', label: '兴趣标签', value: '摄影 · 骑行 · 咖啡'},
  {id: 'p4', label: '会员等级', value: 'Lv.6'},
];
