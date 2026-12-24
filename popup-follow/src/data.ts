// ---------- 文件 ----------

export type FileKind =
  | 'doc'
  | 'sheet'
  | 'slide'
  | 'video'
  | 'image'
  | 'audio'
  | 'zip'
  | 'code';

export type FileItem = {
  id: string;
  name: string;
  kind: FileKind;
  // 单位 MB
  size: number;
  modified: string;
  // 越大越新，供按修改时间排序
  modifiedRank: number;
};

export type SortKey = 'name' | 'modified' | 'size';

export const SORT_OPTIONS: {key: SortKey; label: string}[] = [
  {key: 'name', label: '名称'},
  {key: 'modified', label: '修改时间'},
  {key: 'size', label: '大小'},
];

export const KIND_LABEL: Record<FileKind, string> = {
  doc: 'PDF',
  sheet: 'XLS',
  slide: 'PPT',
  video: 'MP4',
  image: 'IMG',
  audio: 'MP3',
  zip: 'ZIP',
  code: 'CODE',
};

const KIND_TINTS: Record<FileKind, {bg: string; fg: string}> = {
  doc: {bg: '#FDE8E8', fg: '#E84026'},
  sheet: {bg: '#E4F3EA', fg: '#1F9D55'},
  slide: {bg: '#FFF0DC', fg: '#E8790B'},
  video: {bg: '#ECE6FB', fg: '#7C4DFF'},
  image: {bg: '#E0F1FB', fg: '#1E88C7'},
  audio: {bg: '#FBE6F3', fg: '#C2185B'},
  zip: {bg: '#EDEFF2', fg: '#5A6472'},
  code: {bg: '#E2EEF9', fg: '#2456A6'},
};

export const kindTint = (kind: FileKind) => KIND_TINTS[kind];

export const FILES: FileItem[] = [
  {id: '01', name: '季度经营分析.pdf', kind: 'doc', size: 3.2, modified: '今天 09:12', modifiedRank: 116},
  {id: '02', name: '部门预算表.xlsx', kind: 'sheet', size: 0.8, modified: '今天 08:40', modifiedRank: 115},
  {id: '03', name: '产品发布会.pptx', kind: 'slide', size: 24.5, modified: '昨天 18:05', modifiedRank: 114},
  {id: '04', name: '用户访谈实录.mp4', kind: 'video', size: 486, modified: '昨天 16:22', modifiedRank: 113},
  {id: '05', name: '活动现场照片.jpg', kind: 'image', size: 4.1, modified: '昨天 10:18', modifiedRank: 112},
  {id: '06', name: '会议录音.mp3', kind: 'audio', size: 32.7, modified: '12月22日', modifiedRank: 111},
  {id: '07', name: '交付物合集.zip', kind: 'zip', size: 128, modified: '12月21日', modifiedRank: 110},
  {id: '08', name: 'demo源码.ts', kind: 'code', size: 0.05, modified: '12月21日', modifiedRank: 109},
  {id: '09', name: '年度总结.docx.pdf', kind: 'doc', size: 1.6, modified: '12月19日', modifiedRank: 108},
  {id: '10', name: '竞品对比.xlsx', kind: 'sheet', size: 0.3, modified: '12月18日', modifiedRank: 107},
  {id: '11', name: '培训课件.pptx', kind: 'slide', size: 9.8, modified: '12月16日', modifiedRank: 106},
  {id: '12', name: '宣传短片.mp4', kind: 'video', size: 92.4, modified: '12月14日', modifiedRank: 105},
  {id: '13', name: '品牌海报.png', kind: 'image', size: 12.9, modified: '12月12日', modifiedRank: 104},
  {id: '14', name: '播客剪辑.mp3', kind: 'audio', size: 18.3, modified: '12月10日', modifiedRank: 103},
  {id: '15', name: '历史版本.zip', kind: 'zip', size: 210, modified: '12月8日', modifiedRank: 102},
  {id: '16', name: '工具脚本.py', kind: 'code', size: 0.02, modified: '12月5日', modifiedRank: 101},
];

export function sortFiles(files: FileItem[], sortKey: SortKey): FileItem[] {
  const sorted = [...files];
  if (sortKey === 'name') {
    sorted.sort((a, b) => a.name.localeCompare(b.name, 'zh-Hans-CN'));
  } else if (sortKey === 'modified') {
    sorted.sort((a, b) => b.modifiedRank - a.modifiedRank);
  } else {
    sorted.sort((a, b) => b.size - a.size);
  }
  return sorted;
}

// ---------- 聊天 ----------

export type Message = {
  id: string;
  from: 'me' | 'them';
  text: string;
};

export const MESSAGES: Message[] = [
  {id: '01', from: 'them', text: '在吗，方案看完了吗'},
  {id: '02', from: 'me', text: '看了一半，整体思路没问题'},
  {id: '03', from: 'them', text: '那就好，第二部分的预算你再帮我核一下'},
  {id: '04', from: 'me', text: '预算表我下午对完发你'},
  {id: '05', from: 'them', text: '辛苦了，另外周五的会提前到两点'},
  {id: '06', from: 'me', text: '收到'},
  {id: '07', from: 'them', text: '会议室我订了 302，记得带上次的纪要'},
  {id: '08', from: 'me', text: '好，纪要我已经打印出来了'},
  {id: '09', from: 'them', text: '客户那边刚说想加一个数据看板，你觉得来得及吗'},
  {id: '10', from: 'me', text: '看板不复杂的话可以，先把指标定下来'},
  {id: '11', from: 'them', text: '那我把需求文档发你，你评估一下工作量'},
  {id: '12', from: 'me', text: '行，发过来吧'},
  {id: '13', from: 'them', text: '还有一件事，上次说的那位设计师这周能到岗'},
  {id: '14', from: 'me', text: '太好了，正好首页的视觉可以一起推进'},
  {id: '15', from: 'them', text: '嗯，我先拉个群'},
  {id: '16', from: 'me', text: '好'},
  {id: '17', from: 'them', text: '周五见'},
  {id: '18', from: 'me', text: '周五见'},
];
