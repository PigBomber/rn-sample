export type LyricLine = {
  // 这一行开始显示的时间（秒）
  time: number;
  text: string;
};

export type Track = {
  title: string;
  artist: string;
  album: string;
  // 时长（秒）
  duration: number;
  coverColor: string;
  coverAccent: string;
  lyrics: LyricLine[];
};

// 歌词是演示用的原创占位文案
export const TRACKS: Track[] = [
  {
    title: '深海来信',
    artist: '远航电台',
    album: '《潜入蓝色》',
    duration: 228,
    coverColor: '#0B3D6B',
    coverAccent: '#7CC4FF',
    lyrics: [
      {time: 8, text: '灯光沉进蓝色的夜里'},
      {time: 19, text: '我收起帆 把航线交给星'},
      {time: 30, text: '水面的回声 一遍遍练习呼吸'},
      {time: 41, text: '把想说的话 装进玻璃瓶'},
      {time: 52, text: '潮汐带来远方的来信'},
      {time: 63, text: '字迹被海水晕成一片云'},
      {time: 74, text: '我在浪的褶皱里读懂你'},
      {time: 85, text: '也读懂自己 慢慢下沉的心'},
      {time: 96, text: '如果黑夜太长 就点亮一盏灯'},
      {time: 107, text: '让它替我 守在归途的灯塔'},
      {time: 118, text: '如果风声太吵 就听鲸的歌声'},
      {time: 129, text: '它在很深很深的地方 回应我'},
      {time: 140, text: '潮汐带来远方的来信'},
      {time: 151, text: '每一行都是 没说出口的想'},
      {time: 162, text: '我把回信折成一只纸船'},
      {time: 173, text: '让它漂向 你所在的方向'},
      {time: 184, text: '灯光沉进蓝色的夜里'},
      {time: 195, text: '我展开帆 把清晨交给风'},
      {time: 206, text: '把没说的话 留给下一次涨潮'},
    ],
  },
  {
    title: '城市黄昏',
    artist: '路灯乐队',
    album: '《晚高峰》',
    duration: 204,
    coverColor: '#6B2D0B',
    coverAccent: '#FFC77C',
    lyrics: [
      {time: 6, text: '六点的街口 人潮往南走'},
      {time: 17, text: '霓虹一盏盏 替夕阳值班'},
      {time: 28, text: '便利店的门 开了又关'},
      {time: 39, text: '热汤和晚风 各占一半'},
      {time: 50, text: '我把今天 折进外套口袋'},
      {time: 61, text: '让它在路上 慢慢晾干'},
      {time: 72, text: '城市黄昏 谁把灯点亮'},
      {time: 83, text: '照着晚归的人 和未完成的事'},
      {time: 94, text: '城市黄昏 谁把窗打开'},
      {time: 105, text: '让一整天的喧哗 有处安放'},
      {time: 116, text: '公交穿过 一座座旧桥'},
      {time: 127, text: '车窗把灯影 拉得很长'},
      {time: 138, text: '我数着站名 像数着心事'},
      {time: 149, text: '到站之前 先不去想'},
      {time: 160, text: '城市黄昏 谁把灯点亮'},
      {time: 171, text: '照着晚归的人 和没说完的话'},
      {time: 182, text: '城市黄昏 谁在等谁回家'},
      {time: 193, text: '饭还热着 灯还亮着 别急啊'},
    ],
  },
];

export type Comment = {
  id: string;
  author: string;
  text: string;
  likes: number;
  time: string;
};

export const COMMENTS: Comment[] = [
  {id: 'c1', author: '潜水员小周', text: '热液喷口旁边居然有生物，太震撼了', likes: 1286, time: '2小时前'},
  {id: 'c2', author: '海盐汽水', text: '这一集的画质是电影级别的', likes: 942, time: '3小时前'},
  {id: 'c3', author: '深蓝', text: '求背景音乐名字', likes: 517, time: '3小时前'},
  {id: 'c4', author: '阿澜', text: '管虫那段反复看了三遍', likes: 388, time: '4小时前'},
  {id: 'c5', author: '一只鲸', text: '深海真的让人又害怕又着迷', likes: 301, time: '5小时前'},
  {id: 'c6', author: '灯塔看守人', text: '解说语速刚好，听着很舒服', likes: 220, time: '5小时前'},
  {id: 'c7', author: '木木', text: '原来海底也有“绿洲”', likes: 187, time: '6小时前'},
  {id: 'c8', author: '远航', text: '摄制组辛苦了，这种镜头太难拍了', likes: 165, time: '7小时前'},
  {id: 'c9', author: '泡泡', text: '下一集什么时候更新', likes: 143, time: '8小时前'},
  {id: 'c10', author: '南风', text: '孩子看完一直问深海鱼为什么发光', likes: 98, time: '8小时前'},
  {id: 'c11', author: '海雾', text: '温度那么高它们怎么活下来的', likes: 76, time: '9小时前'},
  {id: 'c12', author: '小石头', text: '想去看一次深海博物馆', likes: 54, time: '10小时前'},
  {id: 'c13', author: '潮汐', text: '2:14 那个镜头绝了', likes: 49, time: '11小时前'},
  {id: 'c14', author: '贝壳', text: '这就是我关注这个号的原因', likes: 37, time: '12小时前'},
  {id: 'c15', author: '蓝鲸', text: '已转发给班里的同学', likes: 21, time: '1天前'},
  {id: 'c16', author: '浪花', text: '每次更新都第一时间来看', likes: 18, time: '1天前'},
  {id: 'c17', author: '海风', text: '支持，继续更新深海系列', likes: 12, time: '1天前'},
  {id: 'c18', author: '小岛', text: '评论区居然这么热闹', likes: 6, time: '1天前'},
];

export const VIDEO = {
  title: '深海探测器 · 第 3 集 热液喷口',
  author: '深海频道',
  // 演示用片源（华为云上的公开 mp4，1920×1080）
  url: 'https://www-file.huawei.com/admin/asset/v1/pro/view/1fe450a626db4fc9ad86a960c60ea993.mp4',
};
