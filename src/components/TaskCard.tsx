import type { Task } from '../types';
import { CATEGORY_CONFIG, PRIORITY_LABELS } from '../constants';
import { formatDueDate } from '../utils/dateUtils';

interface Props {
  task: Task;
  onToggleDone: (id: number) => void;
  onToggleStar: (id: number) => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function TaskCard({ task, onToggleDone, onToggleStar, onEdit, onDelete }: Props) {
  const cat = CATEGORY_CONFIG[task.color];
  const dueStr = formatDueDate(task.due);
  const isOverdue = dueStr === '已逾期';

  return (
    <div className={`task-card${task.done ? ' done' : ''}`}>
      <div
        className="task-card__stripe"
        style={{ background: cat.stripe }}
      />
      <div className="task-card__body">
        <div className="task-card__title">{task.title}</div>
        {task.note && (
          <div className="task-card__note">〖{task.note}〗</div>
        )}
        <div className="task-card__meta">
          <span className={`task-card__tag tag-priority-${task.priority}`}>
            {PRIORITY_LABELS[task.priority]}
          </span>
          {dueStr && (
            <span className={`task-card__tag tag-date${isOverdue ? ' tag-priority-high' : ''}`}>
              {dueStr}
            </span>
          )}
          {task.done && (
            <span className="tag-seal-done">已毕</span>
          )}
          {task.starred && (
            <span style={{ color: 'var(--accent-gold)', fontSize: '0.85em' }}>◆</span>
          )}
        </div>
      </div>
      <div className="task-card__actions">
        <button
          className={`btn-star${task.starred ? ' btn-star--active' : ''}`}
          onClick={() => onToggleStar(task.id)}
          title={task.starred ? '取消置顶' : '置顶'}
        >
          {task.starred ? '◆' : '◇'}
        </button>
        <button
          className="btn-check"
          onClick={() => onToggleDone(task.id)}
          title={task.done ? '标为未完成' : '标为完成'}
        >
          {task.done ? '↩' : '✓'}
        </button>
        <button onClick={() => onEdit(task.id)} title="编辑" style={{ fontSize: 13 }}>
          ✎
        </button>
        <button className="btn-del" onClick={() => onDelete(task.id)} title="删除">
          ✕
        </button>
      </div>
    </div>
  );
}
