import type { Mood, TaskStats } from '../types';
import MoodPicker from './MoodPicker';
import SealStamp from './SealStamp';
import StatsRow from './StatsRow';
import { formatDate } from '../utils/dateUtils';
import { getDailyQuote } from '../utils/quoteUtils';

interface Props {
  mood: Mood;
  onMoodChange: (m: Mood) => void;
  stats: TaskStats;
}

export default function HeaderCard({ mood, onMoodChange, stats }: Props) {
  return (
    <div className="header-card">
      {/* 浮云装饰 */}
      <span className="cloud-decoration" style={{ top: 10, right: 30, animationDelay: '0s' }}>☁</span>
      <span className="cloud-decoration" style={{ bottom: 5, left: '40%', animationDelay: '2s', fontSize: '2em' }}>☁</span>

      <div className="header-top">
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
          <SealStamp text="墨韵待办" style={{ marginTop: 4 }} />
          <div>
            <h1 className="header-title">墨韵 · 待办手账</h1>
          </div>
        </div>
        <div className="header-date">{formatDate()}</div>
      </div>

      <div className="header-quote">{getDailyQuote()}</div>

      <div className="header-mood-row">
        <span className="header-mood-label">今日心境：</span>
        <MoodPicker value={mood} onChange={onMoodChange} />
      </div>

      <StatsRow stats={stats} />
    </div>
  );
}
