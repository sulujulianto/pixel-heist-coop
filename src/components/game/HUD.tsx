type HUDProps = {
  lootCollected: number;
  totalLoot: number;
  time: number;
};

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function HUD({ lootCollected, totalLoot, time }: HUDProps) {
  return (
    <div className="absolute top-0 left-0 right-0 z-10 flex justify-between items-center p-4 bg-black/30 backdrop-blur-sm text-foreground font-headline text-lg">
      <div>
        Loot: {lootCollected}/{totalLoot}
      </div>
      <div>Time: {formatTime(time)}</div>
    </div>
  );
}
