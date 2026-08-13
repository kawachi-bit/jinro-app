import Timer from '../components/Timer';
import type { Player } from '../types';

interface DayScreenProps {
  dayCount: number;
  players: Player[];
  onProceedToVote: () => void;
}

export default function DayScreen({ dayCount, players, onProceedToVote }: DayScreenProps) {
  return (
    <div className="screen day-screen">
      <h1>昼 {dayCount}日目 - 話し合い</h1>

      <Timer seconds={180} />

      <section className="card">
        <h2>生存者</h2>
        <ul className="player-status-list">
          {players.map((p) => (
            <li key={p.id} className={p.alive ? '' : 'player-dead'}>
              {p.name}
              {!p.alive && <span className="dead-badge">脱落</span>}
            </li>
          ))}
        </ul>
      </section>

      <button className="btn btn-primary btn-large" onClick={onProceedToVote}>
        投票へ進む
      </button>
    </div>
  );
}
