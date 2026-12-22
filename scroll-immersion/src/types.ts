export type Route = 'home' | 'messages' | 'feed' | 'favorites';

export type ScreenProps = {
  onBack: () => void;
};

export type TabItem = {
  key: string;
  label: string;
};
