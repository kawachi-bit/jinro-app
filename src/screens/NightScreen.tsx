import { useMemo, useState } from 'react';
import { ROLES } from '../roles';
import type { Player, RoleId } from '../types';

interface NightScreenProps {
  players: Player[];
  dayCount: number;
  onComplete: (result: { killed: Player | null }) => void;
}

const NIGHT_ACTION_ROLES: RoleId[] = ['seer', 'hunter', 'werewolf'];

export default function NightScreen({ players, dayCount, onComplete }: NightScreenProps) {
  const alive = players.filter((p) => p.alive);

  const steps = useMemo(
    () =>
      NIGHT_ACTION_ROLES.filter((roleId) => alive.some((p) => p.role === roleId)).sort(
        (a, b) => (ROLES[a].nightOrder ?? 0) - (ROLES[b].nightOrder ?? 0),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const [stepIndex, setStepIndex] = useState(0);
  const [targetId, setTargetId] = useState<number | ''>('');
  const [seerResultShown, setSeerResultShown] = useState(false);
  const [hunterTarget, setHunterTarget] = useState<number | null>(null);
  const [werewolfTarget, setWerewolfTarget] = useState<number | null>(null);

  const roleId = steps[stepIndex];

  if (!roleId) {
    return (
      <div className="screen night-screen">
        <h1>夜{dayCount}</h1>
        <p>この人数では、夜の行動を持つ役職が生存していません。</p>
        <button
          className="btn btn-primary btn-large"
          onClick={() => {
            const killed =
              werewolfTarget !== null && werewolfTarget !== hunterTarget
                ? players.find((p) => p.id === werewolfTarget) ?? null
                : null;
            onComplete({ killed });
          }}
        >
          朝へ進む
        </button>
      </div>
    );
  }

  const def = ROLES[roleId];
  const targetPlayer = targetId === '' ? null : players.find((p) => p.id === targetId) ?? null;
  const seerIsWolf = targetPlayer?.role === 'werewolf';

  function goNextStep() {
    setStepIndex((i) => i + 1);
    setTargetId('');
    setSeerResultShown(false);
  }

  function handleConfirm() {
    if (roleId === 'seer') {
      if (!seerResultShown) {
        setSeerResultShown(true);
        return;
      }
      goNextStep();
      return;
    }
    if (roleId === 'hunter') {
      setHunterTarget(targetId === '' ? null : (targetId as number));
      goNextStep();
      return;
    }
    if (roleId === 'werewolf') {
      const finalWolfTarget = targetId === '' ? null : (targetId as number);
      setWerewolfTarget(finalWolfTarget);
      const isLastStep = stepIndex === steps.length - 1;
      if (isLastStep) {
        const killed =
          finalWolfTarget !== null && finalWolfTarget !== hunterTarget
            ? players.find((p) => p.id === finalWolfTarget) ?? null
            : null;
        onComplete({ killed });
        return;
      }
      goNextStep();
      return;
    }
  }

  return (
    <div className="screen night-screen">
      <h1>夜{dayCount}</h1>
      <div className="night-step">
        <div className="role-name">{def.name}の番</div>
        <p className="hint">
          全員目を閉じた状態で、{def.name}
          {roleId === 'werewolf' ? 'は目を開けて相談し、襲撃する相手を選んでください。' : ''}
          {roleId === 'seer' ? 'は目を開けて、占う相手を選んでください。' : ''}
          {roleId === 'hunter' ? 'は目を開けて、護衛する相手を選んでください。' : ''}
        </p>

        {!(roleId === 'seer' && seerResultShown) && (
          <select
            className="select"
            value={targetId}
            onChange={(e) => setTargetId(e.target.value === '' ? '' : Number(e.target.value))}
          >
            <option value="">
              {roleId === 'werewolf' ? '選ばない(見送り)' : '選ばない'}
            </option>
            {alive.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        )}

        {roleId === 'seer' && seerResultShown && (
          <div className="seer-result">
            {targetPlayer ? (
              <p>
                占い結果:「{targetPlayer.name}」さんは
                <strong>{seerIsWolf ? '人狼です' : '人狼ではありません'}</strong>
                <br />
                <span className="hint">(占い師本人にだけこっそり伝えてください)</span>
              </p>
            ) : (
              <p>誰も占いませんでした。</p>
            )}
          </div>
        )}

        <button className="btn btn-primary btn-large" onClick={handleConfirm}>
          {roleId === 'seer' && !seerResultShown ? '占う' : '次へ'}
        </button>
      </div>
    </div>
  );
}
