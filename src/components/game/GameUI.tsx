import { useGameStore } from '@/store/gameStore';
import { Play, RotateCcw, Trophy, Gamepad2 } from 'lucide-react';

export function GameUI() {
  const { gameState, score, highScore, startGame, resetGame } = useGameStore();

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Score display - always visible during play */}
      {gameState === 'playing' && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 pointer-events-none">
          <div className="game-panel px-8 py-4 rounded-2xl">
            <div className="text-center">
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Score</p>
              <p className="text-4xl font-black text-gradient-score">{score}</p>
            </div>
          </div>
        </div>
      )}

      {/* High score badge */}
      {gameState === 'playing' && highScore > 0 && (
        <div className="absolute top-6 right-6 pointer-events-none">
          <div className="game-panel px-4 py-2 rounded-xl flex items-center gap-2">
            <Trophy className="w-4 h-4 text-warning" />
            <span className="font-bold text-foreground">{highScore}</span>
          </div>
        </div>
      )}

      {/* Controls hint */}
      {gameState === 'playing' && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none">
          <div className="game-panel px-6 py-3 rounded-xl">
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <kbd className="px-2 py-1 bg-muted rounded font-mono text-xs">←</kbd>
                <kbd className="px-2 py-1 bg-muted rounded font-mono text-xs">→</kbd>
                <span>Move</span>
              </span>
              <span className="flex items-center gap-2">
                <kbd className="px-2 py-1 bg-muted rounded font-mono text-xs">Space</kbd>
                <span>Jump</span>
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Menu screen */}
      {gameState === 'menu' && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-auto">
          <div className="game-panel p-10 rounded-3xl text-center animate-scale-up max-w-md mx-4">
            <div className="mb-6">
              <div className="w-20 h-20 mx-auto mb-4 bg-primary rounded-2xl flex items-center justify-center shadow-game-button">
                <Gamepad2 className="w-10 h-10 text-primary-foreground" />
              </div>
              <h1 className="text-4xl font-black text-foreground mb-2">Endless Runner</h1>
              <p className="text-muted-foreground">Dodge obstacles, run as far as you can!</p>
            </div>

            {highScore > 0 && (
              <div className="mb-6 p-4 bg-muted/50 rounded-xl">
                <div className="flex items-center justify-center gap-2">
                  <Trophy className="w-5 h-5 text-warning" />
                  <span className="text-sm text-muted-foreground">Best Score:</span>
                  <span className="text-xl font-bold text-gradient-score">{highScore}</span>
                </div>
              </div>
            )}

            <button
              onClick={startGame}
              className="w-full py-4 px-8 bg-primary text-primary-foreground rounded-2xl font-bold text-lg
                       shadow-game-button hover:scale-105 active:scale-95 transition-transform
                       flex items-center justify-center gap-3"
            >
              <Play className="w-6 h-6" />
              Start Game
            </button>

            <div className="mt-6 text-sm text-muted-foreground">
              <p>Use arrow keys or WASD to move</p>
              <p>Press Space to jump</p>
            </div>
          </div>
        </div>
      )}

      {/* Game over screen */}
      {gameState === 'gameOver' && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-auto bg-foreground/20 backdrop-blur-sm">
          <div className="game-panel p-10 rounded-3xl text-center animate-bounce-in max-w-md mx-4">
            <div className="mb-6">
              <h2 className="text-4xl font-black text-destructive mb-2">Game Over!</h2>
              <p className="text-muted-foreground">You crashed into an obstacle</p>
            </div>

            <div className="mb-6 p-6 bg-muted/50 rounded-2xl">
              <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Final Score</p>
              <p className="text-5xl font-black text-gradient-score mb-4">{score}</p>
              
              {score >= highScore && score > 0 && (
                <div className="flex items-center justify-center gap-2 text-warning">
                  <Trophy className="w-5 h-5" />
                  <span className="font-bold">New High Score!</span>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={startGame}
                className="w-full py-4 px-8 bg-primary text-primary-foreground rounded-2xl font-bold text-lg
                         shadow-game-button hover:scale-105 active:scale-95 transition-transform
                         flex items-center justify-center gap-3"
              >
                <Play className="w-6 h-6" />
                Play Again
              </button>
              
              <button
                onClick={resetGame}
                className="w-full py-3 px-6 bg-muted text-foreground rounded-xl font-semibold
                         hover:bg-muted/80 transition-colors flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-5 h-5" />
                Main Menu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
