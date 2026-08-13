import { useEffect, useState } from 'react';
import { ROLE_ORDER, ROLES, suggestComposition } from '../roles';
import { compositionTotal } from '../gameLogic';
import type { RoleId } from '../types';

interface SetupScreenProps {
  onStart: (names: string[], composition: Partial<Record<RoleId, number>>) => void;
}

const MIN_PLAYERS = 3;
const MAX_PLAYERS = 20;

export default function SetupScreen({ onStart }: SetupScreenProps) {
  const [playerCount, setPlayerCount] = useState(6);
  const [names, setNames] = useState<string[]>(
    Array.from({ length: 6 }, (_, i) => `プレイヤー${i + 1}`),
  );
  const [composition, setComposition] = useState<Partial<Record<RoleId, number>>>(
    suggestComposition(6),
  );

  useEffect(() => {
    setNames((prev) => {
      const next = [...prev];
      while (next.length < playerCount) next.push(`プレイヤー${next.length + 1}`);
      next.length = playerCount;
      return next;
    });
    setComposition(suggestComposition(playerCount));
  }, [playerCount]);

  const total = compositionTotal(composition);
  const werewolfCount = composition.werewolf ?? 0;
  const canStart = total === playerCount && werewolfCount >= 1 && playerCount >= MIN_PLAYERS;

  function updateName(i: number, value: string) {
    setNames((prev) => {
      const next = [...prev];
      next[i] = value;
      return next;
    });
  }

  function updateRoleCount(role: RoleId, delta: number) {
    setComposition((prev) => {
      const current = prev[role] ?? 0;
      const next = Math.max(0, current + delta);
      return { ...prev, [role]: next };
    });
  }

  return (
    <div className="screen setup-screen">
      <h1>人狼 進行アプリ</h1>

      <section className="card">
        <h2>参加人数</h2>
        <div className="stepper">
          <button
            className="btn btn-small"
            onClick={() => setPlayerCount((c) => Math.max(MIN_PLAYERS, c - 1))}
          >
            −
          </button>
          <span className="stepper-value">{playerCount}人</span>
          <button
            className="btn btn-small"
            onClick={() => setPlayerCount((c) => Math.min(MAX_PLAYERS, c + 1))}
          >
            ＋
          </button>
        </div>
      </section>

      <section className="card">
        <h2>プレイヤー名</h2>
        <div className="name-list">
          {names.map((name, i) => (
            <input
              key={i}
              className="name-input"
              value={name}
              onChange={(e) => updateName(i, e.target.value)}
              placeholder={`プレイヤー${i + 1}`}
            />
          ))}
        </div>
      </section>

      <section className="card">
        <h2>役職構成</h2>
        <p className="hint">人数に合わせて自由に調整してください。</p>
        <div className="role-list">
          {ROLE_ORDER.map((roleId) => {
            const def = ROLES[roleId];
            const count = composition[roleId] ?? 0;
            return (
              <div className="role-row" key={roleId}>
                <div className="role-info">
                  <div className="role-name">
                    {def.name}
                    <span className={`role-team role-team-${def.team}`}>
                      {def.team === 'werewolf' ? '人狼陣営' : '村人陣営'}
                    </span>
                  </div>
                  <div className="role-desc">{def.description}</div>
                </div>
                <div className="stepper">
                  <button className="btn btn-small" onClick={() => updateRoleCount(roleId, -1)}>
                    −
                  </button>
                  <span className="stepper-value">{count}</span>
                  <button className="btn btn-small" onClick={() => updateRoleCount(roleId, 1)}>
                    ＋
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <div className={`total-row ${total === playerCount ? 'total-ok' : 'total-bad'}`}>
          合計 {total} / {playerCount}人
          {werewolfCount < 1 && <span> ・人狼は1人以上必要です</span>}
        </div>
      </section>

      <button
        className="btn btn-primary btn-large"
        disabled={!canStart}
        onClick={() => onStart(names, composition)}
      >
        役職を配って開始
      </button>
    </div>
  );
}
