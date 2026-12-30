import type {Article, ArticleCategory, Track} from './types';

type ArticleSeed = {
  id: string;
  category: ArticleCategory;
  title: string;
  summary: string;
  source: string;
  time: string;
  likes: number;
  tint: string;
};

const SEEDS: ArticleSeed[] = [
  {
    id: 'night-run',
    category: 'life',
    title: '城市夜跑路线更新：沿江 8 座桥一次跑完',
    summary: '新路线从滨江公园出发，经过三座步行桥和两处补给点，全程约 9.6 公里，夜间照明已经全部开放。',
    source: '城市生活',
    time: '2 小时前',
    likes: 128,
    tint: '#DCE8F5',
  },
  {
    id: 'foldable',
    category: 'tech',
    title: '折叠屏应用适配进入深水区，多窗口成为常态',
    summary: '越来越多应用开始同时适配折叠态、展开态和分屏窗口，开发者需要重新思考布局、字号与颜色的可读性。',
    source: '数字前沿',
    time: '5 小时前',
    likes: 86,
    tint: '#E6E1F5',
  },
  {
    id: 'coffee',
    category: 'life',
    title: '夏夜咖啡地图：六家开到凌晨的小店',
    summary: '我们走访了老城区和江边的六家咖啡馆，记录下它们的招牌饮品、营业时间和最舒服的座位。',
    source: '城市生活',
    time: '昨天',
    likes: 243,
    tint: '#F5E8D7',
  },
  {
    id: 'city-video',
    category: 'photo',
    title: '一分钟看完本周城市影像',
    summary: '航拍、街拍和延时摄影混剪，记录这一周里城市的日出、晚霞和周末市集。',
    source: '影像周刊',
    time: '昨天',
    likes: 57,
    tint: '#D9F0E4',
  },
  {
    id: 'reading-report',
    category: 'tech',
    title: '屏幕阅读报告：夜间模式不只是把背景变黑',
    summary: '一份面向五千名用户的阅读报告指出，夜间阅读时的文字亮度、对比度和行距，直接决定长时间阅读的舒适度。',
    source: '数字前沿',
    time: '2 天前',
    likes: 41,
    tint: '#F2DCE0',
  },
  {
    id: 'library-night',
    category: 'culture',
    title: '社区图书馆延长开放时间，晚间自习座位紧俏',
    summary: '闭馆时间推迟到晚上十点后，周边读者明显增多，馆方正在协调更多自习区域和志愿者值班。',
    source: '文化观察',
    time: '2 天前',
    likes: 92,
    tint: '#E3EEDF',
  },
  {
    id: 'metro-line',
    category: 'life',
    title: '地铁新线试运营：换乘时间缩短六分钟',
    summary: '新线连接火车站与科技园，早高峰发车间隔约四分钟，两处换乘通道已经同步开放。',
    source: '城市生活',
    time: '3 天前',
    likes: 67,
    tint: '#DCE9F0',
  },
  {
    id: 'render-engine',
    category: 'tech',
    title: '开源社区发布新一代轻量渲染引擎',
    summary: '新引擎把布局与绘制拆成两条管线，在折叠、分屏等窗口连续变化时保持帧率稳定。',
    source: '数字前沿',
    time: '3 天前',
    likes: 134,
    tint: '#E8E4F7',
  },
  {
    id: 'factory-art',
    category: 'culture',
    title: '老厂房改造艺术区，周末市集人气回升',
    summary: '保留原有钢架和天窗的展厅里，手作摊位与小型演出交错排布，周末两天接待了上万名观众。',
    source: '文化观察',
    time: '4 天前',
    likes: 108,
    tint: '#F1E4D8',
  },
  {
    id: 'skyline',
    category: 'photo',
    title: '航拍镜头里的城市天际线',
    summary: '从清晨薄雾到日落金光，摄影师用无人机在同一机位记录下城市轮廓的变化。',
    source: '影像周刊',
    time: '4 天前',
    likes: 76,
    tint: '#DDEAF5',
  },
  {
    id: 'breakfast',
    category: 'life',
    title: '早餐摊的清晨五点：一条街的烟火气',
    summary: '豆浆、煎饼和小笼包在五点半准时出摊，熟客们不用开口，老板就知道要加什么。',
    source: '城市生活',
    time: '5 天前',
    likes: 189,
    tint: '#F7E9CF',
  },
  {
    id: 'watch-health',
    category: 'tech',
    title: '智能手表健康监测背后的算法逻辑',
    summary: '从传感器采样到异常提醒，算法团队解释了误报是怎么被过滤掉的，以及为什么不建议只看单次结果。',
    source: '数字前沿',
    time: '5 天前',
    likes: 52,
    tint: '#E4EEF2',
  },
  {
    id: 'museum-night',
    category: 'culture',
    title: '博物馆夜场开放，年轻观众排队看展',
    summary: '每周五延长到晚上九点，配合讲解和互动装置，不少观众第一次完整看完常设展。',
    source: '文化观察',
    time: '6 天前',
    likes: 121,
    tint: '#EAE4F2',
  },
  {
    id: 'rain-street',
    category: 'photo',
    title: '街头摄影：雨天里的倒影',
    summary: '雨水把路面变成镜子，行人、招牌和车灯在倒影里重新排列成新的画面。',
    source: '影像周刊',
    time: '6 天前',
    likes: 64,
    tint: '#DCE8EC',
  },
  {
    id: 'electric-bus',
    category: 'life',
    title: '新能源公交全面上线，车厢更安静',
    summary: '新车上线后车内噪音明显降低，沿线充电站也已经投入使用，部分线路延长了末班时间。',
    source: '城市生活',
    time: '1 周前',
    likes: 83,
    tint: '#E0F0E6',
  },
  {
    id: 'fold-repair',
    category: 'tech',
    title: '折叠屏维修成本下降，售后体系逐步完善',
    summary: '屏幕模组和铰链的维修价格比去年同期低了一截，更多门店支持现场检测和当天取机。',
    source: '数字前沿',
    time: '1 周前',
    likes: 73,
    tint: '#E9E2F3',
  },
  {
    id: 'bookstore',
    category: 'culture',
    title: '独立书店的生存实验：卖书也卖时间',
    summary: '书店把一半空间改成阅读与活动区，靠会员和线下活动维持经营，也留住了一批固定读者。',
    source: '文化观察',
    time: '1 周前',
    likes: 147,
    tint: '#F2E7DA',
  },
  {
    id: 'bridge-lapse',
    category: 'photo',
    title: '延时摄影记录跨江大桥合龙',
    summary: '历时三个月的定点拍摄，把吊装、焊接和桥面铺装压缩成两分钟，记录下合龙的最后一刻。',
    source: '影像周刊',
    time: '1 周前',
    likes: 95,
    tint: '#DFE7F0',
  },
  {
    id: 'canteen',
    category: 'life',
    title: '社区食堂推出小份菜，减少浪费更受欢迎',
    summary: '同样的价格可以选两种搭配，老人和上班族都喜欢，后厨的厨余量也明显下降。',
    source: '城市生活',
    time: '2 周前',
    likes: 112,
    tint: '#F5EAD8',
  },
  {
    id: 'edge-compute',
    category: 'tech',
    title: '本地算力中心启用，中小企业可按需调用',
    summary: '算力按小时计费，支持从推理到渲染的多种任务，园区内的企业可以先申请试用额度。',
    source: '数字前沿',
    time: '2 周前',
    likes: 58,
    tint: '#E2EAF4',
  },
];

const CATEGORY_BODIES: Record<ArticleCategory, string[]> = {
  tech: [
    '在移动设备形态越来越多的今天，应用需要面对的不再是一块固定尺寸的屏幕。折叠、展开、分屏和自由窗口会在几秒钟内连续改变可用空间，页面布局如果只在启动时计算一次，就很容易在变化过程中出现错位和闪烁。',
    '工程师把问题拆成了几段来看：窗口尺寸从哪里来，组件如何消费这些尺寸，布局变化时哪些状态需要保留。尺寸本身并不复杂，难的是让所有这些环节在同一个节奏上更新，而不是互相等待。',
    '一个常见的误区是把折叠状态当成布局条件。设备姿态只是窗口变化的原因之一，拖拽分屏、旋转屏幕同样会改变尺寸，却不一定伴随姿态事件，所以页面更可靠的做法始终是跟随当前窗口。',
    '性能方面，团队发现最昂贵的部分往往不是绘制，而是每次尺寸变化都重新生成派生数据。把与宽度无关的计算移出渲染路径、把真正的布局变化收敛到离散的档位，可以显著减少主线程上的阻塞。',
    '对于动画，原则是保持值的连续性：切换布局之前配置一次过渡，持续运行的动画值放在稳定的位置，不要因为一次窗口事件就重新创建。视觉上的平滑，来自同一批元素从旧位置移动到新位置，而不是两棵不同的界面互相替换。',
    '测试团队在真实设备上反复折展，记录每个关键节点的位置和状态。他们更关注过程中的中间帧：有没有短暂的白屏、元素是否从原来所在的位置连续地移动过去、正在进行的播放和输入有没有被打断。',
  ],
  life: [
    '清晨六点，街道刚刚苏醒，早餐摊的蒸汽和公交车的提示音混在一起。对很多居民来说，这些熟悉的细节比任何数据都更能说明城市正在恢复活力。',
    '这次走访沿着贯穿城区的河道展开，记录下沿线的步道、休息点和照明情况。傍晚之后，跑步和骑行的人明显增多，几处新增的补给点也有志愿者值守。',
    '受访者提到最多的变化是通行更顺畅了。新的公交线路把社区、学校和产业园连接起来，换乘通道也做了拓宽，高峰时段的等待时间比过去短了不少。',
    '社区工作人员介绍，后续还会根据实际使用情况调整开放时间和设施分布，尤其是夜间照明和雨天防滑这些容易被忽略的细节，需要在日常维护中持续跟进。',
    '不少居民把这里当作日常生活的一部分：下了班来走两圈，周末带孩子来认识植物，或者在长椅上坐一会儿。这些看似普通的场景，构成了城市生活最稳定的底色。',
    '记者离开时天色已暗，路灯依次亮起。河面上倒映着桥和楼的轮廓，跑步的人从身边经过，脚步声和远处的车流声交织在一起。',
  ],
  culture: [
    '走进展厅，最先看到的是被完整保留下来的旧钢架和天窗。阳光从高处落下来，落在新铺的地面和展墙上，工业时代的痕迹与今天的展陈方式并置在一起。',
    '策展人介绍说，这次改造没有把老建筑变成一座全新的盒子，而是尽量让空间保持原来的尺度。展品和活动内容都围绕“城市记忆”展开，希望观众能在浏览中想起自己与这座城市的联系。',
    '周末的市集是另一种热闹。手工艺人、独立出版机构和附近的居民把摊位摆在厂房之间，孩子们在空地上奔跑，舞台上的演出与远处的机器声形成奇妙的呼应。',
    '馆方也在尝试更灵活的开放方式：夜场、讲解、工作坊和线上导览。工作人员说，年轻观众的比例正在提高，他们更愿意为一次完整的体验停下来。',
    '一位常来的读者说，书店和图书馆对他来说不只是借阅场所，更像是一个可以慢下来的公共空间。这里有熟悉的店员、固定的座位，也有偶然遇到的讲座和新朋友。',
    '从旧厂房到社区图书馆，这些空间的变化并不喧闹，却在慢慢改变人们的日常。如何让它们持续运转，而不只是热闹一阵，是所有人都在思考的问题。',
  ],
  photo: [
    '摄影师在同一处天台架好设备，从清晨一直等到日落。光线每时每刻都在变化，云层、雾气和建筑表面的反光让同一幅构图呈现出完全不同的层次。',
    '这组照片没有使用复杂的后期，只做了基本的曝光和色彩校正。拍摄者更在意的是真实的瞬间：行人抬头看天的样子，雨后路面短暂出现的倒影，以及傍晚亮起的第一盏路灯。',
    '延时摄影的部分拍摄了三个月。每天固定的时间、固定的机位，把施工和季节的变化压缩在一起。最后合龙的那一天，天气并不理想，但桥体在云层下反而显得更加清晰。',
    '影像团队把素材剪成一分钟左右的短片，配上现场的环境声。他们希望观众注意到的不是某个特别壮观的镜头，而是城市在平常日子里的细微变化。',
    '拍摄过程中也有不少遗憾：错过的光线、来不及架好的机位、突然下起的雨。但正是这些不确定，让下一次按下快门仍然值得期待。',
    '这些画面最终会出现在展览和线上栏目里。对很多观众来说，它们提供了一个重新观察日常的视角——原来每天经过的地方，换一个时间和角度，也可以如此动人。',
  ],
};

const BODY_ORDER: Record<ArticleCategory, number[]> = {
  tech: [0, 3, 1, 4, 2, 5],
  life: [1, 0, 4, 2, 5, 3],
  culture: [0, 2, 4, 1, 5, 3],
  photo: [0, 2, 1, 4, 3, 5],
};

export const READING_ARTICLES: Article[] = SEEDS.map((seed, index) => {
  const bodies = CATEGORY_BODIES[seed.category];
  const order = BODY_ORDER[seed.category];
  return {
    ...seed,
    body: [seed.summary, ...order.map(offset => bodies[(offset + index) % bodies.length])],
  };
});

type TrackSeed = {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  cover: string;
  accent: string;
  lyricLines: string[];
};

const TRACK_SEEDS: TrackSeed[] = [
  {
    id: 'night-walk',
    title: '晚风与霓虹',
    artist: '城市漫游',
    album: '夜行记录',
    duration: 218,
    cover: '#5B4BC4',
    accent: '#A99BFF',
    lyricLines: [
      '晚风从街角吹过来',
      '霓虹在水面上摇摆',
      '我们沿着河岸慢慢走',
      '把没说完的话藏在口袋里',
      '路灯把影子拉得很长',
      '远处的钟声敲过十点',
      '你说今晚不急着回家',
      '我就陪你把这条路走完',
      '车流像一条发光的河',
      '从我们身后安静流过',
      '如果时间可以停在这里',
      '就让风替我们记住这一刻',
    ],
  },
  {
    id: 'paper-plane',
    title: '纸飞机航线',
    artist: '午后电台',
    album: '晴天备忘录',
    duration: 196,
    cover: '#B85C8A',
    accent: '#F0A6C8',
    lyricLines: [
      '折一架纸飞机写上名字',
      '从教室最后一排飞出去',
      '它越过操场的白线',
      '落在夏天快要结束的午后',
      '我们追着它跑过走廊',
      '把笑声留在楼梯拐角',
      '后来它飞去了哪里',
      '没有人真的知道',
      '很多年以后再想起',
      '那年风的方向',
      '纸飞机还在阳光里',
      '慢慢飞过记忆的窗口',
      '如果还能回到那一天',
      '我想再试一次',
    ],
  },
  {
    id: 'sea-breeze',
    title: '海边的信号',
    artist: '北岸',
    album: '潮汐来信',
    duration: 242,
    cover: '#2E7D8F',
    accent: '#7FD3E0',
    lyricLines: [
      '收音机里只剩下雪花声',
      '海岸线在窗外慢慢后退',
      '你把频率调到很远的频道',
      '说那里能收到明天的天气',
      '潮水一遍一遍地靠近',
      '又退回到原来的位置',
      '像某些没有说出口的约定',
      '在海风里反复停留',
      '灯塔转过头的时候',
      '我看见你的侧脸',
      '夜那么长那么安静',
      '只有浪声还在继续',
      '把这一刻录进磁带里',
      '寄给以后某个清晨',
    ],
  },
  {
    id: 'slow-train',
    title: '慢车经过',
    artist: '南方小站',
    album: '沿途风景',
    duration: 205,
    cover: '#8A6B3F',
    accent: '#E3C28C',
    lyricLines: [
      '绿皮车在傍晚准时发车',
      '窗外的稻田连成一片',
      '对面的大叔剥开橘子',
      '空气里都是淡淡的甜味',
      '小站只停两分钟',
      '有人下车有人上车',
      '广播里念着下一站名字',
      '声音有点模糊却让人安心',
      '我把额头靠在玻璃上',
      '看电线杆一根根后退',
      '这段路不算远也不算近',
      '刚好够想完一些事情',
    ],
  },
  {
    id: 'moonlight',
    title: '月光便利店',
    artist: '深夜食堂',
    album: '凌晨两点',
    duration: 228,
    cover: '#3F4D8E',
    accent: '#9FB2FF',
    lyricLines: [
      '凌晨两点的便利店',
      '灯光比白天还要明亮',
      '店员在整理货架',
      '关东煮的汤冒着热气',
      '我买了一瓶温热的牛奶',
      '站在窗边看雨落下来',
      '玻璃上倒映着招牌',
      '和这个城市疲惫的脸',
      '收银机发出轻轻一声',
      '像替夜晚说了晚安',
      '走出门的时候雨停了',
      '月亮从云后面探出头来',
      '明天醒来又是新的一天',
      '此刻先慢慢走回家',
    ],
  },
  {
    id: 'morning-light',
    title: '清晨第一班地铁',
    artist: '城市漫游',
    album: '夜行记录',
    duration: 188,
    cover: '#3E8B6B',
    accent: '#9BE0C1',
    lyricLines: [
      '清晨第一班地铁进站',
      '站台上还没有多少人',
      '车窗里映着刚刚亮起的天空',
      '城市像刚刚翻开的一本书',
      '有人靠着扶手打盹',
      '有人低头检查今天的行程',
      '车厢穿过一条长长的隧道',
      '把黑夜留在身后',
      '下一站是日出',
      '广播里的声音很轻',
      '我们都在去往各自的白天',
      '带着昨晚没做完的梦',
    ],
  },
];

export const TRACKS: Track[] = TRACK_SEEDS.map(seed => {
  const {lyricLines, ...rest} = seed;
  const span = seed.duration - 12;
  const step = span / lyricLines.length;
  return {
    ...rest,
    lyrics: lyricLines.map((text, index) => ({
      time: Math.floor(index * step),
      text,
    })),
  };
});
