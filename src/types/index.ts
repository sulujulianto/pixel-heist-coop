export type Vector = {
  x: number;
  y: number;
};

export interface GameObject {
  id: string;
  position: Vector;
  size: Vector;
}

export interface Player extends GameObject {
  playerIndex: 1 | 2;
}

export interface Guard extends GameObject {
  state: 'patrolling' | 'suspicious' | 'chasing' | 'searching';
  direction: number; // angle in radians
  patrolPath: Vector[];
  patrolIndex: number;
  lastKnownPlayerPosition: Vector | null;
  searchTimer: number;
}

export interface LootItem extends GameObject {
  collected: boolean;
}

export interface Wall extends GameObject {}

export type GameConfig = {
  guardSpeed: number;
  playerSpeed: number;
  visionRadius: number;
  totalLoot: number;
};

export type LeaderboardEntry = {
  id: string;
  teamName: string;
  durationSeconds: number;
  lootCollected: number;
  timestamp: Date;
};

export type GameState = {
  status: 'idle' | 'playing' | 'won' | 'lost';
  players: [Player, Player];
  guards: Guard[];
  loot: LootItem[];
  walls: Wall[];
  exitZone: GameObject;
  time: number;
  lootCollected: number;
  keysPressed: Set<string>;
  gameConfig: GameConfig;
};
