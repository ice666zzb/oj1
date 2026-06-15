import './SealStamp.css';

interface Props {
  text?: string;
  style?: React.CSSProperties;
}

/** 朱砂印章装饰 */
export default function SealStamp({ text = '墨韵', style }: Props) {
  return (
    <span className="seal-stamp" style={style}>
      <span className="seal-stamp__text">{text}</span>
    </span>
  );
}
