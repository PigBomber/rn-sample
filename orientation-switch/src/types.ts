export type Route = 'home' | 'gallery' | 'article';

export type Album = {
  key: string;
  title: string;
};

export type Photo = {
  id: string;
  album: string;
  label: string;
  color: string;
};

export type Comment = {
  id: string;
  author: string;
  text: string;
};
