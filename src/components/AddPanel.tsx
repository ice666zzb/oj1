import { useState, useEffect, useRef } from 'react';
import type { CategoryColor, Priority, Task, TaskFormData, SubtaskItem } from '../types';
import ColorPicker from './ColorPicker';
import SmartBreakdown from './SmartBreakdown';

interface Props {
  editingTask: Task | null;
  onAdd: (data: TaskFormData) => void;
  onUpdate: (id: number, data: TaskFormData) => void;
  onCancelEdit: () => void;
  onAddDemo: () => void;
  onBatchAdd: (subtasks: SubtaskItem[], color: CategoryColor) => void;
}

const EMPTY_FORM: TaskFormData = {
  title: '',
  note: '',
  color: 'vermillion',
  due: '',
  priority: 'medium',
};

export default function AddPanel({ editingTask, onAdd, onUpdate, onCancelEdit, onAddDemo, onBatchAdd }: Props) {
  const [form, setForm] = useState<TaskFormData>(EMPTY_FORM);
  const [titleError, setTitleError] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const isEditing = editingTask !== null;

  // 编辑模式填充表单
  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title,
        note: editingTask.note,
        color: editingTask.color,
        due: editingTask.due,
        priority: editingTask.priority,
      });
      panelRef.current?.scrollIntoView({ behavior: 'smooth' });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [editingTask]);

  const update = <K extends keyof TaskFormData>(key: K, value: TaskFormData[K]) => {
    setForm(prev => ({ ...prev, [key]: value }));
    if (key === 'title') setTitleError(false);
  };

  const handleSubmit = () => {
    const title = form.title.trim();
    if (!title) {
      setTitleError(true);
      titleRef.current?.focus();
      return;
    }
    if (isEditing && editingTask) {
      onUpdate(editingTask.id, { ...form, title });
    } else {
      onAdd({ ...form, title });
    }
    setForm(EMPTY_FORM);
  };

  const handleCancel = () => {
    setForm(EMPTY_FORM);
    setTitleError(false);
    onCancelEdit();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      e.preventDefault();
      handleSubmit();
    }
    if (e.key === 'Escape' && isEditing) {
      handleCancel();
    }
  };

  return (
    <div className="add-panel" ref={panelRef} onKeyDown={handleKeyDown}>
      <div className="panel-title">
        {isEditing ? '✎ 批注待办' : '✐ 添墨'}
      </div>

      <div className="form-group">
        <label>待办之事</label>
        <input
          ref={titleRef}
          type="text"
          value={form.title}
          onChange={e => update('title', e.target.value)}
          placeholder="何事待办？"
          maxLength={100}
          style={titleError ? { borderColor: 'var(--accent-vermillion)' } : undefined}
        />
        {titleError && (
          <span style={{ color: 'var(--accent-vermillion)', fontSize: '0.75em', marginTop: 2, display: 'block' }}>
            请填写待办内容
          </span>
        )}
      </div>

      <div className="form-group">
        <label>备注</label>
        <textarea
          value={form.note}
          onChange={e => update('note', e.target.value)}
          placeholder="附注一二（可不填）"
          maxLength={200}
        />
      </div>

      <div className="form-group">
        <label>分类</label>
        <ColorPicker
          value={form.color}
          onChange={c => update('color', c)}
        />
      </div>

      <div className="form-group">
        <label>截止日</label>
        <input
          type="date"
          value={form.due}
          onChange={e => update('due', e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>缓急</label>
        <select
          value={form.priority}
          onChange={e => update('priority', e.target.value as Priority)}
        >
          <option value="low">不急 · 闲暇</option>
          <option value="medium">寻常 · 日常</option>
          <option value="high">从速 · 紧急</option>
        </select>
      </div>

      <button className="btn btn-primary" onClick={handleSubmit}>
        {isEditing ? '更新' : '落笔'}
      </button>

      {isEditing && (
        <div className="btn-row">
          <button className="btn btn-ghost" onClick={handleCancel}>
            取消
          </button>
        </div>
      )}

      {!isEditing && (
        <div className="btn-row">
          <button className="btn btn-ghost" onClick={onAddDemo} style={{ fontSize: '0.85em' }}>
            添示例墨迹
          </button>
        </div>
      )}

      {!isEditing && (
        <SmartBreakdown color={form.color} onBatchAdd={onBatchAdd} />
      )}
    </div>
  );
}
