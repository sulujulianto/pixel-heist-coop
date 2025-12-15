import { getGameConfig } from '@/lib/game-settings';
import { getLeaderboard } from '@/app/actions';
import PixelHeistGame from '@/components/game/PixelHeistGame';
import { Leaderboard } from '@/components/game/Leaderboard';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const gameConfig = await getGameConfig();
  const leaderboard = await getLeaderboard();

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 lg:p-8">
      <div className="flex w-full max-w-7xl flex-col lg:flex-row gap-8">
        <div className="flex-grow">
          <PixelHeistGame gameConfig={gameConfig} />
        </div>
        <div className="w-full lg:w-80 xl:w-96 flex-shrink-0">
          <Leaderboard initialLeaderboard={leaderboard} />
        </div>
      </div>
    </main>
  );
}
