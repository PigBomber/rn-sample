export const palette = {
  page: '#F2F3F5',
  card: '#FFFFFF',
  bar: '#FFFFFF',
  primary: '#0A59F7',
  textPrimary: '#1D2129',
  textSecondary: '#636A75',
  textBody: '#5C6570',
  textMeta: '#606A75',
  textMuted: '#606A75',
  divider: '#E5E8EB',
  searchBg: '#F2F3F5',
  placeholder: '#5F6975',
  heroBg: '#C9DDF0',
  heroSun: '#F6E3B4',
  heroGlow: '#E9F2FB',
  heroTitle: '#FFFFFF',
  heroSubtitle: 'rgba(255, 255, 255, 0.85)',
  tagBg: '#EEF0F3',
  tagText: '#4F5A66',
  tagActiveBg: '#0A59F7',
  tagActiveText: '#FFFFFF',
  topicBg: '#FFF6D9',
  topicText: '#6B4E00',
  buttonBg: '#0A59F7',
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
    title: '#F0F1F3',
    body: '#C9CDD4',
    meta: '#9AA1AB',
    accent: '#7FB2F0',
    divider: '#272B31',
    quoteBg: '#20242A',
    quoteText: '#C9CDD4',
    tagRaw: '#9AA1AB',
    toggleBg: '#2E3540',
    toggleText: '#E6E8EB',
  },
  light: {
    page: '#FFFFFF',
    card: '#F7F8FA',
    title: '#182431',
    body: '#4E5969',
    meta: '#5A6470',
    accent: '#0A59F7',
    divider: '#ECEEF1',
    quoteBg: '#F1F2F4',
    quoteText: '#4E5969',
    tagRaw: '#5A6470',
    toggleBg: '#ECEEF1',
    toggleText: '#1D2129',
  },
};

export const HEADER_HEIGHT = 56;
