import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

export default function Planner({ children }: Props) {
  return (
    <div className="planner">
      {/* 水墨笔触装饰 */}
      <div className="ink-stripe ink-stripe--top" />
      <div className="ink-stripe ink-stripe--side" />
      {children}
    </div>
  );
}
