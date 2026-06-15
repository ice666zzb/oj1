import { useMemo, useCallback } from 'react';
import { useTasks } from './hooks/useTasks';
import { useFilter } from './hooks/useFilter';
import { useMood } from './hooks/useMood';
import { useConfetti } from './hooks/useConfetti';
import Planner from './components/Planner';
import HeaderCard from './components/HeaderCard';
import AddPanel from './components/AddPanel';
import TaskPanel from './components/TaskPanel';
import ConfettiContainer from './components/ConfettiContainer';
import './styles/global.css';
import './App.css';

export default function App() {
  const {
    tasks, editingId, stats,
    addTask, updateTask, deleteTask,
    toggleDone, toggleStar, clearDone,
    startEdit, cancelEdit, addDemoTasks, batchAddTasks,
  } = useTasks();

  const { filter, setFilter, filteredTasks } = useFilter(tasks);
  const { mood, setMood } = useMood();
  const { pieces, spawnConfetti, removePiece } = useConfetti();

  const editingTask = useMemo(
    () => editingId ? tasks.find(t => t.id === editingId) ?? null : null,
    [editingId, tasks]
  );

  const handleToggleDone = useCallback((id: number) => {
    const task = tasks.find(t => t.id === id);
    toggleDone(id);
    if (task && !task.done) {
      spawnConfetti();
    }
  }, [tasks, toggleDone, spawnConfetti]);

  const handleDelete = useCallback((id: number) => {
    if (!window.confirm('确定删除此条墨迹？')) return;
    deleteTask(id);
  }, [deleteTask]);

  const handleClearDone = useCallback(() => {
    const count = tasks.filter(t => t.done).length;
    if (count === 0) return;
    if (!window.confirm(`确定清空 ${count} 条已毕墨迹？`)) return;
    clearDone();
  }, [tasks, clearDone]);

  return (
    <>
      <ConfettiContainer pieces={pieces} onRemove={removePiece} />
      <Planner>
        <HeaderCard
          mood={mood}
          onMoodChange={setMood}
          stats={stats}
        />
        <div className="content-area">
          <AddPanel
            editingTask={editingTask}
            onAdd={addTask}
            onUpdate={updateTask}
            onCancelEdit={cancelEdit}
            onAddDemo={addDemoTasks}
            onBatchAdd={batchAddTasks}
          />
          <TaskPanel
            tasks={filteredTasks}
            filter={filter}
            onFilterChange={setFilter}
            onToggleDone={handleToggleDone}
            onToggleStar={toggleStar}
            onEdit={startEdit}
            onDelete={handleDelete}
            onClearDone={handleClearDone}
            doneCount={stats.done}
          />
        </div>
      </Planner>
    </>
  );
}
