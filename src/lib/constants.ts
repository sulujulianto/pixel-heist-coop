import type { Wall, Vector, GameObject } from '@/types';

export const GAME_WIDTH = 800;
export const GAME_HEIGHT = 600;

export const PLAYER_SIZE: Vector = { x: 20, y: 20 };
export const GUARD_SIZE: Vector = { x: 20, y: 20 };
export const LOOT_SIZE: Vector = { x: 15, y: 15 };

export const INITIAL_PLAYER_1_POS: Vector = { x: 50, y: GAME_HEIGHT / 2 };
export const INITIAL_PLAYER_2_POS: Vector = { x: 50, y: GAME_HEIGHT / 2 + 30 };

export const EXIT_ZONE: GameObject = {
  id: 'exit',
  position: { x: GAME_WIDTH - 50, y: GAME_HEIGHT / 2 - 50 },
  size: { x: 10, y: 100 },
};

export const WALLS: Wall[] = [
  // Outer boundaries
  { id: 'wall-top', position: { x: 0, y: -10 }, size: { x: GAME_WIDTH, y: 10 } },
  { id: 'wall-bottom', position: { x: 0, y: GAME_HEIGHT }, size: { x: GAME_WIDTH, y: 10 } },
  { id: 'wall-left', position: { x: -10, y: 0 }, size: { x: 10, y: GAME_HEIGHT } },
  { id: 'wall-right', position: { x: GAME_WIDTH, y: 0 }, size: { x: 10, y: GAME_HEIGHT } },

  // Internal walls
  { id: 'wall-1', position: { x: 150, y: 0 }, size: { x: 20, y: 200 } },
  { id: 'wall-2', position: { x: 150, y: 300 }, size: { x: 20, y: 300 } },
  { id: 'wall-3', position: { x: 300, y: 150 }, size: { x: 200, y: 20 } },
  { id: 'wall-4', position: { x: 400, y: 350 }, size: { x: 20, y: 250 } },
  { id: 'wall-5', position: { x: 550, y: 0 }, size: { x: 20, y: 400 } },
  { id: 'wall-6', position: { x: 550, y: 400 }, size: { x: 150, y: 20 } },
];

export const INITIAL_LOOT_POSITIONS: Vector[] = [
  { x: 100, y: 50 },
  { x: 250, y: 250 },
  { x: 450, y: 100 },
  { x: 650, y: 500 },
  { x: 750, y: 50 },
];

export const GUARD_PATROL_PATHS: Vector[][] = [
  [
    { x: 220, y: 100 },
    { x: 450, y: 100 },
    { x: 450, y: 300 },
    { x: 220, y: 300 },
  ],
  [
    { x: 600, y: 100 },
    { x: 750, y: 250 },
    { x: 600, y: 450 },
  ],
];

export const WIN_CONDITION_LOOT = 3;
