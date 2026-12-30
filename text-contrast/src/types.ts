export type Route = 'home' | 'news' | 'article';

export type NewsCategory = 'recommend' | 'tech' | 'life' | 'video';

export type NewsItem = {
  id: string;
  category: Exclude<NewsCategory, 'recommend'>;
  title: string;
  summary: string;
  source: string;
  time: string;
  likes: number;
  // 缩略图占位色
  tint: string;
};

export type ArticleParagraph = {
  id: string;
  kind: 'body' | 'quote';
  text: string;
};
