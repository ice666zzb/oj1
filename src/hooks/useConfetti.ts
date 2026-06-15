import { useState, useCallback } from 'react';
import type { ConfettiPiece } from '../types';

let nextId = 0;

export function useConfetti() {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  const spawnConfetti = useCallback(() => {
    const symbols = ['✦', '❋', '⚘', '❀', '⿅', '⿆', '◈', '◆', '◇', '·'];
    const colors = ['#c4a45a', '#c23a2b', '#d4c5a9', '#c4a45a', '#e8d5a0', '#c87a6b', '#d4b86a', '#c23a2b'];

    const newPieces: ConfettiPiece[] = Array.from({ length: 30 }, () => ({
      id: nextId++,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      left: Math.random() * 100 + '%',
      top: -(Math.random() * 20) + 'px',
      fontSize: (10 + Math.random() * 18) + 'px',
      animationDuration: (1.2 + Math.random() * 2) + 's',
      animationDelay: Math.random() * 0.6 + 's',
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    setPieces(prev => [...prev, ...newPieces]);
  }, []);

  const removePiece = useCallback((id: number) => {
    setPieces(prev => prev.filter(p => p.id !== id));
  }, []);

  return { pieces, spawnConfetti, removePiece } as const;
}
