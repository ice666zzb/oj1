import { useState, useMemo } from 'react';
import type { Task, FilterMode } from '../types';

export function useFilter(tasks: Task[]) {
  const [filter, setFilter] = useState<FilterMode>('all');

  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    if (filter === 'active') {
      result = result.filter(t => !t.done);
    } else if (filter === 'done') {
      result = result.filter(t => t.done);
    }

    // 排序：星标优先，未完成在前，最新在前
    result.sort((a, b) => {
      if (a.starred !== b.starred) return b.starred ? -1 : 1;
      if (a.done !== b.done) return a.done ? 1 : -1;
      return b.id - a.id;
    });

    return result;
  }, [tasks, filter]);

  return { filter, setFilter, filteredTasks } as const;
}
