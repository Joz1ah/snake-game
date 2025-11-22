import React from "react";
import { RotateCcw, Trophy, Star } from "lucide-react";

interface GameOverProps {
  score: number;
  highScore: number;
  onRestart: () => void;
}

export const GameOver: React.FC<GameOverProps> = ({
  score,
  highScore,
  onRestart,
}) => {
  const isNewHighScore = score === highScore && score > 0;

  return (
    <div className="absolute inset-0 bg-gradient-to-br from-red-900/95 via-orange-900/95 to-red-900/95 backdrop-blur-sm flex items-center justify-center z-10 rounded-2xl">
      <div className="text-center px-6 py-8 space-y-6">
        {/* Title */}
        <div className="space-y-2">
          <h2 className="text-5xl font-bold text-white drop-shadow-lg">
            Game Over
          </h2>
          <p className="text-orange-200 text-lg">Better luck next time!</p>
        </div>

        {/* Score Display */}
        <div className="space-y-4">
          <div className="bg-orange-800/50 backdrop-blur px-8 py-6 rounded-xl">
            <div className="flex items-center justify-center gap-2 text-white mb-2">
              <Star className="w-6 h-6 text-yellow-400" fill="currentColor" />
              <span className="text-lg font-medium">Your Score</span>
            </div>
            <div className="text-5xl font-bold text-yellow-300">{score}</div>
          </div>

          {isNewHighScore ? (
            <div className="bg-yellow-500/20 backdrop-blur px-6 py-4 rounded-xl border-2 border-yellow-400 animate-pulse">
              <div className="flex items-center justify-center gap-2 text-yellow-300">
                <Trophy className="w-6 h-6" fill="currentColor" />
                <span className="text-xl font-bold">New High Score! 🎉</span>
              </div>
            </div>
          ) : (
            <div className="bg-orange-800/30 backdrop-blur px-6 py-3 rounded-xl">
              <div className="flex items-center justify-center gap-2 text-orange-200">
                <Trophy
                  className="w-5 h-5 text-yellow-400"
                  fill="currentColor"
                />
                <span className="font-medium">High Score:</span>
                <span className="text-xl font-bold text-yellow-300">
                  {highScore}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Restart Button */}
        <button
          onClick={onRestart}
          className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-10 py-4 rounded-full text-xl font-bold shadow-2xl transform hover:scale-105 transition-all flex items-center gap-3 mx-auto group"
        >
          <RotateCcw className="w-6 h-6 group-hover:rotate-180 transition-transform duration-500" />
          Play Again
        </button>

        <p className="text-orange-200 text-sm mt-4">
          Press Space or Enter to restart
        </p>
      </div>
    </div>
  );
};
