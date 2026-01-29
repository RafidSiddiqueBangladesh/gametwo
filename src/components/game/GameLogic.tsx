import { useEffect, useRef } from 'react';
import { useGameStore, Lane } from '@/store/gameStore';

const BASE_SPEED = 15;
const MAX_SPEED = 40;
const SPEED_INCREASE_RATE = 0.5;

export function GameLogic() {
  const { 
    gameState, 
    setLane, 
    lane, 
    jump, 
    isJumping,
    updateScore,
    updateSpeed,
    speed,
    updateDistance 
  } = useGameStore();
  
  const animationFrameRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);

  // Handle keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState !== 'playing') return;

      switch (e.code) {
        case 'ArrowLeft':
        case 'KeyA':
          if (lane > -1) {
            setLane((lane - 1) as Lane);
          }
          break;
        case 'ArrowRight':
        case 'KeyD':
          if (lane < 1) {
            setLane((lane + 1) as Lane);
          }
          break;
        case 'Space':
        case 'ArrowUp':
        case 'KeyW':
          if (!isJumping) {
            jump();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, lane, isJumping, setLane, jump]);

  // Game loop for score and speed
  useEffect(() => {
    if (gameState !== 'playing') {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      return;
    }

    const gameLoop = (timestamp: number) => {
      if (!lastTimeRef.current) {
        lastTimeRef.current = timestamp;
      }

      const delta = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      // Update score based on distance
      updateScore(speed * delta);
      
      // Update distance
      updateDistance(speed * delta);

      // Gradually increase speed
      if (speed < MAX_SPEED) {
        updateSpeed(Math.min(speed + delta * SPEED_INCREASE_RATE, MAX_SPEED));
      }

      animationFrameRef.current = requestAnimationFrame(gameLoop);
    };

    lastTimeRef.current = 0;
    animationFrameRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [gameState, speed, updateScore, updateSpeed, updateDistance]);

  return null;
}
