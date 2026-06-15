import { useState, useCallback, useMemo, useEffect } from 'react';
import type { Task, TaskFormData, TaskStats, SubtaskItem } from '../types';
import { STORAGE_KEY } from '../constants';

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTasks(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);
  const [editingId, setEditingId] = useState<number | null>(null);

  // 持久化
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  // 统计
  const stats: TaskStats = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter(t => t.done).length;
    const important = tasks.filter(t => t.starred && !t.done).length;
    const percent = total > 0 ? Math.round((done / total) * 100) : 0;
    return { total, done, important, percent };
  }, [tasks]);

  const addTask = useCallback((data: TaskFormData) => {
    const task: Task = {
      id: Date.now(),
      ...data,
      starred: false,
      done: false,
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [task, ...prev]);
  }, []);

  const updateTask = useCallback((id: number, data: TaskFormData) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, ...data } : t))
    );
    setEditingId(null);
  }, []);

  const deleteTask = useCallback((id: number) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const toggleDone = useCallback((id: number) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }, []);

  const toggleStar = useCallback((id: number) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, starred: !t.starred } : t))
    );
  }, []);

  const clearDone = useCallback(() => {
    setTasks(prev => prev.filter(t => !t.done));
  }, []);

  const startEdit = useCallback((id: number) => {
    setEditingId(id);
  }, []);

  const cancelEdit = useCallback(() => {
    setEditingId(null);
  }, []);

  const batchAddTasks = useCallback((subtasks: SubtaskItem[], color: import('../types').CategoryColor) => {
    const now = Date.now();
    const newTasks: Task[] = subtasks.map((item, i) => ({
      id: now - i,
      title: item.title,
      note: item.note,
      color,
      due: '',
      priority: item.priority,
      starred: false,
      done: false,
      createdAt: new Date().toISOString(),
    }));
    setTasks(prev => [...newTasks, ...prev]);
  }, []);

  const addDemoTasks = useCallback(() => {
    const now = Date.now();
    const demos: Task[] = [
      { id: now,     title: '研习《论语》三章', note: '学而篇', color: 'vermillion', due: '', priority: 'high',  starred: true,  done: false, createdAt: new Date().toISOString() },
      { id: now - 1, title: '整理书房案牍',     note: '笔墨纸砚归位', color: 'indigo', due: getDateStr(1), priority: 'medium', starred: true,  done: false, createdAt: new Date().toISOString() },
      { id: now - 2, title: '给兰草浇水',         note: '阳台那盆素心兰', color: 'celadon', due: '', priority: 'low',   starred: false, done: false, createdAt: new Date().toISOString() },
      { id: now - 3, title: '临摹《兰亭序》一页',   note: '', color: 'gold', due: getDateStr(2), priority: 'medium', starred: false, done: false, createdAt: new Date().toISOString() },
      { id: now - 4, title: '煮一壶龙井，静坐片刻', note: '明前龙井', color: 'celadon', due: '', priority: 'low',   starred: false, done: false, createdAt: new Date().toISOString() },
      { id: now - 5, title: '校订藏书目录',         note: '', color: 'sandalwood', due: '', priority: 'medium', starred: false, done: false, createdAt: new Date().toISOString() },
    ];
    setTasks(prev => [...demos, ...prev]);
  }, []);

  return {
    tasks,
    editingId,
    stats,
    addTask,
    updateTask,
    deleteTask,
    toggleDone,
    toggleStar,
    clearDone,
    startEdit,
    cancelEdit,
    addDemoTasks,
    batchAddTasks,
  } as const;
}

function getDateStr(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}
