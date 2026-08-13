export type Team = 'village' | 'werewolf';

export type RoleId = 'werewolf' | 'villager' | 'seer' | 'medium' | 'hunter' | 'madman';

export interface RoleDef {
  id: RoleId;
  name: string;
  team: Team;
  description: string;
  /** Sort order for night action prompts. null = no night action. */
  nightOrder: number | null;
}

export interface Player {
  id: number;
  name: string;
  role: RoleId;
  alive: boolean;
}

export type Phase =
  | 'setup'
  | 'reveal'
  | 'night'
  | 'morning'
  | 'day'
  | 'vote'
  | 'result';

export interface GameState {
  players: Player[];
  dayCount: number;
  phase: Phase;
  /** Player executed by vote the previous day (for the medium's report). */
  lastExecuted: Player | null;
  /** Player killed by werewolves last night (null if nobody died). */
  lastKilled: Player | null;
  winner: Team | null;
}
