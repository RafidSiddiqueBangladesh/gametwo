import { create } from 'zustand';

export type Lane = -1 | 0 | 1;
export type GameState = 'menu' | 'playing' | 'gameOver';

interface Obstacle {
  id: string;
  lane: Lane;
  z: number;
}

interface GameStore {
  gameState: GameState;
  score: number;
  highScore: number;
  speed: number;
  lane: Lane;
  isJumping: boolean;
  obstacles: Obstacle[];
  distance: number;
  
  // Actions
  startGame: () => void;
  endGame: () => void;
  resetGame: () => void;
  setLane: (lane: Lane) => void;
  jump: () => void;
  endJump: () => void;
  updateScore: (delta: number) => void;
  updateSpeed: (speed: number) => void;
  addObstacle: (obstacle: Obstacle) => void;
  removeObstacle: (id: string) => void;
  updateDistance: (delta: number) => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  gameState: 'menu',
  score: 0,
  highScore: 0,
  speed: 15,
  lane: 0,
  isJumping: false,
  obstacles: [],
  distance: 0,

  startGame: () => set({ 
    gameState: 'playing', 
    score: 0, 
    speed: 15, 
    lane: 0, 
    isJumping: false,
    obstacles: [],
    distance: 0 
  }),

  endGame: () => {
    const currentScore = get().score;
    const currentHigh = get().highScore;
    set({ 
      gameState: 'gameOver',
      highScore: Math.max(currentScore, currentHigh)
    });
  },

  resetGame: () => set({ 
    gameState: 'menu', 
    score: 0, 
    speed: 15, 
    lane: 0, 
    isJumping: false,
    obstacles: [],
    distance: 0 
  }),

  setLane: (lane) => set({ lane }),

  jump: () => set({ isJumping: true }),
  
  endJump: () => set({ isJumping: false }),

  updateScore: (delta) => set((state) => ({ 
    score: Math.floor(state.score + delta) 
  })),

  updateSpeed: (speed) => set({ speed }),

  addObstacle: (obstacle) => set((state) => ({ 
    obstacles: [...state.obstacles, obstacle] 
  })),

  removeObstacle: (id) => set((state) => ({ 
    obstacles: state.obstacles.filter((o) => o.id !== id) 
  })),

  updateDistance: (delta) => set((state) => ({ 
    distance: state.distance + delta 
  })),
}));
