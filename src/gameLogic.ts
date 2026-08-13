import { ROLES } from './roles';
import type { Player, RoleId, Team } from './types';

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function assignRoles(
  names: string[],
  composition: Partial<Record<RoleId, number>>,
): Player[] {
  const roleIds: RoleId[] = [];
  (Object.entries(composition) as [RoleId, number][]).forEach(([id, count]) => {
    for (let i = 0; i < count; i++) roleIds.push(id);
  });
  const shuffledRoles = shuffle(roleIds);
  return names.map((name, i) => ({
    id: i,
    name,
    role: shuffledRoles[i],
    alive: true,
  }));
}

/**
 * Village wins once no werewolves remain; werewolves win once they equal or
 * outnumber every other living player (the madman doesn't fight, so it counts
 * against the werewolves here even though it shares their win condition).
 */
export function checkWinner(players: Player[]): Team | null {
  const alive = players.filter((p) => p.alive);
  const wolves = alive.filter((p) => p.role === 'werewolf');
  const others = alive.filter((p) => p.role !== 'werewolf');
  if (wolves.length === 0) return 'village';
  if (wolves.length >= others.length) return 'werewolf';
  return null;
}

export function compositionTotal(composition: Partial<Record<RoleId, number>>): number {
  return Object.values(composition).reduce((sum, n) => sum + (n ?? 0), 0);
}

export function roleName(id: RoleId): string {
  return ROLES[id].name;
}
