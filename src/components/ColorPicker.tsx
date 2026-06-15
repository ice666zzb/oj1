import type { CategoryColor } from '../types';
import { COLOR_OPTIONS } from '../constants';

interface Props {
  value: CategoryColor;
  onChange: (c: CategoryColor) => void;
}

export default function ColorPicker({ value, onChange }: Props) {
  return (
    <div className="color-picker">
      {COLOR_OPTIONS.map(opt => (
        <button
          key={opt.key}
          type="button"
          className={`color-dot${value === opt.key ? ' active' : ''}`}
          style={{ '--dot-color': opt.hex } as React.CSSProperties}
          onClick={() => onChange(opt.key)}
          title={opt.label}
          aria-label={opt.label}
        >
          <span className="color-dot__inner" />
          <span className="color-dot__label">{opt.label}</span>
        </button>
      ))}
    </div>
  );
}
