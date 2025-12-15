import type { GameState } from '@/types';
import { WIN_CONDITION_LOOT } from '@/lib/constants';
import { cn } from '@/lib/utils';

type GameMapProps = {
  gameState: GameState;
};

export function GameMap({ gameState }: GameMapProps) {
  const { players, guards, loot, walls, exitZone, lootCollected } = gameState;
  const isExitActive = lootCollected >= WIN_CONDITION_LOOT;

  return (
    <>
      {walls.map((wall) => (
        <div
          key={wall.id}
          className="absolute bg-secondary"
          style={{
            left: wall.position.x,
            top: wall.position.y,
            width: wall.size.x,
            height: wall.size.y,
          }}
        />
      ))}

      <div
        className={cn(
          "absolute transition-colors duration-500",
          isExitActive ? 'bg-success/50' : 'bg-destructive/30'
        )}
        style={{
          left: exitZone.position.x,
          top: exitZone.position.y,
          width: exitZone.size.x,
          height: exitZone.size.y,
        }}
      />

      {loot.map((item) =>
        !item.collected ? (
          <div
            key={item.id}
            className="absolute bg-yellow-400 border-2 border-yellow-600 rounded-sm"
            style={{
              left: item.position.x,
              top: item.position.y,
              width: item.size.x,
              height: item.size.y,
            }}
          />
        ) : null
      )}

      {players.map((player) => (
        <div
          key={player.id}
          className={cn(
            "absolute rounded-sm",
            player.playerIndex === 1 ? 'bg-blue-500 border-2 border-blue-300' : 'bg-purple-500 border-2 border-purple-300'
            )}
          style={{
            left: player.position.x,
            top: player.position.y,
            width: player.size.x,
            height: player.size.y,
          }}
        />
      ))}

      {guards.map((guard) => (
        <div key={guard.id}>
          <div
            className="absolute bg-red-600 border-2 border-red-400 rounded-full"
            style={{
              left: guard.position.x,
              top: guard.position.y,
              width: guard.size.x,
              height: guard.size.y,
            }}
          />
          <div
            className="absolute bg-destructive/30"
            style={{
              left: guard.position.x + guard.size.x / 2,
              top: guard.position.y + guard.size.y / 2,
              width: gameState.gameConfig.visionRadius,
              height: gameState.gameConfig.visionRadius * 2,
              transformOrigin: '0 50%',
              transform: `translateY(-50%) rotate(${guard.direction}rad)`,
              clipPath: 'polygon(0% 50%, 100% 0%, 100% 100%)',
            }}
          />
        </div>
      ))}
    </>
  );
}
