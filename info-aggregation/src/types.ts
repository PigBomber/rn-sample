export type Route = 'home' | 'news' | 'float';

export type ScreenProps = {
  onBack: () => void;
};

export type TabItem = {
  key: string;
  label: string;
};
