import { MOODS } from '../constants';
import type { Mood } from '../types';

interface Props {
  value: Mood;
  onChange: (m: Mood) => void;
}

const MOOD_INFO: Record<Mood, { label: string; desc: string }> = {
  '晴': { label: '晴', desc: '心朗如晴' },
  '雨': { label: '雨', desc: '静听风雨' },
  '风': { label: '风', desc: '清风徐来' },
  '雪': { label: '雪', desc: '白雪皑皑' },
  '雾': { label: '雾', desc: '雾里看花' },
  '雷': { label: '雷', desc: '雷霆万钧' },
};

export default function MoodPicker({ value, onChange }: Props) {
  return (
    <div className="mood-picker">
      {MOODS.map(m => (
        <button
          key={m}
          type="button"
          className={`mood-btn${value === m ? ' active' : ''}`}
          onClick={() => onChange(m)}
          title={MOOD_INFO[m].desc}
          aria-label={MOOD_INFO[m].desc}
        >
          <span className="mood-btn__char">{m}</span>
          <span className="mood-btn__desc">{MOOD_INFO[m].desc}</span>
        </button>
      ))}
    </div>
  );
}
