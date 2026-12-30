export type Route = 'home' | 'reading' | 'music';

export type ArticleCategory = 'tech' | 'life' | 'culture' | 'photo';

export type Article = {
  id: string;
  category: ArticleCategory;
  title: string;
  summary: string;
  source: string;
  time: string;
  likes: number;
  tint: string;
  body: string[];
};

export type LyricLine = {
  time: number;
  text: string;
};

export type Track = {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  cover: string;
  accent: string;
  lyrics: LyricLine[];
};
