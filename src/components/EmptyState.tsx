import type { FilterMode } from '../types';

interface Props {
  filter: FilterMode;
}

const STATE_MAP: Record<FilterMode, { emoji: string; text: string }> = {
  all:    { emoji: '📜', text: '尚无待办，提笔添一事吧' },
  active: { emoji: '🏮', text: '诸事已毕，甚善' },
  done:   { emoji: '📭', text: '尚未完成任何待办' },
};

export default function EmptyState({ filter }: Props) {
  const s = STATE_MAP[filter];
  return (
    <div className="empty-state">
      <span className="empty-state__icon">{s.emoji}</span>
      <p className="empty-state__text">{s.text}</p>
    </div>
  );
}
