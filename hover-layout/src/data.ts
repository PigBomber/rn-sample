export const VIDEO = {
  title: '深海探测器',
  episode: '第 3 集 热液喷口',
  // 演示用片源（华为云上的公开 mp4）
  url: 'https://www-file.huawei.com/admin/asset/v1/pro/view/1fe450a626db4fc9ad86a960c60ea993.mp4',
};

export type RouteMode = '地铁' | '驾车' | '步行' | '骑行' | '公交';

export type RouteOption = {
  id: string;
  mode: RouteMode;
  duration: string;
  price: string;
  depart: string;
  arrive: string;
  transfers: string;
  tags: string[];
};

export const TRIP = {
  origin: '溪流背坡村',
  destination: '深圳北站',
  routes: [
    {id: 'r1', mode: '地铁', duration: '48 分钟', price: '¥7', depart: '08:12', arrive: '09:00', transfers: '换乘 1 次', tags: ['推荐', '时间最短']},
    {id: 'r2', mode: '驾车', duration: '52 分钟', price: '¥86', depart: '08:12', arrive: '09:04', transfers: '途经坂李大道', tags: ['拥堵较少']},
    {id: 'r3', mode: '公交', duration: '1 小时 10 分', price: '¥4', depart: '08:15', arrive: '09:25', transfers: '换乘 2 次', tags: ['花费最少']},
    {id: 'r4', mode: '步行', duration: '3 小时 40 分', price: '免费', depart: '08:12', arrive: '11:52', transfers: '约 16.8 公里', tags: ['锻炼']},
    {id: 'r5', mode: '骑行', duration: '1 小时 25 分', price: '¥3', depart: '08:12', arrive: '09:37', transfers: '约 16.5 公里', tags: ['共享单车']},
    {id: 'r6', mode: '地铁', duration: '55 分钟', price: '¥6', depart: '08:20', arrive: '09:15', transfers: '直达', tags: ['少步行']},
    {id: 'r7', mode: '驾车', duration: '1 小时 2 分', price: '¥72', depart: '08:12', arrive: '09:14', transfers: '途经梅观高速', tags: ['高速优先']},
  ] as RouteOption[],
};
