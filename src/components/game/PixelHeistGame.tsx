'use client';

import { useEffect, useRef } from 'react';
import type { GameConfig } from '@/types';
import { useKeyboardInput } from '@/hooks/use-keyboard-input';
import { useGameState } from '@/hooks/use-game-state';

import { GameMap } from './GameMap';
import { HUD } from './HUD';
import { StartModal } from './modals/StartModal';
import { GameOverModal } from './modals/GameOverModal';
import { WinModal } from './modals/WinModal';
import { GAME_WIDTH, GAME_HEIGHT } from '@/lib/constants';

type PixelHeistGameProps = {
  gameConfig: GameConfig;
};

export default function PixelHeistGame({ gameConfig }: PixelHeistGameProps) {
  const { state, startGame, resetGame, updateGameFrame } = useGameState(gameConfig);
  const keysPressed = useKeyboardInput();
  const gameLoopRef = useRef<number>();

  useEffect(() => {
    const loop = () => {
      updateGameFrame(keysPressed);
      gameLoopRef.current = requestAnimationFrame(loop);
    };

    if (state.status === 'playing') {
      gameLoopRef.current = requestAnimationFrame(loop);
    }

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [state.status, keysPressed, updateGameFrame]);

  return (
    <div className="flex flex-col items-center justify-center">
      <div
        className="relative bg-background border-2 border-primary rounded-lg shadow-2xl shadow-primary/20 overflow-hidden"
        style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
      >
        <HUD
          lootCollected={state.lootCollected}
          totalLoot={state.gameConfig.totalLoot}
          time={state.time}
        />
        <GameMap gameState={state} />

        <StartModal isOpen={state.status === 'idle'} onStart={startGame} />
        <GameOverModal isOpen={state.status === 'lost'} onRestart={resetGame} />
        <WinModal
          isOpen={state.status === 'won'}
          onRestart={resetGame}
          time={state.time}
          lootCollected={state.lootCollected}
        />
      </div>
       <div className="text-muted-foreground text-sm mt-4 text-center w-full max-w-lg">
        <p><span className="font-bold text-foreground">Player 1:</span> WASD to move. <span className="font-bold text-foreground">Player 2:</span> Arrow keys to move.</p>
        <p>Collect at least 3 loot items and get both players to the green exit zone!</p>
      </div>
    </div>
  );
}
