import type { RoleDef, RoleId } from './types';

export const ROLES: Record<RoleId, RoleDef> = {
  seer: {
    id: 'seer',
    name: '占い師',
    team: 'village',
    nightOrder: 1,
    description: '毎晩1人を占い、人狼かどうかがわかる。',
  },
  hunter: {
    id: 'hunter',
    name: '狩人',
    team: 'village',
    nightOrder: 2,
    description: '毎晩1人を人狼の襲撃から守る(自分自身は守れない)。',
  },
  werewolf: {
    id: 'werewolf',
    name: '人狼',
    team: 'werewolf',
    nightOrder: 3,
    description: '夜に村人を1人襲撃する。正体を隠して生き残れば勝利。',
  },
  medium: {
    id: 'medium',
    name: '霊媒師',
    team: 'village',
    nightOrder: null,
    description: '前日に処刑された人が人狼だったかどうかが翌朝わかる。',
  },
  villager: {
    id: 'villager',
    name: '市民',
    team: 'village',
    nightOrder: null,
    description: '特殊能力はない。話し合いと投票で人狼を見つけ出そう。',
  },
  madman: {
    id: 'madman',
    name: '狂人',
    team: 'werewolf',
    nightOrder: null,
    description: '特殊能力はない。人狼が誰かはわからないが、人狼陣営の勝利を目指す。',
  },
};

export const ROLE_ORDER: RoleId[] = ['werewolf', 'seer', 'hunter', 'medium', 'madman', 'villager'];

/** Reasonable starting compositions by player count. Moderator can still adjust freely. */
const PRESETS: Record<number, Partial<Record<RoleId, number>>> = {
  4: { werewolf: 1, seer: 1, villager: 2 },
  5: { werewolf: 1, seer: 1, hunter: 1, villager: 2 },
  6: { werewolf: 1, seer: 1, hunter: 1, medium: 1, villager: 2 },
  7: { werewolf: 2, seer: 1, hunter: 1, medium: 1, villager: 2 },
  8: { werewolf: 2, seer: 1, hunter: 1, medium: 1, madman: 1, villager: 2 },
  9: { werewolf: 2, seer: 1, hunter: 1, medium: 1, madman: 1, villager: 3 },
  10: { werewolf: 3, seer: 1, hunter: 1, medium: 1, madman: 1, villager: 3 },
  11: { werewolf: 3, seer: 1, hunter: 1, medium: 1, madman: 1, villager: 4 },
  12: { werewolf: 3, seer: 1, hunter: 1, medium: 1, madman: 2, villager: 4 },
};

export function suggestComposition(playerCount: number): Partial<Record<RoleId, number>> {
  if (PRESETS[playerCount]) return { ...PRESETS[playerCount] };

  const werewolf = Math.max(1, Math.floor(playerCount / 4));
  let remaining = playerCount - werewolf - 1; // minus the seer
  const comp: Partial<Record<RoleId, number>> = { werewolf, seer: 1 };
  if (remaining > 0 && playerCount >= 5) {
    comp.hunter = 1;
    remaining--;
  }
  if (remaining > 0 && playerCount >= 6) {
    comp.medium = 1;
    remaining--;
  }
  if (remaining > 0 && playerCount >= 8) {
    comp.madman = 1;
    remaining--;
  }
  comp.villager = Math.max(0, remaining);
  return comp;
}
