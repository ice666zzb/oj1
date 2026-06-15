/** 格式化当前日期为中文显示 */
export function formatDate(): string {
  const now = new Date();
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const w = weekdays[now.getDay()];
  return `${y}.${m}.${d} · 星期${w}`;
}

/** 根据截止日期计算相对文案 */
export function formatDueDate(due: string): string {
  if (!due) return '';
  const dueDate = new Date(due + 'T00:00:00');
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const diffDays = Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return '已逾期';
  if (diffDays === 0) return '今日截止';
  if (diffDays === 1) return '明日截止';
  return `${diffDays}日后`;
}

/** 获取相对日期的 ISO 字符串（用于示例数据） */
export function getDateStr(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}
