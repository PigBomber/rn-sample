export type Route = 'home' | 'transfer' | 'board';

export type TransferRecipient = {
  name: string;
  bank: string;
  tail: string;
  // 头像底色
  tint: string;
};

export type ChatMessage = {
  id: string;
  author: 'agent' | 'me';
  text: string;
  time: string;
};
