export type Route = 'home' | 'feed' | 'editor';

export type FeedTabKey = 'home' | 'follow' | 'video' | 'mine';

export type FeedItem = {
  id: string;
  title: string;
  source: string;
  // 缩略图占位色
  tint: string;
  // 视频卡片：整行大图加播放标记
  video?: boolean;
};

// 发布的动态记在发布时所在的页签下
export type Published = {
  tab: FeedTabKey;
  item: FeedItem;
};

// 会展开子面板的三种工具；旋转是即时生效的动作，不展开面板
export type ToolKey = 'crop' | 'filter' | 'adjust';

export type FilterKey = 'none' | 'warm' | 'cool' | 'mono';

export type CropKey = 'free' | 'square' | 'classic' | 'wide';
