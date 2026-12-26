import type {CropKey, FeedItem, FeedTabKey, FilterKey, ToolKey} from './types';

export type TabDef = {
  key: FeedTabKey;
  label: string;
  icon: string;
};

export const FEED_TABS: TabDef[] = [
  {key: 'home', label: '首页', icon: '🏠'},
  {key: 'follow', label: '关注', icon: '⭐'},
  {key: 'video', label: '视频', icon: '▶️'},
  {key: 'mine', label: '我的', icon: '👤'},
];

export const FEED_ITEMS: Record<FeedTabKey, FeedItem[]> = {
  home: [
    {id: 'h1', title: '城市马拉松本周日开跑，这些道路将临时管制', source: '城市晚报', tint: '#FDE2C8'},
    {id: 'h2', title: '新一批消费券明天上午十点开抢，三类券可叠加', source: '财经快讯', tint: '#D6ECD0'},
    {id: 'h3', title: '地铁 12 号线今起延长运营一小时', source: '交通发布', tint: '#CFE3F7'},
    {id: 'h4', title: '周末天气晴好，近郊赏桂正当时', source: '天气生活', tint: '#F3DDC4'},
    {id: 'h5', title: '社区食堂新增晚市，七十岁以上老人享八折', source: '民生观察', tint: '#E3D9F2'},
    {id: 'h6', title: '图书馆夜间开放区域扩大，自习座位新增两百个', source: '文化日报', tint: '#D5EDE6'},
    {id: 'h7', title: '三分钟看懂：个人养老金账户怎么开通', source: '理财入门', tint: '#F6D9D5'},
    {id: 'h8', title: '老街区改造完工，新增四处街角公园', source: '城市晚报', tint: '#DCEBD0'},
  ],
  follow: [
    {id: 'f1', title: '摄影手记：阴天也能拍出通透的城市', source: '阿岚的相机', tint: '#CFE0EE'},
    {id: 'f2', title: '一周菜谱：三道十五分钟搞定的晚餐', source: '小厨房日记', tint: '#F5DCC3'},
    {id: 'f3', title: '跑者笔记：从三公里到十公里的第六周', source: '慢慢跑', tint: '#D7EBD2'},
    {id: 'f4', title: '旧物改造：把行李箱变成边几', source: '住友手作', tint: '#E6DDEE'},
    {id: 'f5', title: '读书摘抄：关于“慢”的三段话', source: '纸间时光', tint: '#F1D9D6'},
  ],
  video: [
    {id: 'v1', title: '实拍：清晨五点的海鲜码头', source: '城市影像', tint: '#B9D6F0', video: true},
    {id: 'v2', title: '一分钟学会挑西瓜', source: '生活小技巧', tint: '#CFE8C6', video: true},
    {id: 'v3', title: '夜航镜头下的江边灯光秀', source: '航拍志', tint: '#D9D2EC', video: true},
    {id: 'v4', title: '老手艺人修表全过程', source: '手艺档案', tint: '#EEDCC5', video: true},
    {id: 'v5', title: '雨天窗边的白噪音（60 分钟）', source: '安静时刻', tint: '#C9DEE6', video: true},
    {id: 'v6', title: '街采：你最想给十年前的自己说什么', source: '街角话事', tint: '#F0D4CF', video: true},
  ],
  mine: [
    {id: 'm1', title: '我的收藏：周末露营装备清单', source: '我', tint: '#D8E9CF'},
    {id: 'm2', title: '我的相册：去年秋天的银杏道', source: '我', tint: '#F2DDB8'},
    {id: 'm3', title: '浏览历史：家电清洗预约指南', source: '我', tint: '#D4E2EE'},
  ],
};

export type ToolDef = {
  key: ToolKey;
  label: string;
  icon: string;
};

export const TOOLS: ToolDef[] = [
  {key: 'crop', label: '裁剪', icon: '✂️'},
  {key: 'filter', label: '滤镜', icon: '🎨'},
  {key: 'adjust', label: '调节', icon: '☀️'},
];

export const ROTATE_TOOL = {label: '旋转', icon: '🔄'};

export const FILTERS: {key: FilterKey; label: string}[] = [
  {key: 'none', label: '原图'},
  {key: 'warm', label: '暖色'},
  {key: 'cool', label: '冷色'},
  {key: 'mono', label: '黑白'},
];

export const CROPS: {key: CropKey; label: string}[] = [
  {key: 'free', label: '自由'},
  {key: 'square', label: '1:1'},
  {key: 'classic', label: '4:3'},
  {key: 'wide', label: '16:9'},
];

// 亮度可调档数：−3 ～ +3
export const BRIGHTNESS_LEVELS = 3;
