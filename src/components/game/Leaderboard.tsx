'use client';
import type { LeaderboardEntry } from '@/types';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

type LeaderboardProps = {
  initialLeaderboard: LeaderboardEntry[];
};

function formatTime(seconds: number) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

export function Leaderboard({ initialLeaderboard }: LeaderboardProps) {
  return (
    <Card className="bg-card/50 backdrop-blur-lg border-primary/20">
      <CardHeader>
        <CardTitle className="font-headline text-accent">Top 5 Teams</CardTitle>
      </CardHeader>
      <CardContent>
        {initialLeaderboard.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Team</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {initialLeaderboard.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell className="font-medium">{entry.teamName}</TableCell>
                  <TableCell className="text-right">
                    {formatTime(entry.durationSeconds)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <p className="text-muted-foreground text-center py-4">
            No scores yet. Be the first!
          </p>
        )}
      </CardContent>
    </Card>
  );
}
