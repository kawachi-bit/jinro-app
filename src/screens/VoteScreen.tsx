import { useState } from 'react';
import type { Player } from '../types';

interface VoteScreenProps {
  dayCount: number;
  players: Player[];
  onExecute: (executed: Player | null) => void;
}

export default function VoteScreen({ dayCount, players, onExecute }: VoteScreenProps) {
  const alive = players.filter((p) => p.alive);
  const [votes, setVotes] = useState<Record<number, number>>(
    Object.fromEntries(alive.map((p) => [p.id, 0])),
  );

  function updateVote(id: number, delta: number) {
    setVotes((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 0) + delta) }));
  }

  const maxVotes = Math.max(0, ...Object.values(votes));

  return (
    <div className="screen vote-screen">
      <h1>投票 {dayCount}日目</h1>
      <p className="hint">
        話し合いの結果を集計し、処刑する人を確定してください(同数の場合は話し合いで決めてください)。
      </p>

      <ul className="vote-list">
        {alive.map((p) => (
          <li key={p.id} className={`vote-row ${votes[p.id] === maxVotes && maxVotes > 0 ? 'vote-leading' : ''}`}>
            <span className="vote-name">{p.name}</span>
            <div className="stepper">
              <button className="btn btn-small" onClick={() => updateVote(p.id, -1)}>
                −
              </button>
              <span className="stepper-value">{votes[p.id] ?? 0}</span>
              <button className="btn btn-small" onClick={() => updateVote(p.id, 1)}>
                ＋
              </button>
            </div>
            <button className="btn btn-danger btn-small" onClick={() => onExecute(p)}>
              処刑する
            </button>
          </li>
        ))}
      </ul>

      <button className="btn btn-secondary" onClick={() => onExecute(null)}>
        今日は誰も処刑しない
      </button>
    </div>
  );
}
