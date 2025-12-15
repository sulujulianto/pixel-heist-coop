import { db } from './firebase';
import { doc, getDoc } from 'firebase/firestore';
import type { GameConfig } from '@/types';

const DEFAULT_GAME_CONFIG: GameConfig = {
  playerSpeed: 2.5,
  guardSpeed: 1,
  visionRadius: 150,
  totalLoot: 5,
};

export async function getGameConfig(): Promise<GameConfig> {
  try {
    const configRef = doc(db, 'GameConfig', 'main');
    const configSnap = await getDoc(configRef);

    if (configSnap.exists()) {
      console.log("Fetched game config from Firestore.");
      return configSnap.data() as GameConfig;
    } else {
      console.log("No game config in Firestore. Using default settings.");
      return DEFAULT_GAME_CONFIG;
    }
  } catch (error) {
    console.error("Error fetching game config:", error);
    return DEFAULT_GAME_CONFIG;
  }
}
