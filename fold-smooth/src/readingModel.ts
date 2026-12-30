import {READING_ARTICLES} from './data';

export type ReadingFeedItem = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  source: string;
  time: string;
  readMinutes: number;
  likes: number;
  tint: string;
  keywords: string[];
};

export type ReadingFeed = {
  items: ReadingFeedItem[];
  ticker: string;
  totalChars: number;
};

const CATEGORY_LABELS: Record<string, string> = {
  tech: '科技',
  life: '生活',
  culture: '文化',
  photo: '影像',
};

const STOP_GRAMS = new Set([
  '我们', '他们', '一个', '这个', '那个', '可以', '已经', '没有', '不是', '就是',
  '的是', '了一', '在的', '和这', '以及', '对于', '如果', '因为', '所以', '或者',
]);

function isCjk(code: number): boolean {
  return code >= 0x4e00 && code <= 0x9fff;
}

function widthOf(code: number): number {
  return isCjk(code) || code >= 0x3000 ? 2 : 1;
}

/** 统计正文高频词并返回带权重的词表。 */
function collectKeywords(text: string): {word: string; weight: number}[] {
  const counts = new Map<string, number>();
  for (let i = 0; i < text.length - 1; i++) {
    const a = text.charCodeAt(i);
    const b = text.charCodeAt(i + 1);
    if (!isCjk(a) || !isCjk(b)) continue;
    const gram = text.slice(i, i + 2);
    if (!STOP_GRAMS.has(gram)) {
      counts.set(gram, (counts.get(gram) ?? 0) + 1);
    }
    if (i + 2 < text.length && isCjk(text.charCodeAt(i + 2))) {
      const trigram = text.slice(i, i + 3);
      if (!STOP_GRAMS.has(trigram)) {
        counts.set(trigram, (counts.get(trigram) ?? 0) + 1);
      }
    }
  }
  const entries = Array.from(counts.entries());
  entries.sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0]));
  return entries.slice(0, 12).map(([word, weight]) => ({word, weight}));
}

/** 逐字扫描关键词命中次数，用于句子打分和摘要选句。 */
function countHits(text: string, word: string): number {
  let hits = 0;
  const last = text.length - word.length;
  for (let i = 0; i <= last; i++) {
    let matched = true;
    for (let j = 0; j < word.length; j++) {
      if (text.charCodeAt(i + j) !== word.charCodeAt(j)) {
        matched = false;
        break;
      }
    }
    if (matched) {
      hits += 1;
      i += word.length - 1;
    }
  }
  return hits;
}

function scoreSentences(
  sentences: string[],
  keywords: {word: string; weight: number}[],
): {index: number; score: number}[] {
  const scored: {index: number; score: number}[] = [];
  for (let i = 0; i < sentences.length; i++) {
    const sentence = sentences[i];
    let score = 0;
    for (const keyword of keywords) {
      score += countHits(sentence, keyword.word) * keyword.weight;
    }
    if (/[0-9]/.test(sentence)) score += 2;
    if (sentence.length > 18) score += 1;
    scored.push({index: i, score});
  }
  scored.sort((left, right) => right.score - left.score || left.index - right.index);
  return scored;
}

/** 按当前窗口宽度生成摘要、关键词和阅读时长。 */
function analyzeArticle(article: (typeof READING_ARTICLES)[number], width: number): ReadingFeedItem {
  const fullText = article.body.join('');
  const budget = width >= 900 ? 86 : width >= 600 ? 64 : 46;
  const keywords = collectKeywords(fullText);
  const sentences = fullText
    .split(/[。！？；]/)
    .map(part => part.trim())
    .filter(Boolean);
  const ranked = scoreSentences(sentences, keywords);

  // 按列宽估算每句的显示宽度，选出能放进摘要预算的句子。
  const picks: string[] = [];
  let used = 0;
  for (const candidate of ranked) {
    const sentence = sentences[candidate.index];
    if (!sentence) continue;
    let cellWidth = 0;
    for (let i = 0; i < sentence.length; i++) {
      cellWidth += widthOf(sentence.charCodeAt(i));
    }
    if (used > 0 && used + cellWidth > budget * 2) continue;
    picks.push(sentence);
    used += cellWidth;
    if (picks.length >= 2) break;
  }
  const excerptSource = picks.length > 0 ? picks.join('，') : article.summary;
  let excerpt = '';
  let cursor = 0;
  for (let i = 0; i < excerptSource.length; i++) {
    const next = cursor + widthOf(excerptSource.charCodeAt(i));
    if (next > budget * 2) break;
    excerpt += excerptSource[i];
    cursor = next;
  }
  if (excerpt.length < excerptSource.length) excerpt = `${excerpt}…`;

  let charCount = 0;
  for (let i = 0; i < fullText.length; i++) {
    if (/[\u4e00-\u9fff]/.test(fullText[i])) charCount += 1;
  }

  return {
    id: article.id,
    category: CATEGORY_LABELS[article.category] ?? '资讯',
    title: article.title,
    excerpt,
    source: article.source,
    time: article.time,
    readMinutes: Math.max(1, Math.round(charCount / (budget * 1.6))),
    likes: article.likes,
    tint: article.tint,
    keywords: keywords.slice(0, 4).map(keyword => keyword.word),
  };
}

export function buildReadingFeed(width: number): ReadingFeed {
  const items: ReadingFeedItem[] = [];
  let totalChars = 0;
  for (const article of READING_ARTICLES) {
    items.push(analyzeArticle(article, width));
    totalChars += article.body.join('').length;
  }
  return {
    items,
    ticker: '本周关注：折叠屏应用适配进入深水区 · 城市夜跑新路线开放 · 社区图书馆延长开放时间 · 雨季街拍征集中',
    totalChars,
  };
}
