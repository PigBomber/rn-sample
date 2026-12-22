// ---------- 新闻 ----------

export type NewsItem = {
  id: string;
  title: string;
  source: string;
  time: string;
};

export const NEWS: NewsItem[] = [
  {id: '01', title: '多地迎来强冷空气，气温降幅可达 10℃', source: '新华社', time: '08:12'},
  {id: '02', title: '春节假期出行预订进入高峰，机票价格上浮', source: '财经网', time: '08:05'},
  {id: '03', title: '城市马拉松本周日鸣枪，部分道路临时管制', source: '都市晚报', time: '07:58'},
  {id: '04', title: '今年春运预计发送旅客创新高', source: '人民网', time: '07:46'},
  {id: '05', title: '新一轮消费补贴落地，家电以旧换新热度高', source: '经济日报', time: '07:40'},
  {id: '06', title: '台风路径调整，沿海地区启动防风响应', source: '央视新闻', time: '07:31'},
  {id: '07', title: '高校毕业生秋招进入尾声，签约率企稳', source: '中国教育报', time: '07:22'},
  {id: '08', title: '全国铁路实行新列车运行图', source: '人民铁道', time: '07:15'},
  {id: '09', title: '城市更新条例正式施行，老旧小区改造提速', source: '法治日报', time: '07:02'},
  {id: '10', title: '热门博物馆延长开放时间，推出夜场', source: '文化播报', time: '06:55'},
  {id: '11', title: '国产大模型迭代升级，推理成本再降三成', source: '科技日报', time: '06:48'},
  {id: '12', title: '新款折叠屏手机发布，铰链结构进一步升级', source: '智机坊', time: '06:40'},
  {id: '13', title: '固态电池中试线投产，能量密度突破 400Wh/kg', source: '第一电动', time: '06:32'},
  {id: '14', title: '海底数据中心二期工程开工建设', source: '海洋时报', time: '06:21'},
  {id: '15', title: '量子计算云平台向高校开放免费算力', source: '科学前线', time: '06:10'},
  {id: '16', title: '可回收火箭完成第三次海上着陆试验', source: '航天瞭望', time: '06:02'},
  {id: '17', title: '新能源汽车充换电网络县域全覆盖', source: '能源圈', time: '05:55'},
  {id: '18', title: '人形机器人进厂实训，搬运良率稳步提升', source: '智能制造网', time: '05:47'},
  {id: '19', title: '低空航线试点扩容，无人机配送常态化', source: '交通发布', time: '05:38'},
  {id: '20', title: '社区食堂助餐服务覆盖范围继续扩大', source: '民生周刊', time: '05:30'},
];

const NEWS_TINTS = ['#CFE3F3', '#F8D7C4', '#D9E8D2', '#F5E3B3', '#E2D6F0', '#F6CFD8'];

export const newsTint = (index: number) => NEWS_TINTS[index % NEWS_TINTS.length];

// ---------- 自选股 ----------

export type StockItem = {
  id: string;
  name: string;
  code: string;
  price: number;
  change: number; // 涨跌额
  changePercent: number; // 涨跌幅（%）
  volume: number; // 成交量（万手）
  amount: number; // 成交额（亿元）
  marketCap: number; // 总市值（亿元）
  pe: number; // 市盈率（动）
};

// 静态演示数据，数值为虚构
export const STOCKS: StockItem[] = [
  {id: '01', name: '平安银行', code: '000001', price: 12.48, change: 0.12, changePercent: 0.97, volume: 86.2, amount: 10.8, marketCap: 2421, pe: 4.9},
  {id: '02', name: '贵州茅台', code: '600519', price: 1688.0, change: 5.0, changePercent: 0.3, volume: 2.9, amount: 48.6, marketCap: 21206, pe: 23.1},
  {id: '03', name: '宁德时代', code: '300750', price: 256.3, change: -1.2, changePercent: -0.47, volume: 12.4, amount: 31.7, marketCap: 11284, pe: 20.4},
  {id: '04', name: '招商银行', code: '600036', price: 42.15, change: 0.28, changePercent: 0.67, volume: 45.7, amount: 19.2, marketCap: 10620, pe: 6.2},
  {id: '05', name: '比亚迪', code: '002594', price: 312.6, change: -2.35, changePercent: -0.75, volume: 9.8, amount: 30.6, marketCap: 9094, pe: 21.7},
  {id: '06', name: '中国平安', code: '601318', price: 58.72, change: 0.15, changePercent: 0.26, volume: 38.5, amount: 22.6, marketCap: 10702, pe: 7.8},
  {id: '07', name: '立讯精密', code: '002475', price: 41.98, change: -0.44, changePercent: -1.04, volume: 27.3, amount: 11.5, marketCap: 3040, pe: 18.9},
  {id: '08', name: '隆基绿能', code: '601012', price: 24.16, change: 0.09, changePercent: 0.37, volume: 52.1, amount: 12.6, marketCap: 1833, pe: -31.2},
  {id: '09', name: '中芯国际', code: '688981', price: 88.4, change: 1.26, changePercent: 1.45, volume: 15.6, amount: 13.8, marketCap: 7044, pe: 96.5},
  {id: '10', name: '长江电力', code: '600900', price: 29.83, change: 0.05, changePercent: 0.17, volume: 21.9, amount: 6.5, marketCap: 7306, pe: 21.6},
  {id: '11', name: '五粮液', code: '000858', price: 146.2, change: -0.88, changePercent: -0.6, volume: 10.2, amount: 14.9, marketCap: 5678, pe: 17.3},
  {id: '12', name: '紫金矿业', code: '601899', price: 19.57, change: 0.11, changePercent: 0.56, volume: 96.4, amount: 18.8, marketCap: 5166, pe: 13.4},
  {id: '13', name: '海康威视', code: '002415', price: 35.42, change: -0.13, changePercent: -0.37, volume: 18.7, amount: 6.6, marketCap: 3306, pe: 24.2},
  {id: '14', name: '京东方Ａ', code: '000725', price: 4.86, change: 0.02, changePercent: 0.41, volume: 214.5, amount: 10.4, marketCap: 1827, pe: 38.6},
];
