// ---------- 文章阅读 ----------

export const ARTICLE = {
  tags: ['生活', '城市'],
  title: '城市骑行升温：慢下来，才能重新认识一座城',
  author: '林川',
  time: '2小时前',
  reads: '阅读 1.2万',
  lead: '过去一年，越来越多的上班族把通勤方式换成了自行车。骑行不只是从 A 点到 B 点，更成了重新认识城市的一种方式。',
  paragraphs: [
    '早上七点半，天刚亮透，滨江骑行道上已经热闹起来。有人穿着骑行服压低车身，也有人蹬着共享单车慢慢悠悠。对很多人来说，这一段路既不是锻炼，也不是赶路，而是一天里难得不被打扰的时间。',
    '骑行升温的背后，是城市慢行系统的持续完善。近两年，多条沿河、沿湖的绿道贯通，把原来断断续续的骑行路线连成了网。路口的非机动车等待区加宽了，部分路段还专门设置了自行车优先信号，骑行者不必再和机动车抢道。',
    '装备的变化也很明显。公路车、通勤车、折叠车的界限越来越模糊，一款车既要能周末刷街，也要能工作日载着电脑包上班。与之配套的头盔、车灯和货架销量同步上涨，骑行从小众运动变成了日常消费的一部分。',
    '不过，热闹起来之后，新的问题也出现了。一些热门绿道在周末人满为患，速度快慢不一的骑行者混在一起，擦碰时有发生。如何分流、如何提示限速，成了绿道管理的新课题。',
    '或许骑行最大的魅力，就在于它的速度刚刚好——比步行快一些，比开车慢很多。车轮转动的间隙，街角新开的面包店、河边打太极的老人、刚洒过水的梧桐树，都能被一一看见。慢下来，城市也就重新变得具体。',
  ],
  caption: '图 1 周末清晨的滨江骑行道',
  related: [
    {title: '绿道贯通之后：一座城市的慢行系统如何成形', source: '城市观察'},
    {title: '通勤骑行装备怎么选：从车灯到货架', source: '器物'},
    {title: '热门骑行路线限速引热议，管理如何跟上', source: '快讯'},
  ],
  actions: [
    {label: '点赞', count: '1.2万'},
    {label: '评论', count: '326'},
    {label: '收藏', count: '845'},
    {label: '分享', count: ''},
  ],
};

// ---------- 猜你喜欢 ----------

/** 页签下标：0 为「推荐」，其余与 Product.category 对应 */
export const FEED_TABS = ['推荐', '手机数码', '家电家居', '美妆个护', '食品生鲜', '图书文创'];

export type Product = {
  id: string;
  category: number;
  title: string;
  price: number;
  tags: string[];
  sold: string;
  reviews: string;
  shop: string;
  coupon: string;
  color: string;
};

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    category: 1,
    title: '无线降噪头戴式耳机 40 小时长续航',
    price: 1299,
    tags: ['自营', '次日达'],
    sold: '2.3万件',
    reviews: '3.9万条评价',
    shop: '华为官方旗舰店',
    coupon: '满 1000 减 100',
    color: '#5B7BD5',
  },
  {
    id: 'p2',
    category: 1,
    title: '轻薄笔记本升降支架 铝合金',
    price: 399,
    tags: ['自营'],
    sold: '1.9万件',
    reviews: '2.7万条评价',
    shop: '数码配件旗舰店',
    coupon: '满 300 减 40',
    color: '#4FA3C7',
  },
  {
    id: 'p3',
    category: 2,
    title: '折叠收纳箱 55L 三件装 带滑轮',
    price: 129,
    tags: ['包邮'],
    sold: '15万件',
    reviews: '22万条评价',
    shop: '家居日用专营店',
    coupon: '满 99 减 10',
    color: '#E0A05A',
  },
  {
    id: 'p4',
    category: 2,
    title: '全棉四件套 60 支长绒棉 1.8 米床',
    price: 699,
    tags: ['包邮', '次日达'],
    sold: '3.2万件',
    reviews: '5.4万条评价',
    shop: '家纺官方旗舰店',
    coupon: '满 600 减 80',
    color: '#8FBF9F',
  },
  {
    id: 'p5',
    category: 3,
    title: '便携磨豆机 手冲咖啡套装',
    price: 369,
    tags: ['包邮', '自营'],
    sold: '8600件',
    reviews: '1.2万条评价',
    shop: '咖啡实验室旗舰店',
    coupon: '满 300 减 30',
    color: '#A9806B',
  },
  {
    id: 'p6',
    category: 3,
    title: '户外防晒衣 UPF50+ 轻薄透气',
    price: 329,
    tags: ['次日达', '自营'],
    sold: '5.5万件',
    reviews: '7.9万条评价',
    shop: '运动户外旗舰店',
    coupon: '满 300 减 30',
    color: '#D97B8C',
  },
  {
    id: 'p7',
    category: 4,
    title: '保温杯 316 不锈钢 500ml',
    price: 139,
    tags: ['包邮'],
    sold: '27万件',
    reviews: '41万条评价',
    shop: '日用家居专营店',
    coupon: '满 99 减 15',
    color: '#6C8EBF',
  },
  {
    id: 'p8',
    category: 4,
    title: '儿童益智积木 120 粒装',
    price: 259,
    tags: ['自营', '包邮'],
    sold: '9.8万件',
    reviews: '14万条评价',
    shop: '玩具旗舰店',
    coupon: '满 200 减 25',
    color: '#E6B86A',
  },
  {
    id: 'p9',
    category: 5,
    title: '轻量跑步鞋 缓震透气 男款',
    price: 569,
    tags: ['自营', '次日达', '包邮'],
    sold: '4.1万件',
    reviews: '6.8万条评价',
    shop: '运动户外旗舰店',
    coupon: '满 500 减 60',
    color: '#7FB77E',
  },
  {
    id: 'p10',
    category: 5,
    title: '不粘奶锅 20cm 燃气电磁炉通用',
    price: 199,
    tags: ['包邮'],
    sold: '6.7万件',
    reviews: '9.3万条评价',
    shop: '厨具优选店',
    coupon: '满 199 减 20',
    color: '#B9A0D8',
  },
];
