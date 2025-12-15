'use client';

import { useReducer, useCallback } from 'react';
import type { GameState, GameConfig, Vector, Player } from '@/types';
import {
  GAME_WIDTH,
  GAME_HEIGHT,
  PLAYER_SIZE,
  GUARD_SIZE,
  LOOT_SIZE,
  INITIAL_PLAYER_1_POS,
  INITIAL_PLAYER_2_POS,
  INITIAL_LOOT_POSITIONS,
  GUARD_PATROL_PATHS,
  WALLS,
  EXIT_ZONE,
  WIN_CONDITION_LOOT,
} from '@/lib/constants';
import { checkCollision, isPointInTriangle, getDistance } from '@/lib/geometry';

type GameAction =
  | { type: 'START_GAME' }
  | { type: 'RESET_GAME' }
  | { type: 'UPDATE_GAME_FRAME'; keysPressed: Set<string> };

function createInitialState(gameConfig: GameConfig): GameState {
  return {
    status: 'idle',
    players: [
      { id: 'player1', playerIndex: 1, position: { ...INITIAL_PLAYER_1_POS }, size: { ...PLAYER_SIZE } },
      { id: 'player2', playerIndex: 2, position: { ...INITIAL_PLAYER_2_POS }, size: { ...PLAYER_SIZE } },
    ],
    guards: GUARD_PATROL_PATHS.map((path, i) => ({
      id: `guard${i}`,
      position: { ...path[0] },
      size: { ...GUARD_SIZE },
      state: 'patrolling',
      direction: 0,
      patrolPath: path,
      patrolIndex: 0,
      lastKnownPlayerPosition: null,
      searchTimer: 0,
    })),
    loot: INITIAL_LOOT_POSITIONS.slice(0, gameConfig.totalLoot).map((pos, i) => ({
      id: `loot${i}`,
      position: { ...pos },
      size: { ...LOOT_SIZE },
      collected: false,
    })),
    walls: WALLS,
    exitZone: EXIT_ZONE,
    time: 0,
    lootCollected: 0,
    keysPressed: new Set(),
    gameConfig,
  };
}

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME':
      return { ...state, status: 'playing', time: 0 };
    case 'RESET_GAME':
      return createInitialState(state.gameConfig);
    case 'UPDATE_GAME_FRAME':
      return updateGame(state, action.keysPressed);
    default:
      return state;
  }
}

function updateGame(state: GameState, keysPressed: Set<string>): GameState {
  if (state.status !== 'playing') return state;

  let newState = { ...state, time: state.time + 1 / 60 };

  // 1. Update Player Positions
  newState.players = newState.players.map(p => updatePlayerPosition(p, keysPressed, newState)) as [Player, Player];
  
  // 2. Check Loot Collection
  let lootCollectedThisFrame = 0;
  const newLoot = newState.loot.map(l => {
    if (l.collected) return l;
    if (checkCollision(newState.players[0], l) || checkCollision(newState.players[1], l)) {
      lootCollectedThisFrame++;
      return { ...l, collected: true };
    }
    return l;
  });
  newState.loot = newLoot;
  newState.lootCollected += lootCollectedThisFrame;

  // 3. Update Guards
  newState.guards = newState.guards.map(g => updateGuard(g, newState.players, newState.walls, newState.gameConfig));

  // 4. Check Game Over (caught by guard)
  for (const guard of newState.guards) {
    if (checkCollision(guard, newState.players[0]) || checkCollision(guard, newState.players[1])) {
      return { ...newState, status: 'lost' };
    }
  }

  // 5. Check Win Condition
  const p1InExit = checkCollision(newState.players[0], newState.exitZone);
  const p2InExit = checkCollision(newState.players[1], newState.exitZone);
  if (newState.lootCollected >= WIN_CONDITION_LOOT && p1InExit && p2InExit) {
    return { ...newState, status: 'won' };
  }

  return newState;
}

function updatePlayerPosition(player: Player, keys: Set<string>, state: GameState): Player {
  const { playerSpeed } = state.gameConfig;
  let move: Vector = { x: 0, y: 0 };
  
  if (player.playerIndex === 1) {
    if (keys.has('w')) move.y -= 1;
    if (keys.has('s')) move.y += 1;
    if (keys.has('a')) move.x -= 1;
    if (keys.has('d')) move.x += 1;
  } else {
    if (keys.has('arrowup')) move.y -= 1;
    if (keys.has('arrowdown')) move.y += 1;
    if (keys.has('arrowleft')) move.x -= 1;
    if (keys.has('arrowright')) move.x += 1;
  }

  if (move.x === 0 && move.y === 0) return player;
  
  // Normalize for diagonal movement
  const magnitude = Math.sqrt(move.x * move.x + move.y * move.y);
  if (magnitude > 0) {
      move.x = (move.x / magnitude) * playerSpeed;
      move.y = (move.y / magnitude) * playerSpeed;
  }

  const newPosition = { ...player.position };

  // Check X-axis collision
  newPosition.x += move.x;
  const playerAfterX = { ...player, position: newPosition };
  for (const wall of state.walls) {
      if (checkCollision(playerAfterX, wall)) {
          newPosition.x = player.position.x; // Revert X
          break;
      }
  }

  // Check Y-axis collision
  newPosition.y += move.y;
  const playerAfterY = { ...player, position: newPosition };
  for (const wall of state.walls) {
      if (checkCollision(playerAfterY, wall)) {
          newPosition.y = player.position.y; // Revert Y
          break;
      }
  }

  return { ...player, position: newPosition };
}


function updateGuard(guard: any, players: Player[], walls: any[], config: GameConfig): any {
  let newGuard = { ...guard };
  const visionRadius = config.visionRadius;
  
  // Vision check
  let playerInSight: Player | null = null;
  const guardAngle = newGuard.direction;
  const v1 = newGuard.position;
  const v2 = { x: v1.x + visionRadius * Math.cos(guardAngle - Math.PI / 8), y: v1.y + visionRadius * Math.sin(guardAngle - Math.PI / 8) };
  const v3 = { x: v1.x + visionRadius * Math.cos(guardAngle + Math.PI / 8), y: v1.y + visionRadius * Math.sin(guardAngle + Math.PI / 8) };

  for (const player of players) {
      if (getDistance(v1, player.position) < visionRadius && isPointInTriangle(player.position, v1, v2, v3)) {
          playerInSight = player;
          break;
      }
  }

  // State machine
  if (playerInSight) {
    newGuard.state = 'chasing';
    newGuard.lastKnownPlayerPosition = { ...playerInSight.position };
  } else {
    if (newGuard.state === 'chasing') {
      newGuard.state = 'searching';
      newGuard.searchTimer = 180; // 3 seconds at 60fps
    }
  }

  let target: Vector | null = null;
  switch (newGuard.state) {
    case 'patrolling':
      target = newGuard.patrolPath[newGuard.patrolIndex];
      if (getDistance(newGuard.position, target) < 5) {
        newGuard.patrolIndex = (newGuard.patrolIndex + 1) % newGuard.patrolPath.length;
        target = newGuard.patrolPath[newGuard.patrolIndex];
      }
      break;
    case 'chasing':
      target = newGuard.lastKnownPlayerPosition;
      break;
    case 'searching':
      target = newGuard.lastKnownPlayerPosition;
      newGuard.searchTimer--;
      if (newGuard.searchTimer <= 0 || getDistance(newGuard.position, target) < 5) {
        newGuard.state = 'patrolling';
      }
      break;
  }
  
  // Movement
  if (target) {
    const dx = target.x - newGuard.position.x;
    const dy = target.y - newGuard.position.y;
    const angle = Math.atan2(dy, dx);
    newGuard.direction = angle;
    const moveX = Math.cos(angle) * config.guardSpeed;
    const moveY = Math.sin(angle) * config.guardSpeed;
    
    // Simple wall avoidance not implemented for guards to keep it simple
    newGuard.position.x += moveX;
    newGuard.position.y += moveY;
  }

  return newGuard;
}

export function useGameState(gameConfig: GameConfig) {
  const [state, dispatch] = useReducer(gameReducer, createInitialState(gameConfig));

  const startGame = useCallback(() => dispatch({ type: 'START_GAME' }), []);
  const resetGame = useCallback(() => dispatch({ type: 'RESET_GAME' }), []);
  const updateGameFrame = useCallback((keysPressed: Set<string>) => dispatch({ type: 'UPDATE_GAME_FRAME', keysPressed }), []);

  return { state, startGame, resetGame, updateGameFrame };
}
