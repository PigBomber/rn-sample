import type {ImageSourcePropType} from 'react-native';

export type RegionId = 'coast' | 'peak' | 'town' | 'city';
export type Region = {
  key: RegionId;
  name: string;
  title: string;
  intro: string;
  length: string;
  icon: ImageSourcePropType;
  selectedIcon: ImageSourcePropType;
  cover: ImageSourcePropType;
  stops: readonly [string, string, string][];
};

export const regions: readonly Region[] = [
  {
    key: 'coast', name: '海岸', title: '白塔岬的风', length: '4.2 km',
    intro: '沿着海边的木栈道，走到红白相间的灯塔。',
    icon: require('./images/navigation/coast.png'),
    selectedIcon: require('./images/navigation/coast_on.png'),
    cover: require('./images/places/coast.jpg'),
    stops: [
      ['14:00', '渔人码头', '从老渡口出发，看渔船回港。'],
      ['15:30', '听潮栈道', '沿途有几处面朝海湾的长椅。'],
      ['17:10', '白塔岬', '在灯塔西侧的草坡看落日。'],
    ],
  },
  {
    key: 'peak', name: '山野', title: '松林尽头的湖', length: '6.8 km',
    intro: '顺着溪水向上，穿过松林，在湖边停下来。',
    icon: require('./images/navigation/peak.png'),
    selectedIcon: require('./images/navigation/peak_on.png'),
    cover: require('./images/places/peak.jpg'),
    stops: [
      ['08:10', '山脚小站', '出站后沿木牌指引进入步道。'],
      ['09:20', '溪谷石桥', '过桥后向左，走平缓的林间小路。'],
      ['11:00', '云杉湖', '在湖畔的营地休息，远眺雪线。'],
    ],
  },
  {
    key: 'town', name: '古镇', title: '桥下有船经过', length: '2.6 km',
    intro: '穿过石板小巷，沿河寻访旧时的茶馆和书铺。',
    icon: require('./images/navigation/town.png'),
    selectedIcon: require('./images/navigation/town_on.png'),
    cover: require('./images/places/town.jpg'),
    stops: [
      ['13:30', '南门茶馆', '点一壶桂花茶，坐到临河的窗边。'],
      ['15:00', '拱桥书铺', '沿着东岸走到石拱桥，书铺就在桥下。'],
      ['16:40', '灯笼巷', '屋檐下的灯笼会在黄昏亮起。'],
    ],
  },
  {
    key: 'city', name: '城市', title: '入夜的滨江路', length: '3.5 km',
    intro: '等大桥亮起第一盏灯，沿江步行到城市的另一侧。',
    icon: require('./images/navigation/city.png'),
    selectedIcon: require('./images/navigation/city_on.png'),
    cover: require('./images/places/city.jpg'),
    stops: [
      ['17:30', '西岸广场', '在广场台阶上等晚霞。'],
      ['18:20', '跨江大桥', '走上人行桥，近看两岸的灯光。'],
      ['19:30', '东岸夜市', '沿桥下的小路去夜市吃碗热面。'],
    ],
  },
];

export const bookmark = {
  off: require('./images/navigation/save.png'),
  on: require('./images/navigation/save_on.png'),
};

export type Ticket = {
  key: 'train' | 'boat' | 'bus';
  title: string;
  from: string;
  to: string;
  code: string;
  depart: string;
  arrive: string;
  detail: string;
  used: boolean;
  icon: ImageSourcePropType;
};

export const tickets: readonly Ticket[] = [
  {
    key: 'train', title: '城际列车', from: '松林北站', to: '白塔湾',
    code: 'C 0621', depart: '08:20', arrive: '09:35',
    detail: '二层候车厅  ·  03 车 06A 座', used: false,
    icon: require('./images/tickets/train.png'),
  },
  {
    key: 'boat', title: '海湾轮渡', from: '白塔湾', to: '灯塔岛',
    code: 'S 1015', depart: '10:15', arrive: '10:40',
    detail: '东侧 2 号栈桥  ·  上层甲板', used: false,
    icon: require('./images/tickets/boat.png'),
  },
  {
    key: 'bus', title: '山间巴士', from: '云杉湖', to: '松林北站',
    code: 'B 0316', depart: '16:30', arrive: '17:20',
    detail: '湖畔营地南门  ·  12 号座', used: true,
    icon: require('./images/tickets/bus.png'),
  },
];
