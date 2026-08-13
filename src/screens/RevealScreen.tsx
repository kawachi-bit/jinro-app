import { useState } from 'react';
import { ROLES } from '../roles';
import type { Player } from '../types';

interface RevealScreenProps {
  players: Player[];
  onDone: () => void;
}

export default function RevealScreen({ players, onDone }: RevealScreenProps) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const player = players[index];
  const isLast = index === players.length - 1;

  if (!player) return null;

  function handleNext() {
    if (isLast) {
      onDone();
      return;
    }
    setIndex((i) => i + 1);
    setRevealed(false);
  }

  const def = ROLES[player.role];

  return (
    <div className="screen reveal-screen">
      <div className="reveal-progress">
        {index + 1} / {players.length}人目
      </div>

      {!revealed ? (
        <div className="reveal-prompt">
          <h1>{player.name} さんの番です</h1>
          <p className="hint">周りの人に見えないように、端末を持ってタップしてください。</p>
          <button className="btn btn-primary btn-large" onClick={() => setRevealed(true)}>
            タップして役職を見る
          </button>
        </div>
      ) : (
        <div className={`role-card role-team-bg-${def.team}`}>
          <div className="role-card-name">{def.name}</div>
          <div className="role-card-team">
            {def.team === 'werewolf' ? '人狼陣営' : '村人陣営'}
          </div>
          <div className="role-card-desc">{def.description}</div>
          <button className="btn btn-primary btn-large" onClick={handleNext}>
            確認した(隠して次の人へ渡す)
          </button>
        </div>
      )}
    </div>
  );
}
