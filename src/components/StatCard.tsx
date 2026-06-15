interface Props {
  num: string | number;
  label: string;
}

export default function StatCard({ num, label }: Props) {
  return (
    <div className="stat-card">
      <div className="stat-card__num">{num}</div>
      <div className="stat-card__label">{label}</div>
    </div>
  );
}
