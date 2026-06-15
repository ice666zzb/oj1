import type { Task, FilterMode } from '../types';
import FilterTabs from './FilterTabs';
import TaskCard from './TaskCard';
import EmptyState from './EmptyState';

interface Props {
  tasks: Task[];
  filter: FilterMode;
  onFilterChange: (f: FilterMode) => void;
  onToggleDone: (id: number) => void;
  onToggleStar: (id: number) => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
  onClearDone: () => void;
  doneCount: number;
}

export default function TaskPanel({
  tasks, filter, onFilterChange,
  onToggleDone, onToggleStar, onEdit, onDelete,
  onClearDone, doneCount,
}: Props) {
  return (
    <div className="task-panel">
      <div className="task-panel-header">
        <div className="panel-title" style={{ border: 'none', margin: 0, padding: 0 }}>
          墨迹清单
        </div>
        <FilterTabs value={filter} onChange={onFilterChange} />
      </div>

      {tasks.length === 0 ? (
        <EmptyState filter={filter} />
      ) : (
        <div className="task-list">
          {tasks.map(t => (
            <TaskCard
              key={t.id}
              task={t}
              onToggleDone={onToggleDone}
              onToggleStar={onToggleStar}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}

      {doneCount > 0 && (
        <div className="clear-done-wrap">
          <button className="btn btn-ghost" style={{ fontSize: '0.8em' }} onClick={onClearDone}>
            清空已毕墨迹
          </button>
        </div>
      )}
    </div>
  );
}
