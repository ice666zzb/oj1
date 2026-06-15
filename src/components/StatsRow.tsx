import type { TaskStats } from '../types';
import StatCard from './StatCard';

interface Props {
  stats: TaskStats;
}

export default function StatsRow({ stats }: Props) {
  return (
    <div className="stats-row">
      <StatCard num={stats.total} label="全部待办" />
      <StatCard num={stats.done} label="已毕" />
      <StatCard num={stats.important} label="置顶" />
      <StatCard num={`${stats.percent}%`} label="完成率" />
    </div>
  );
}
