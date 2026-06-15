import { useState, useCallback } from 'react';
import type { Mood } from '../types';
import { MOOD_KEY } from '../constants';

function loadMood(): Mood {
  try {
    const raw = localStorage.getItem(MOOD_KEY);
    return (raw as Mood) || '晴';
  } catch {
    return '晴';
  }
}

export function useMood() {
  const [mood, setMoodState] = useState<Mood>(loadMood);

  const setMood = useCallback((m: Mood) => {
    setMoodState(m);
    localStorage.setItem(MOOD_KEY, m);
  }, []);

  return { mood, setMood } as const;
}
