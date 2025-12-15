'use server';

import { z } from 'zod';
import { db } from '@/lib/firebase';
import {
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  getDocs,
  Timestamp,
} from 'firebase/firestore';
import { revalidatePath } from 'next/cache';
import type { LeaderboardEntry } from '@/types';

const LEADERBOARD_COLLECTION = 'leaderboard';

const scoreSchema = z.object({
  teamName: z.string().min(2, 'Team name must be at least 2 characters').max(20),
  durationSeconds: z.number().positive(),
  lootCollected: z.number().int().positive(),
});

export async function submitScore(
  _prevState: any,
  formData: FormData
) {
  const validatedFields = scoreSchema.safeParse({
    teamName: formData.get('teamName'),
    durationSeconds: Number(formData.get('durationSeconds')),
    lootCollected: Number(formData.get('lootCollected')),
  });

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.flatten().fieldErrors.teamName?.[0] || 'Invalid data.',
      error: true,
    };
  }
  
  const { teamName, durationSeconds, lootCollected } = validatedFields.data;

  try {
    await addDoc(collection(db, LEADERBOARD_COLLECTION), {
      teamName,
      durationSeconds,
      lootCollected,
      timestamp: Timestamp.now(),
    });
    
    revalidatePath('/');
    return { message: 'Score submitted!', error: false };
  } catch (e) {
    console.error('Error adding document: ', e);
    return { message: 'Failed to submit score.', error: true };
  }
}

export async function getLeaderboard(): Promise<LeaderboardEntry[]> {
  try {
    const q = query(
      collection(db, LEADERBOARD_COLLECTION),
      orderBy('durationSeconds', 'asc'),
      limit(5)
    );
    const querySnapshot = await getDocs(q);
    const leaderboard: LeaderboardEntry[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      leaderboard.push({
        id: doc.id,
        teamName: data.teamName,
        durationSeconds: data.durationSeconds,
        lootCollected: data.lootCollected,
        timestamp: (data.timestamp as Timestamp).toDate(),
      });
    });
    return leaderboard;
  } catch (e) {
    console.error('Error fetching leaderboard: ', e);
    return [];
  }
}
