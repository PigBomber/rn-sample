export const palette = {
  page: '#F2F3F5',
  card: '#FFFFFF',
  bar: '#FFFFFF',
  primary: '#0A59F7',
  textPrimary: '#1D2129',
  textSecondary: '#636A75',
  textBody: '#A6ABB3',
  textMeta: '#BCC0C6',
  textMuted: '#C2C6CC',
  divider: '#E5E8EB',
  searchBg: '#F2F3F5',
  placeholder: '#C4C7CC',
  heroBg: '#C9DDF0',
  heroSun: '#F6E3B4',
  heroGlow: '#E9F2FB',
  heroTitle: '#FFFFFF',
  heroSubtitle: 'rgba(255, 255, 255, 0.85)',
  tagBg: '#EEF0F3',
  tagText: '#8E96A3',
  tagActiveBg: '#9CC8FF',
  tagActiveText: '#FFFFFF',
  topicBg: '#FFF6D9',
  topicText: '#D8B750',
  buttonBg: '#8EBFF2',
  buttonText: '#FFFFFF',
};

export type ReaderMode = 'dark' | 'light';

export type ReaderColors = {
  page: string;
  card: string;
  title: string;
  body: string;
  meta: string;
  accent: string;
  divider: string;
  quoteBg: string;
  quoteText: string;
  tagRaw: string;
  toggleBg: string;
  toggleText: string;
};

export const readerPalette: Record<ReaderMode, ReaderColors> = {
  dark: {
    page: '#121417',
    card: '#1B1E23',
    title: '#555B63',
    body: '#6F757D',
    meta: '#484E56',
    accent: '#3A6699',
    divider: '#272B31',
    quoteBg: '#20242A',
    quoteText: '#676E78',
    tagRaw: '#E8EAED',
    toggleBg: '#2E3540',
    toggleText: '#E6E8EB',
  },
  light: {
    page: '#FFFFFF',
    card: '#F7F8FA',
    title: '#C0C4CA',
    body: '#AAB0B8',
    meta: '#C6CAD0',
    accent: '#A9C7EE',
    divider: '#ECEEF1',
    quoteBg: '#F1F2F4',
    quoteText: '#B1B6BD',
    tagRaw: '#182431',
    toggleBg: '#ECEEF1',
    toggleText: '#1D2129',
  },
};

export const HEADER_HEIGHT = 56;
