export type CalendarEvent = {
  id: string;
  time: string;
  title: string;
  color: string;
};

const EVENT_POOL = [
  {time: '09:30', title: '晨会'},
  {time: '11:00', title: '方案评审'},
  {time: '14:00', title: '客户拜访'},
  {time: '16:30', title: '周报整理'},
  {time: '19:00', title: '健身'},
  {time: '20:30', title: '线上分享'},
];

const EVENT_COLORS = ['#0A59F7', '#E84026', '#0E9F6E', '#8B5CF4'];

export const TODAY = new Date();

/** 周一到周日 */
export const WEEKDAYS = ['一', '二', '三', '四', '五', '六', '日'];

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function addDays(date: Date, days: number): Date {
  const next = startOfDay(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function addMonths(date: Date, months: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + months, 1);
}

export function isSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

/** 月历的 6 行 × 7 列，从本月 1 号所在周的周一开始 */
export function getMonthGrid(month: Date): Date[] {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const mondayOffset = (first.getDay() + 6) % 7;
  const start = addDays(first, -mondayOffset);
  return Array.from({length: 42}, (_, index) => addDays(start, index));
}

// 按日期生成 1～3 条固定的演示日程
export function getEvents(date: Date): CalendarEvent[] {
  const seed = date.getFullYear() * 372 + date.getMonth() * 31 + date.getDate();
  const count = 1 + (seed % 3);
  return Array.from({length: count}, (_, index) => {
    const event = EVENT_POOL[(seed + index * 2) % EVENT_POOL.length];
    return {
      id: `${seed}-${index}`,
      time: event.time,
      title: event.title,
      color: EVENT_COLORS[(seed + index) % EVENT_COLORS.length],
    };
  });
}

export function formatMonthTitle(date: Date): string {
  return `${date.getFullYear()}年${date.getMonth() + 1}月`;
}

export function formatDayLabel(date: Date): string {
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

export function formatWeekday(date: Date): string {
  return `周${WEEKDAYS[(date.getDay() + 6) % 7]}`;
}
