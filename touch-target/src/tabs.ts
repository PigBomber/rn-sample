import {TabKey} from './types';

export type TabItem = {
  key: TabKey;
  label: string;
  icon: string;
};

export const TABS: TabItem[] = [
  {key: 'home', label: '首页', icon: '🏠'},
  {key: 'discover', label: '发现', icon: '🧭'},
  {key: 'inbox', label: '消息', icon: '💬'},
  {key: 'profile', label: '我的', icon: '👤'},
];
