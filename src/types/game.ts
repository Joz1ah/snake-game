export type Position = {
  x: number;
  y: number;
};

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export type GameState = 'MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER' | 'DYING';

export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';

export type GameMode = 'CLASSIC' | 'NO_WALLS' | 'EXTREME' | 'IMPOSSIBLE';

export type FoodType = 'NORMAL' | 'BONUS' | 'BAD';

export type SnakeSkin = 'GREEN' | 'ORANGE' | 'BROWN';

export interface Food {
  position: Position;
  type: FoodType;
  timer?: number; // For bonus food
}

export const GRID_SIZE = 20;

export const DIFFICULTY_SPEEDS: Record<Difficulty, number> = {
  EASY: 150,
  MEDIUM: 100,
  HARD: 60,
};

export const GAME_MODE_INFO: Record<GameMode, { name: string; description: string; emoji: string }> = {
  CLASSIC: {
    name: 'Classic',
    description: 'Traditional snake game with walls',
    emoji: '🎮',
  },
  NO_WALLS: {
    name: 'No Walls',
    description: 'Pass through walls and appear on the other side',
    emoji: '🌀',
  },
  EXTREME: {
    name: 'Extreme',
    description: 'Speed increases as you eat more food',
    emoji: '⚡',
  },
  IMPOSSIBLE: {
    name: 'Impossible',
    description: 'Bad food appears - avoid it or die!',
    emoji: '💀',
  },
};
