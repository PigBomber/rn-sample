export type Promo = {
  id: string;
  badge: string;
  title: string;
  period: string;
  bannerTitle: string;
  bannerSubtitle: string;
  desc: string;
};

export const PROMO: Promo = {
  id: 'anniversary',
  badge: '限时促销',
  title: '周年庆 · 全场好物低至 5 折',
  period: '活动时间：12月24日 — 1月7日',
  bannerTitle: '周年庆',
  bannerSubtitle: '全场 5 折起 · 每天两场开抢',
  desc: '活动期间每天 10 点、20 点开抢爆款，每人限购 2 件；下单满 299 元可用 60 元券，叠加店铺优惠后到手价更低。会员另享双倍积分和包邮服务，部分商品不参与活动，具体以商品页说明为准。',
};

export type Coupon = {
  id: string;
  amount: number;
  threshold: string;
  scope: string;
  validity: string;
  products: string[];
  rules: string[];
};

export const COUPONS: Coupon[] = [
  {
    id: 'c60',
    amount: 60,
    threshold: '满 299 元可用',
    scope: '全场通用',
    validity: '2026.12.24 - 2027.01.31',
    products: ['手机数码、家用电器', '服饰鞋包、美妆个护', '食品生鲜、日用百货'],
    rules: [
      '1. 优惠券仅限下单时勾选使用，每笔订单限用一张，不与其它平台券叠加。',
      '2. 优惠券有效期以页面展示为准，过期自动失效，不予补发。',
      '3. 运费、服务费不计入满减金额；订单发生退款时，优惠券按比例退回。',
      '4. 抢购、预售、定金膨胀等特殊活动商品是否适用，以商品页标注为准。',
      '5. 优惠券不可转赠、不可兑现，使用后无法恢复，请确认后再提交订单。',
      '6. 同一用户同一活动仅限领取一次，异常领取的优惠券将被收回。',
      '7. 本活动最终解释权归平台所有，如有疑问请联系在线客服。',
    ],
  },
  {
    id: 'c20',
    amount: 20,
    threshold: '满 99 元可用',
    scope: '仅限食品生鲜',
    validity: '2026.12.24 - 2027.01.07',
    products: ['食品生鲜'],
    rules: [
      '1. 优惠券仅限下单时勾选使用，每笔订单限用一张，不与其它平台券叠加。',
      '2. 优惠券有效期以页面展示为准，过期自动失效，不予补发。',
      '3. 运费、服务费不计入满减金额；订单发生退款时，优惠券按比例退回。',
      '4. 优惠券不可转赠、不可兑现，使用后无法恢复，请确认后再提交订单。',
      '5. 本活动最终解释权归平台所有，如有疑问请联系在线客服。',
    ],
  },
  {
    id: 'c8',
    amount: 8,
    threshold: '满 49 元可用',
    scope: '仅限日用百货',
    validity: '2026.12.24 - 2026.12.31',
    products: ['日用百货'],
    rules: [
      '1. 优惠券仅限下单时勾选使用，每笔订单限用一张，不与其它平台券叠加。',
      '2. 优惠券有效期以页面展示为准，过期自动失效，不予补发。',
      '3. 运费、服务费不计入满减金额；订单发生退款时，优惠券按比例退回。',
      '4. 本活动最终解释权归平台所有，如有疑问请联系在线客服。',
    ],
  },
];

export type Product = {
  id: string;
  name: string;
  price: number;
  tint: string;
};

export const PRODUCTS: Product[] = [
  {id: 'p1', name: '无线降噪耳机 Pro', price: 899, tint: '#DCE9FF'},
  {id: 'p2', name: '轻羽绒羽绒服', price: 599, tint: '#E9E2D6'},
  {id: 'p3', name: '便携榨汁杯', price: 129, tint: '#DFF2E4'},
  {id: 'p4', name: '机械键盘 87 键', price: 399, tint: '#E6E1F5'},
  {id: 'p5', name: '智能手环 9', price: 249, tint: '#FDE6E0'},
  {id: 'p6', name: '即食燕麦片 1kg', price: 39.9, tint: '#F3EBD3'},
  {id: 'p7', name: '电动牙刷', price: 199, tint: '#D8EEF0'},
  {id: 'p8', name: '帆布托特包', price: 159, tint: '#E3E8DC'},
];

export type Gender = '男' | '女' | '保密';

export type Profile = {
  avatarText: string;
  nickname: string;
  userId: string;
  bio: string;
  gender: Gender;
  birthday: string;
  region: string;
  following: number;
  followers: number;
};

export const GENDERS: Gender[] = ['男', '女', '保密'];

export const DEFAULT_PROFILE: Profile = {
  avatarText: '林',
  nickname: '林间有风',
  userId: 'ID 8201 3376',
  bio: '喜欢拍照和徒步，偶尔写点东西。',
  gender: '女',
  birthday: '1996年4月12日',
  region: '浙江 杭州',
  following: 128,
  followers: 2306,
};

export type PostType = '文字' | '图片' | '视频' | '链接';

export const FILTER_TYPES: PostType[] = ['文字', '图片', '视频', '链接'];

export type Post = {
  id: string;
  type: PostType;
  text: string;
  minutesAgo: number;
  likes: number;
  comments: number;
};

export const POSTS: Post[] = [
  {id: '01', type: '图片', text: '周末去山里走了一圈，枫叶红得正好。', minutesAgo: 12, likes: 86, comments: 9},
  {id: '02', type: '文字', text: '今年的目标还剩最后一项，加油收尾。', minutesAgo: 95, likes: 41, comments: 3},
  {id: '03', type: '视频', text: '三分钟学会手机拍星空。', minutesAgo: 240, likes: 312, comments: 47},
  {id: '04', type: '链接', text: '分享一篇文章：徒步装备怎么选。', minutesAgo: 1500, likes: 18, comments: 2},
  {id: '05', type: '文字', text: '降温了，记得添衣。', minutesAgo: 2900, likes: 55, comments: 6},
  {id: '06', type: '图片', text: '楼下的桂花开了。', minutesAgo: 4400, likes: 129, comments: 15},
  {id: '07', type: '视频', text: '海边日落的延时摄影。', minutesAgo: 8700, likes: 488, comments: 61},
  {id: '08', type: '链接', text: '收藏了一个很好的摄影教程。', minutesAgo: 10200, likes: 27, comments: 1},
  {id: '09', type: '文字', text: '新买的镜头到了，周末去试试。', minutesAgo: 13000, likes: 73, comments: 8},
  {id: '10', type: '图片', text: '早餐：燕麦、煎蛋和一杯手冲。', minutesAgo: 26000, likes: 96, comments: 11},
  {id: '11', type: '视频', text: '用手机剪了一条旅行短片。', minutesAgo: 43000, likes: 205, comments: 29},
  {id: '12', type: '文字', text: '读完一本书，记录几句喜欢的话。', minutesAgo: 59000, likes: 64, comments: 7},
];

export type TimeRangeKey = 'all' | 'day' | 'week' | 'month' | 'half' | 'custom';

export type TimeRange = {
  key: TimeRangeKey;
  label: string;
  // 单位：分钟；null 表示不按时间过滤
  within: number | null;
};

export const TIME_RANGES: TimeRange[] = [
  {key: 'all', label: '不限', within: null},
  {key: 'day', label: '最近一天', within: 1440},
  {key: 'week', label: '最近一周', within: 10080},
  {key: 'month', label: '最近一月', within: 43200},
  {key: 'half', label: '最近半年', within: 259200},
  {key: 'custom', label: '自定义时间', within: null},
];

export type SortKey = 'newest' | 'oldest' | 'likes' | 'comments' | 'reposts';

export type SortOption = {
  key: SortKey;
  label: string;
};

export const SORTS: SortOption[] = [
  {key: 'newest', label: '最新发布'},
  {key: 'oldest', label: '最早发布'},
  {key: 'likes', label: '点赞最多'},
  {key: 'comments', label: '评论最多'},
  {key: 'reposts', label: '转发最多'},
];

export type FilterState = {
  types: PostType[];
  time: TimeRangeKey;
  sort: SortKey;
};

export const DEFAULT_FILTER: FilterState = {
  types: [],
  time: 'all',
  sort: 'newest',
};

export function applyFilter(posts: Post[], filter: FilterState): Post[] {
  const range = TIME_RANGES.find(option => option.key === filter.time);
  const result = posts.filter(
    post =>
      (filter.types.length === 0 || filter.types.includes(post.type)) &&
      (range?.within == null || post.minutesAgo <= range.within),
  );
  return [...result].sort((a, b) => {
    switch (filter.sort) {
      case 'oldest':
        return a.minutesAgo - b.minutesAgo;
      case 'likes':
        return b.likes - a.likes;
      case 'comments':
        return b.comments - a.comments;
      case 'reposts':
        return b.likes + b.comments - (a.likes + a.comments);
      default:
        return a.minutesAgo - b.minutesAgo;
    }
  });
}

export function countActiveFilter(filter: FilterState): number {
  let count = filter.types.length;
  if (filter.time !== DEFAULT_FILTER.time) {
    count += 1;
  }
  if (filter.sort !== DEFAULT_FILTER.sort) {
    count += 1;
  }
  return count;
}

export function formatMinutes(minutes: number): string {
  if (minutes < 60) {
    return `${minutes}分钟前`;
  }
  if (minutes < 1440) {
    return `${Math.floor(minutes / 60)}小时前`;
  }
  return `${Math.floor(minutes / 1440)}天前`;
}
