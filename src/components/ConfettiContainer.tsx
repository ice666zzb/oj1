import { useEffect } from 'react';
import ReactDOM from 'react-dom';
import type { ConfettiPiece } from '../types';
import './ConfettiContainer.css';

interface Props {
  pieces: ConfettiPiece[];
  onRemove: (id: number) => void;
}

export default function ConfettiContainer({ pieces, onRemove }: Props) {
  return ReactDOM.createPortal(
    <div className="confetti-overlay" aria-hidden="true">
      {pieces.map(p => (
        <ConfettiPieceEl key={p.id} piece={p} onRemove={onRemove} />
      ))}
    </div>,
    document.body
  );
}

function ConfettiPieceEl({ piece, onRemove }: { piece: ConfettiPiece; onRemove: (id: number) => void }) {
  useEffect(() => {
    const timer = setTimeout(() => onRemove(piece.id), 3000);
    return () => clearTimeout(timer);
  }, [piece.id, onRemove]);

  return (
    <span
      className="confetti-piece"
      style={{
        left: piece.left,
        top: piece.top,
        fontSize: piece.fontSize,
        animationDuration: piece.animationDuration,
        animationDelay: piece.animationDelay,
        color: piece.color,
      }}
    >
      {piece.symbol}
    </span>
  );
}
