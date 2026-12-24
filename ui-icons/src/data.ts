export type Entry = {
  key: string;
  label: string;
  // 图标里画的字形
  glyph: string;
  color: string;
};

export type Tool = {
  key: string;
  label: string;
  glyph: string;
};

// ---------- 快捷入口 ----------

export const ENTRIES: Entry[] = [
  {key: 'store', label: '便利店', glyph: '🏪', color: '#3D7BF7'},
  {key: 'food', label: '美食', glyph: '🍜', color: '#F0672B'},
  {key: 'taxi', label: '打车', glyph: '🚕', color: '#F2A712'},
  {key: 'movie', label: '电影', glyph: '🎬', color: '#8A5CE0'},
  {key: 'hotel', label: '酒店', glyph: '🏨', color: '#2BA3C9'},
  {key: 'train', label: '火车票', glyph: '🚄', color: '#2F8DE4'},
  {key: 'flight', label: '机票', glyph: '✈️', color: '#37A86E'},
  {key: 'mobile', label: '话费', glyph: '📱', color: '#E0558D'},
  {key: 'pay', label: '收付款', glyph: '💳', color: '#1677D9'},
  {key: 'wallet', label: '钱包', glyph: '👛', color: '#D9552F'},
  {key: 'coupon', label: '卡券', glyph: '🎫', color: '#C43DAE'},
  {key: 'points', label: '积分', glyph: '🎁', color: '#E23B3B'},
  {key: 'member', label: '会员', glyph: '👑', color: '#B7860B'},
  {key: 'express', label: '快递', glyph: '📦', color: '#7A6A52'},
  {key: 'gas', label: '加油', glyph: '⛽', color: '#1E9E6A'},
  {key: 'show', label: '演出', glyph: '🎤', color: '#5552CC'},
];

// ---------- 编辑工具 ----------

export const TOOLS: Tool[] = [
  {key: 'crop', label: '裁剪', glyph: '✂️'},
  {key: 'rotate', label: '旋转', glyph: '🔄'},
  {key: 'brightness', label: '亮度', glyph: '☀️'},
  {key: 'contrast', label: '对比度', glyph: '🌓'},
  {key: 'saturation', label: '饱和度', glyph: '🌈'},
  {key: 'warmth', label: '色温', glyph: '🌡️'},
  {key: 'filter', label: '滤镜', glyph: '🎨'},
  {key: 'text', label: '文字', glyph: '🔤'},
  {key: 'sticker', label: '贴纸', glyph: '⭐'},
  {key: 'brush', label: '画笔', glyph: '🖌️'},
  {key: 'mosaic', label: '马赛克', glyph: '🔲'},
  {key: 'blur', label: '虚化', glyph: '💨'},
];
