import type { FilterMode } from '../types';

interface Props {
  value: FilterMode;
  onChange: (f: FilterMode) => void;
}

const TABS: { key: FilterMode; label: string }[] = [
  { key: 'all',    label: '全部' },
  { key: 'active', label: '待办' },
  { key: 'done',   label: '已毕' },
];

export default function FilterTabs({ value, onChange }: Props) {
  return (
    <div className="filter-tabs">
      {TABS.map(t => (
        <button
          key={t.key}
          type="button"
          className={`filter-tab${value === t.key ? ' active' : ''}`}
          onClick={() => onChange(t.key)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
