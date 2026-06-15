import { useState } from 'react';
import type { SubtaskItem, BreakdownResult, CategoryColor } from '../types';
import { breakdownTask } from '../utils/deepseekApi';

interface Props {
  color: CategoryColor;
  onBatchAdd: (subtasks: SubtaskItem[], color: CategoryColor) => void;
}

type Phase = 'idle' | 'loading' | 'result' | 'error';

export default function SmartBreakdown({ color, onBatchAdd }: Props) {
  const [description, setDescription] = useState('');
  const [phase, setPhase] = useState<Phase>('idle');
  const [result, setResult] = useState<BreakdownResult | null>(null);
  const [error, setError] = useState('');
  const [checked, setChecked] = useState<Set<number>>(new Set());

  const handleBreakdown = async () => {
    const desc = description.trim();
    if (!desc) return;

    setPhase('loading');
    setError('');
    setResult(null);

    try {
      const res = await breakdownTask(desc);
      setResult(res);
      setChecked(new Set(res.subtasks.map((_, i) => i)));
      setPhase('result');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '未知错误';
      if (msg === 'API_KEY_MISSING') {
        setError('未配置 API Key，请在项目根目录 .env 文件中设置 VITE_DEEPSEEK_API_KEY');
      } else {
        setError(msg);
      }
      setPhase('error');
    }
  };

  const handleAddAll = () => {
    if (!result) return;
    const selected = result.subtasks.filter((_, i) => checked.has(i));
    if (selected.length === 0) return;
    onBatchAdd(selected, color);
    // 重置状态
    setDescription('');
    setPhase('idle');
    setResult(null);
    setChecked(new Set());
  };

  const toggleCheck = (i: number) => {
    setChecked(prev => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const priorityLabel = (p: string) => p === 'high' ? '紧急' : p === 'medium' ? '日常' : '闲暇';

  return (
    <div className="smart-breakdown">
      <div className="smart-breakdown__divider">
        <span className="smart-breakdown__divider-text">策划分</span>
      </div>

      <div className="form-group">
        <label>一言述之</label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="如：准备下周的产品评审会、筹备生日宴..."
          maxLength={200}
          rows={2}
          disabled={phase === 'loading'}
        />
      </div>

      {phase === 'idle' && (
        <button
          className="btn smart-breakdown__btn"
          onClick={handleBreakdown}
          disabled={!description.trim()}
          style={{
            width: '100%',
            background: 'var(--accent-celadon)',
            border: '1px solid var(--accent-celadon)',
            color: '#f0e0d0',
            opacity: description.trim() ? 1 : 0.4,
          }}
        >
          ✦ 策划分
        </button>
      )}

      {phase === 'loading' && (
        <div className="smart-breakdown__loading">
          <span className="smart-breakdown__ink-drop" />
          <span>研墨中，稍候片刻...</span>
        </div>
      )}

      {phase === 'error' && (
        <div className="smart-breakdown__error">
          <span>{error}</span>
          <button className="btn btn-ghost" onClick={() => { setPhase('idle'); setError(''); }}
            style={{ marginTop: 8, fontSize: '0.85em' }}>
            重试
          </button>
        </div>
      )}

      {phase === 'result' && result && (
        <div className="smart-breakdown__result">
          <div className="smart-breakdown__result-header">
            「{result.mainTask}」— 拆为 {result.subtasks.length} 步：
          </div>
          <div className="smart-breakdown__subtask-list">
            {result.subtasks.map((item, i) => (
              <label key={i} className={`smart-breakdown__subtask${checked.has(i) ? ' checked' : ''}`}>
                <input
                  type="checkbox"
                  checked={checked.has(i)}
                  onChange={() => toggleCheck(i)}
                />
                <span className={`smart-breakdown__subtask-priority tag-priority-${item.priority}`}>
                  {priorityLabel(item.priority)}
                </span>
                <span className="smart-breakdown__subtask-title">{item.title}</span>
                {item.note && (
                  <span className="smart-breakdown__subtask-note">— {item.note}</span>
                )}
              </label>
            ))}
          </div>
          <button
            className="btn btn-primary"
            onClick={handleAddAll}
            disabled={checked.size === 0}
            style={{ opacity: checked.size === 0 ? 0.4 : 1, marginTop: 12 }}
          >
            收入囊中 ({checked.size})
          </button>
        </div>
      )}
    </div>
  );
}
