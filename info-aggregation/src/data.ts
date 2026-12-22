import {TabItem} from './types';

// ---------- 新闻 ----------

export const NEWS_TABS: TabItem[] = [
  {key: 'all', label: '推荐'},
  {key: 'hot', label: '热点'},
  {key: 'tech', label: '科技'},
  {key: 'finance', label: '财经'},
  {key: 'sports', label: '体育'},
  {key: 'ent', label: '娱乐'},
];

export type NewsCategory = 'hot' | 'tech' | 'finance' | 'sports' | 'ent';

export type NewsItem = {
  id: string;
  title: string;
  source: string;
  time: string;
  category: NewsCategory;
};

const NEWS_TITLES: Record<NewsCategory, string[]> = {
  hot: [
    '多地迎来强冷空气，气温降幅可达 10℃',
    '春节假期出行预订进入高峰，机票价格上浮',
    '城市马拉松本周日鸣枪，部分道路临时管制',
    '今年春运预计发送旅客创新高',
    '新一轮消费补贴落地，家电以旧换新热度高',
    '台风路径调整，沿海地区启动防风响应',
    '高校毕业生秋招进入尾声，签约率企稳',
    '全国铁路实行新列车运行图',
    '城市更新条例正式施行，老旧小区改造提速',
    '热门博物馆延长开放时间，推出夜场',
  ],
  tech: [
    '国产大模型迭代升级，推理成本再降三成',
    '新款折叠屏手机发布，铰链结构进一步升级',
    '固态电池中试线投产，能量密度突破 400Wh/kg',
    '开源鸿蒙生态设备数量迈过新台阶',
    '低轨卫星互联网开启规模化组网',
    '人形机器人进入工厂实训阶段',
    '量子计算原型机完成新算法验证',
    '智能驾驶准入试点扩大至更多城市',
    '国产操作系统桌面端适配软件数量翻番',
    '新一代 Wi-Fi 标准草案冻结，速率再提升',
  ],
  finance: [
    '两市成交额突破万亿，板块轮动加快',
    '央行开展逆回购操作，维护流动性合理充裕',
    '新发基金募集规模回暖，权益类占比提升',
    '跨境电商出口保持两位数增长',
    '制造业 PMI 回到扩张区间',
    '多家银行下调存款挂牌利率',
    '黄金价格高位震荡，机构提示波动风险',
    '新能源车企交付数据出炉，头部集中度提升',
    '北交所新股申购热度攀升',
    '上市公司回购潮延续，增持计划密集披露',
  ],
  sports: [
    '联赛积分榜更新，争冠形势依然胶着',
    '国足公布新一期集训名单',
    '田径钻石联赛落幕，多项赛会纪录被刷新',
    '网球公开赛前种子选手晋级',
    '冬奥会筹备进入冲刺阶段，测试赛陆续展开',
    '篮球联赛全明星周末票选启动',
    '游泳短池世锦赛赛程公布',
    '马拉松大满贯赛事报名通道开启',
    '电竞俱乐部斩获国际邀请赛冠军',
    '青少年足球联赛覆盖城市继续扩大',
  ],
  ent: [
    '春节档影片陆续定档，题材多元',
    '热门剧集迎来大结局，口碑持续走高',
    '音乐节阵容公布，早鸟票秒罄',
    '院线纪录片票房刷新纪录',
    '戏剧节开幕，多部原创剧目首演',
    '综艺节目全新季回归，嘉宾阵容升级',
    '动画电影海外上映，票房表现亮眼',
    '演唱会门票开售，场馆加开场次',
    '文学改编新剧官宣主创',
    '艺术展开幕，数字藏品成为看点',
  ],
};

const NEWS_SOURCES = ['新华社', '央视新闻', '澎湃新闻', '界面新闻', '第一财经', '36氪', '体坛周报', '新京报'];
const NEWS_TIMES = ['08:12', '09:05', '10:41', '11:30', '13:22', '14:58', '16:07', '17:45'];
const NEWS_CATEGORIES: NewsCategory[] = ['hot', 'tech', 'finance', 'sports', 'ent'];
const NEWS_TINTS = ['#DCEBFF', '#E3F1DC', '#FFF0D9', '#FBE0E6'];

export const NEWS: NewsItem[] = Array.from({length: 45}, (_, index) => {
  const category = NEWS_CATEGORIES[index % NEWS_CATEGORIES.length];
  const titles = NEWS_TITLES[category];
  return {
    id: `news-${index}`,
    title: titles[Math.floor(index / NEWS_CATEGORIES.length) % titles.length],
    source: NEWS_SOURCES[index % NEWS_SOURCES.length],
    time: NEWS_TIMES[index % NEWS_TIMES.length],
    category,
  };
});

export const newsTint = (index: number) => NEWS_TINTS[index % NEWS_TINTS.length];

// ---------- 悬浮页签 ----------

export const FLOAT_TABS: TabItem[] = [
  {key: 'home', label: '首页'},
  {key: 'discover', label: '发现'},
  {key: 'mine', label: '我的'},
];

export type FeedSection = 'discover' | 'mine';

export type FeedItem = {
  id: string;
  title: string;
  subtitle: string;
  section: FeedSection;
};

const FEED_SECTIONS: FeedSection[] = ['discover', 'mine'];

export const FEED: FeedItem[] = Array.from({length: 20}, (_, index) => ({
  id: `feed-${index}`,
  title: `${['城市漫步路线', '周末露营地推荐', '秋季徒步打卡', '老城区咖啡地图', '夜间骑行指南'][index % 5]} · 第 ${index + 1} 期`,
  subtitle: `${(index * 137) % 900 + 120} 次浏览`,
  section: FEED_SECTIONS[index % FEED_SECTIONS.length],
}));

export type Track = {
  id: string;
  title: string;
  artist: string;
  tint: string;
};

// 悬浮页签页 MiniBar 当前播放的曲目
export const CURRENT_TRACK: Track = {
  id: 'track-0',
  title: '夜航',
  artist: '陈屿',
  tint: '#5B8FF9',
};
