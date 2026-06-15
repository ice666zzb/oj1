import { QUOTES } from '../constants';

/** 基于日期 hash 获取每日一言 */
export function getDailyQuote(): string {
  const today = new Date().toDateString();
  const hash = today.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  return QUOTES[hash % QUOTES.length];
}
