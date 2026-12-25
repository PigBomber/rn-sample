import type {ImageSourcePropType} from 'react-native';

export type TabKey = 'home' | 'category' | 'discover' | 'cart' | 'mine';

export type TrendKey = 'recommend' | 'hot' | 'new';

export type TabItem = {
  key: TabKey;
  title: string;
  icon: ImageSourcePropType;
  activeIcon: ImageSourcePropType;
};

export type BannerItem = {
  image: ImageSourcePropType;
  title: string;
  desc: string;
};

export type WelfareItem = {
  image: ImageSourcePropType;
  price: string;
};

export type SectionItem = {
  image: ImageSourcePropType;
  name: string;
  info: string;
  feature: string;
  price: string;
  comments: string;
};
