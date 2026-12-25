import {BannerItem, SectionItem, TabItem, TrendKey, WelfareItem} from './types';

const placeholder = require('./assets/background.png');

export const TABS: TabItem[] = [
  {
    key: 'home',
    title: '首页',
    icon: require('./assets/icons/tab_home.png'),
    activeIcon: require('./assets/icons/tab_home_active.png'),
  },
  {
    key: 'category',
    title: '分类',
    icon: require('./assets/icons/tab_category.png'),
    activeIcon: require('./assets/icons/tab_category_active.png'),
  },
  {
    key: 'discover',
    title: '发现',
    icon: require('./assets/icons/tab_discover.png'),
    activeIcon: require('./assets/icons/tab_discover_active.png'),
  },
  {
    key: 'cart',
    title: '购物车',
    icon: require('./assets/icons/tab_cart.png'),
    activeIcon: require('./assets/icons/tab_cart_active.png'),
  },
  {
    key: 'mine',
    title: '我的',
    icon: require('./assets/icons/tab_mine.png'),
    activeIcon: require('./assets/icons/tab_mine_active.png'),
  },
];

export const TREND_TABS: {key: TrendKey; label: string}[] = [
  {key: 'recommend', label: '推荐'},
  {key: 'hot', label: '热卖'},
  {key: 'new', label: '新品'},
];

export const BANNERS: BannerItem[] = [
  {image: placeholder, title: '华为旗舰 · 限时直降', desc: 'Mate 50 系列新品 至高立减 500 元'},
  {image: placeholder, title: '影音焕新 · 大屏狂欢', desc: '超高清智能电视 以旧换新 至高补贴 1000 元'},
  {image: placeholder, title: '智能家居 · 全屋智联', desc: '智能设备焕新一站购 一键联动智慧生活'},
];

export const WELFARE_ITEMS: WelfareItem[] = [
  '￥1299起',
  '￥899起',
  '￥599起',
  '￥2499起',
  '￥6988起',
  '￥1799起',
].map(price => ({image: placeholder, price}));

const COMMENTS = '2571人评论 95%好评';

export const SECTION_ITEMS: SectionItem[] = [
  {
    image: placeholder,
    name: 'MateBook X Pro 12代',
    info: '',
    feature: 'V1-V5优惠400元/12期免息',
    price: '￥10999',
    comments: COMMENTS,
  },
  {
    image: placeholder,
    name: 'HUAWEI Mate 50 新品',
    info: '北斗卫星消息 | 低电量应急模式',
    feature: '新一代直屏旗舰机',
    price: '￥4999',
    comments: COMMENTS,
  },
  {image: placeholder, name: 'Sound X NEW', info: '', feature: '最高省100', price: '￥2499', comments: COMMENTS},
  {
    image: placeholder,
    name: 'HUAWEI MatePad Air',
    info: '144Hz高刷全面屏',
    feature: '限时直降300',
    price: '￥2599',
    comments: COMMENTS,
  },
];

// 活动弹窗的价格；头图和文案取自第一张 banner，和 ArkUI 版一致
export const ACTIVITY_PRICE = '￥4999 起';
export const ACTIVITY_ORIGINAL_PRICE = '￥5499';
