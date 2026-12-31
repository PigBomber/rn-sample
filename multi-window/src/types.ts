export type Review = {
  user: string;
  content: string;
  date: string;
};

export type Product = {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  originalPrice: number;
  sales: string;
  tags: string[];
  cover: number;
  skus: string[];
  shop: string;
  reviews: Review[];
};

export type ShopRoute =
  | {name: 'home'}
  | {name: 'detail'; productId: string};
