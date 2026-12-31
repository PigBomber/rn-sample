import {Dimensions} from 'react-native';
import type {Product} from './types';

export const BANNER = require('./assets/products/banner.png');

const covers = [
  require('./assets/products/p01.png'),
  require('./assets/products/p02.png'),
  require('./assets/products/p03.png'),
  require('./assets/products/p04.png'),
  require('./assets/products/p05.png'),
  require('./assets/products/p06.png'),
  require('./assets/products/p07.png'),
  require('./assets/products/p08.png'),
  require('./assets/products/p09.png'),
  require('./assets/products/p10.png'),
  require('./assets/products/p11.png'),
  require('./assets/products/p12.png'),
];

export const SCREEN = Dimensions.get('screen');
export const SCREEN_WIDTH = SCREEN.width;
export const SCREEN_HEIGHT = SCREEN.height;

export const PAGE_PADDING = 12;
export const CARD_COLUMNS = 3;
export const CARD_WIDTH = (SCREEN_WIDTH - PAGE_PADDING * (CARD_COLUMNS + 1)) / CARD_COLUMNS;
export const BANNER_HEIGHT = Math.round(SCREEN_WIDTH / 3.8);
export const HERO_HEIGHT = Math.round(SCREEN_HEIGHT * 0.45);
export const SKU_SHEET_TOP = Math.round(SCREEN_HEIGHT * 0.4);

export const PRODUCTS: Product[] = [
  {
    id: 'p01',
    title: '真无线蓝牙耳机 主动降噪版 入耳检测 超长续航',
    subtitle: '48dB 深度降噪 · 单次 8 小时续航',
    price: 299,
    originalPrice: 499,
    sales: '已售 2.3 万件',
    tags: ['自营', '次日达'],
    cover: covers[0],
    skus: ['曜石黑', '冰川白', '雾霾蓝'],
    shop: '声学旗舰店',
    reviews: [
      {user: '木***子', content: '降噪效果很明显，地铁上基本听不到报站以外的声音，佩戴也稳。', date: '2026-12-18'},
      {user: 'Q***r', content: '连接很快，切换设备无感，续航比上一代好不少。', date: '2026-12-11'},
      {user: '一***燃', content: '音质偏暖，人声很清楚，低音不轰头。', date: '2026-12-02'},
    ],
  },
  {
    id: 'p02',
    title: '智能手表 运动健康监测 血氧心率 双频 GPS',
    subtitle: '14 天续航 · 100+ 运动模式',
    price: 1299,
    originalPrice: 1599,
    sales: '已售 8600 件',
    tags: ['新品', '分期免息'],
    cover: covers[1],
    skus: ['耀夜黑', '星光银'],
    shop: '穿戴官方店',
    reviews: [
      {user: '跑***者', content: 'GPS 定位很快，跑步轨迹和手机对比基本一致，心率也稳。', date: '2026-12-20'},
      {user: '小***鹿', content: '表盘很多，续航十几天没问题，洗澡也不用摘。', date: '2026-12-09'},
    ],
  },
  {
    id: 'p03',
    title: '便携榨汁杯 家用小型充电式 随行杯',
    subtitle: '300ml 容量 · Type-C 充电',
    price: 69,
    originalPrice: 129,
    sales: '已售 5.6 万件',
    tags: ['秒杀', '包邮'],
    cover: covers[2],
    skus: ['薄荷绿', '樱花粉'],
    shop: '厨小居日用品',
    reviews: [
      {user: '早***餐', content: '打果汁很细腻，清洗也方便，办公室用刚好。', date: '2026-12-15'},
      {user: 'L***a', content: '动力比想象中足，苹果加胡萝卜也能打匀。', date: '2026-12-05'},
      {user: '阿***呀', content: '杯盖密封好，放包里不会漏。', date: '2026-11-28'},
    ],
  },
  {
    id: 'p04',
    title: '全麦吐司面包 早餐代餐 整箱 1000g',
    subtitle: '低脂高纤 · 独立小包装',
    price: 39.9,
    originalPrice: 59.9,
    sales: '已售 12 万件',
    tags: ['自营', '次日达'],
    cover: covers[3],
    skus: ['原味', '紫米', '南瓜'],
    shop: '麦香食品专营店',
    reviews: [
      {user: '减***期', content: '配料表干净，口感松软不干，加热一下更好吃。', date: '2026-12-19'},
      {user: '泡***奶', content: '独立包装很方便，一箱吃了两周。', date: '2026-12-03'},
    ],
  },
  {
    id: 'p05',
    title: '空气炸锅 大容量家用 无油低脂 触控面板',
    subtitle: '5.5L 容量 · 360° 热风循环',
    price: 399,
    originalPrice: 699,
    sales: '已售 1.8 万件',
    tags: ['以旧换新', '分期免息'],
    cover: covers[4],
    skus: ['奶油白', '雾霾蓝'],
    shop: '厨电官方旗舰店',
    reviews: [
      {user: '炸***锅', content: '鸡翅薯条都很脆，不用翻面，清洗也简单。', date: '2026-12-21'},
      {user: '小***厨', content: '容量够一家三口，预热很快，噪音能接受。', date: '2026-12-12'},
      {user: '米***线', content: '面板操作直观，老人也会用。', date: '2026-12-01'},
    ],
  },
  {
    id: 'p06',
    title: '轻便跑步鞋 男女同款 缓震透气 运动鞋',
    subtitle: '回弹中底 · 透气网面',
    price: 259,
    originalPrice: 459,
    sales: '已售 3.4 万件',
    tags: ['新品', '包邮'],
    cover: covers[5],
    skus: ['39', '40', '41', '42', '43'],
    shop: '动起来运动专营店',
    reviews: [
      {user: '五***米', content: '上脚很轻，跑十公里脚底不酸，透气也好。', date: '2026-12-17'},
      {user: 'C***o', content: '尺码标准，颜色好看，日常通勤也能穿。', date: '2026-12-08'},
    ],
  },
  {
    id: 'p07',
    title: '保温杯 316 不锈钢 大容量 便携水杯',
    subtitle: '500ml · 12 小时保温',
    price: 89,
    originalPrice: 159,
    sales: '已售 7.2 万件',
    tags: ['秒杀', '包邮'],
    cover: covers[6],
    skus: ['曜石黑', '珍珠白', '松石绿'],
    shop: '器物家居旗舰店',
    reviews: [
      {user: '热***茶', content: '早上装的热水下午还烫嘴，密封圈严实不漏。', date: '2026-12-16'},
      {user: 'W***n', content: '手感很好，容量合适，放包侧袋正合适。', date: '2026-12-06'},
    ],
  },
  {
    id: 'p08',
    title: '机械键盘 87 键 热插拔 客制化 三模连接',
    subtitle: 'Gasket 结构 · 全键无冲',
    price: 349,
    originalPrice: 599,
    sales: '已售 9800 件',
    tags: ['新品', '分期免息'],
    cover: covers[7],
    skus: ['白灰撞色', '黑透', '蓝白'],
    shop: '键玩外设店',
    reviews: [
      {user: '码***农', content: '手感绵软，声音不吵，办公室用也没问题。', date: '2026-12-20'},
      {user: 'Z***e', content: '三模切换方便，电池续航也不错。', date: '2026-12-10'},
      {user: '夜***猫', content: '键帽做工可以，没有明显的毛边。', date: '2026-11-30'},
    ],
  },
  {
    id: 'p09',
    title: '手冲咖啡豆 中度烘焙 云南产地 250g×2 袋',
    subtitle: '坚果可可风味 · 现磨现烘',
    price: 79,
    originalPrice: 128,
    sales: '已售 2.1 万件',
    tags: ['自营', '次日达'],
    cover: covers[8],
    skus: ['咖啡豆', '研磨粉'],
    shop: '山野咖啡旗舰店',
    reviews: [
      {user: '拿***铁', content: '风味很干净，有坚果香，冷热都好喝。', date: '2026-12-18'},
      {user: 'Y***i', content: '烘焙日期很新，开封香气足。', date: '2026-12-04'},
    ],
  },
  {
    id: 'p10',
    title: '儿童积木桌 大颗粒拼装 益智玩具 桌椅套装',
    subtitle: '120 颗 · 环保材质',
    price: 199,
    originalPrice: 329,
    sales: '已售 1.2 万件',
    tags: ['包邮', '7 天无理由'],
    cover: covers[9],
    skus: ['基础版', '豪华版'],
    shop: '童趣玩具专营店',
    reviews: [
      {user: '两***娃', content: '桌椅很稳，积木边缘圆润，孩子玩得很专注。', date: '2026-12-13'},
      {user: 'N***a', content: '安装简单，收纳空间够用。', date: '2026-12-02'},
    ],
  },
  {
    id: 'p11',
    title: '电动牙刷 声波震动 五档模式 Type-C 充电',
    subtitle: '30 天续航 · IPX7 防水',
    price: 149,
    originalPrice: 299,
    sales: '已售 4.5 万件',
    tags: ['秒杀', '包邮'],
    cover: covers[10],
    skus: ['经典白', '樱花粉'],
    shop: '个护健康旗舰店',
    reviews: [
      {user: '牙***白', content: '震感柔和不刺激牙龈，刷头换起来很方便。', date: '2026-12-19'},
      {user: 'h***o', content: '充一次电用了快一个月，性价比高。', date: '2026-12-07'},
      {user: '泡***芙', content: '刷得很干净，敏感模式很舒服。', date: '2026-11-29'},
    ],
  },
  {
    id: 'p12',
    title: '折叠收纳箱 家用大号 加厚塑料 带滑轮',
    subtitle: '55L 容量 · 可叠放',
    price: 59,
    originalPrice: 99,
    sales: '已售 6.8 万件',
    tags: ['包邮', '7 天无理由'],
    cover: covers[11],
    skus: ['单个装', '两个装'],
    shop: '简洁家居生活馆',
    reviews: [
      {user: '收***纳', content: '容量很大，滑轮顺滑，折叠起来不占地方。', date: '2026-12-14'},
      {user: 'M***y', content: '材质厚实，装满书也不变形。', date: '2026-12-05'},
    ],
  },
];

export const FLASH_SALE = PRODUCTS.slice(2, 6);

function rankScore(product: Product): number {
  const key = `${product.id}-${product.price}-${product.sales}`;
  let score = 7;
  for (let i = 0; i < 60000; i += 1) {
    score = (score * 31 + key.charCodeAt(i % key.length) + i) % 1000000007;
  }
  return score;
}

export function findProduct(id: string): Product | undefined {
  return PRODUCTS.find(product => product.id === id);
}

export function loadFeed(): Promise<Product[]> {
  return new Promise(resolve => {
    const ranked = PRODUCTS.map(product => ({product, score: rankScore(product)}))
      .sort((a, b) => b.score - a.score)
      .map(item => item.product);
    setTimeout(() => resolve(ranked), 600);
  });
}
