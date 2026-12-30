import type {ChatMessage, TransferRecipient} from './types';

export const RECIPIENT: TransferRecipient = {
  name: '李小明',
  bank: '招商银行',
  tail: '6628',
  tint: '#4E7DF7',
};

export const QUICK_AMOUNTS = [100, 500, 1000, 2000];

export const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'm1',
    author: 'agent',
    text: 'Hi! How can we help you?',
    time: '10:02',
  },
  {
    id: 'm2',
    author: 'me',
    text: 'My order has not arrived yet.',
    time: '10:03',
  },
  {
    id: 'm3',
    author: 'agent',
    text: 'Your parcel will be delivered tomorrow.',
    time: '10:04',
  },
];
