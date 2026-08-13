import { ROLES } from '../roles';
import type { Player, Team } from '../types';

interface ResultScreenProps {
  winner: Team;
  players: Player[];
  onRestart: () => void;
}

export default function ResultScreen({ winner, players, onRestart }: ResultScreenProps) {
  return (
    <div className="screen result-screen">
      <h1>{winner === 'village' ? '村人陣営の勝利!' : '人狼陣営の勝利!'}</h1>

      <section className="card">
        <h2>役職一覧</h2>
        <ul className="player-status-list">
          {players.map((p) => (
            <li key={p.id} className={p.alive ? '' : 'player-dead'}>
              {p.name} ― {ROLES[p.role].name}
              {!p.alive && <span className="dead-badge">脱落</span>}
            </li>
          ))}
        </ul>
      </section>

      <button className="btn btn-primary btn-large" onClick={onRestart}>
        もう一度遊ぶ
      </button>
    </div>
  );
}
