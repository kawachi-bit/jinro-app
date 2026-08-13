import type { Player } from '../types';

interface MorningScreenProps {
  dayCount: number;
  killed: Player | null;
  lastExecuted: Player | null;
  mediumAlive: boolean;
  onContinue: () => void;
}

export default function MorningScreen({
  dayCount,
  killed,
  lastExecuted,
  mediumAlive,
  onContinue,
}: MorningScreenProps) {
  const showMediumReport = mediumAlive && lastExecuted !== null;

  return (
    <div className="screen morning-screen">
      <h1>朝 {dayCount}日目</h1>

      <div className="card">
        {killed ? (
          <p className="result-line">
            <strong>{killed.name}</strong> さんが人狼に襲撃され、命を落としました。
          </p>
        ) : (
          <p className="result-line">今夜、誰も命を落としませんでした。</p>
        )}
      </div>

      {showMediumReport && lastExecuted && (
        <div className="card">
          <p className="result-line">
            霊媒結果:「{lastExecuted.name}」さんは
            <strong>{lastExecuted.role === 'werewolf' ? '人狼でした' : '人狼ではありませんでした'}</strong>
          </p>
          <p className="hint">(霊媒師本人にだけこっそり伝えてください)</p>
        </div>
      )}

      <button className="btn btn-primary btn-large" onClick={onContinue}>
        話し合いへ進む
      </button>
    </div>
  );
}
