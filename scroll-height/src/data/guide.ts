export type GuideTab = 'comments' | 'itinerary' | 'qa';

export type Comment = {
  id: string;
  name: string;
  time: string;
  content: string;
  likes: number;
  color: string;
};

export type DayPlan = {
  id: string;
  day: string;
  place: string;
  paragraphs: string[];
};

export type Question = {
  id: string;
  question: string;
  answer: string;
  asks: number;
};

export const GUIDE = {
  title: '三亚五日亲子游：海边、雨林和夜市一次打卡',
  author: '旅行日记',
  avatarColor: '#0A59F7',
  stats: '1.2万阅读 · 3268 收藏',
  location: '海棠湾 · 日出',
};

export const GUIDE_TABS: {key: GuideTab; label: string; count: number}[] = [
  {key: 'comments', label: '评论', count: 24},
  {key: 'itinerary', label: '行程', count: 5},
  {key: 'qa', label: '问答', count: 12},
];

const COMMENT_COLORS = ['#0A59F7', '#E84026', '#0E9F6E', '#8B5CF4', '#F59E0B'];

const COMMENT_SOURCE: [string, string, string, number][] = [
  ['木子李', '10分钟前', '带娃照着走了一趟，第二天蜈支洲岛的船票一定要提前买，现场排队太久。', 128],
  ['海风不咸', '32分钟前', '请问亚特兰蒂斯水世界值得去吗？两个孩子一个 6 岁一个 10 岁。', 56],
  ['一只柚子', '1小时前', '行程安排得很松，老人家也跟得动，感谢楼主。', 210],
  ['小岛来信', '2小时前', '第一市场的海鲜加工记得货比三家，我们那家味道不错。', 88],
  ['阿澄', '3小时前', '夜市那段太真实了，清补凉一口气吃了两碗。', 143],
  ['南方有雨', '5小时前', '租车自驾的话停车方便吗？酒店要收停车费吗？', 34],
  ['芒果不甜', '6小时前', '收藏了，寒假准备出发。', 67],
  ['周周', '8小时前', '雨林那边蚊虫多吗，需要带驱蚊液吗？', 45],
  ['凉风有信', '10小时前', '头图的日出是在后海拍的吗？', 29],
  ['桃子罐头', '昨天', '酒店亲子房记得要高楼层，海景真的绝。', 156],
  ['陈小满', '昨天', '带婴儿车去蜈支洲岛方便吗？', 22],
  ['一粒沙', '昨天', '五天行程刚好，不赶也不无聊。', 98],
  ['Kiwi', '昨天', '请问楼主门票大概花了多少？', 51],
  ['蓝鲸', '昨天', '夜市推荐椰子饭，别错过。', 77],
  ['半糖去冰', '昨天', '和爸妈一起去的，他们最喜欢南山那一站。', 64],
  ['山与海', '2天前', '攻略很细，交通那段写得特别清楚。', 132],
  ['小鹿乱撞', '2天前', '请问雨林可以推婴儿车吗？', 19],
  ['早起困难户', '2天前', '为了看日出定了五点的闹钟，值了。', 201],
  ['云朵棉花', '2天前', '海鲜那顿人均多少呀？', 41],
  ['迟到的信', '3天前', '收藏了，明年带娃去。', 73],
  ['阿栗', '3天前', '防晒一定要做好，孩子第一天就晒红了。', 166],
  ['一颗青梅', '3天前', '潜水项目小孩能玩吗？', 38],
  ['岛屿慢递', '4天前', '楼主的照片真好看，用的什么相机？', 57],
  ['柚子茶', '4天前', '五天四晚的预算大概多少？', 86],
];

export const COMMENTS: Comment[] = COMMENT_SOURCE.map(([name, time, content, likes], index) => ({
  id: `${index + 1}`,
  name,
  time,
  content,
  likes,
  color: COMMENT_COLORS[index % COMMENT_COLORS.length],
}));

export const DAY_PLANS: DayPlan[] = [
  {
    id: '1',
    day: 'Day 1',
    place: '海棠湾',
    paragraphs: [
      '中午到凤凰机场，取车后直奔海棠湾，约 40 分钟车程。入住后先在酒店沙滩踩水，傍晚在后海村看日落。',
      '晚餐在林旺夜市解决，清补凉和烤生蚝是必吃项，人均 60 元左右。',
    ],
  },
  {
    id: '2',
    day: 'Day 2',
    place: '蜈支洲岛',
    paragraphs: [
      '早上 8 点前到码头，避开旅行团高峰。岛上的环岛电瓶车建议买票，步行到观日岩往返要两个多小时。',
      '下午回程后在酒店泳池放松，晚上看了一场海边电影。',
    ],
  },
  {
    id: '3',
    day: 'Day 3',
    place: '亚龙湾热带天堂森林公园',
    paragraphs: [
      '过江龙索桥和千里伞排队的最多，建议开园就先去。雨林里湿度大，给孩子备一套换洗衣物。',
      '下午去亚龙湾沙滩，沙质比海棠湾细，适合小朋友挖沙。',
    ],
  },
  {
    id: '4',
    day: 'Day 4',
    place: '南山文化旅游区',
    paragraphs: [
      '南山景区很大，电瓶车票值得买。海上观音像前的广场视野开阔，是拍照的好位置。',
      '中午在景区里的素斋餐厅用餐，下午回市区休整。',
    ],
  },
  {
    id: '5',
    day: 'Day 5',
    place: '第一市场 · 返程',
    paragraphs: [
      '上午睡到自然醒，去第一市场买海鲜找加工店，记得先问清加工费。',
      '下午根据航班时间前往机场，预留至少两小时。',
    ],
  },
];

export const QUESTIONS: Question[] = [
  {id: '1', question: '几月去三亚最合适？', answer: '11 月到次年 4 月是旺季，气候舒适；5 月到 10 月炎热多雨，但价格便宜、游客少。', asks: 312},
  {id: '2', question: '带孩子需要带什么？', answer: '防晒霜、驱蚊液、泳衣、沙滩鞋和常用药品。雨林和海滩各备一套换洗衣物。', asks: 208},
  {id: '3', question: '机场到海棠湾怎么走？', answer: '打车约 40 分钟、100 元左右；也有机场大巴直达海棠湾，约 50 分钟。', asks: 176},
  {id: '4', question: '蜈支洲岛门票要提前买吗？', answer: '旺季建议提前一天在线上购票，现场排队时间比较长。', asks: 154},
  {id: '5', question: '雨林景区可以推婴儿车吗？', answer: '部分步道台阶多，婴儿车不方便，建议背带。', asks: 120},
  {id: '6', question: '海鲜加工怎么避坑？', answer: '先在市场买海鲜，再找加工店；加工费按做法明码标价，下单前确认。', asks: 118},
  {id: '7', question: '酒店选海棠湾还是亚龙湾？', answer: '海棠湾酒店新、亲子设施多；亚龙湾沙质更好、离市区近。', asks: 96},
  {id: '8', question: '五天行程需要租车吗？', answer: '景点分散，租车更方便；不租车可以打车或报一日游。', asks: 90},
  {id: '9', question: '潜水项目小孩能参加吗？', answer: '一般要求 8 岁以上，且有教练陪同；具体以景区规定为准。', asks: 84},
  {id: '10', question: '夜市推荐哪个？', answer: '林旺夜市离海棠湾近，第一市场夜市在市区，种类更多。', asks: 76},
  {id: '11', question: '看日出要去哪里？', answer: '后海村和酒店沙滩都可以，日出时间夏季约 6 点、冬季约 7 点。', asks: 70},
  {id: '12', question: '人均预算大概多少？', answer: '五天四晚不含机票约 2500～3500 元，视酒店档次而定。', asks: 66},
];
