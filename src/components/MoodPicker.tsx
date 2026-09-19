import { MOOD_OPTIONS } from '../constants';
import type { Mood } from '../types';

interface Props {
  value: Mood;
  onChange: (m: Mood) => void;
}

export default function MoodPicker({ value, onChange }: Props) {
  return (
    <div className="mood-picker">
      {MOOD_OPTIONS.map(({ key, desc }) => (
        <button
          key={key}
          type="button"
          className={`mood-btn${value === key ? ' active' : ''}`}
          onClick={() => onChange(key)}
          title={desc}
          aria-label={desc}
        >
          <span className="mood-btn__char">{key}</span>
          <span className="mood-btn__desc">{desc}</span>
        </button>
      ))}
    </div>
  );
}
