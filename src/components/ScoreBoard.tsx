import React from "react";
import { Trophy, Star } from "lucide-react";

interface ScoreBoardProps {
  score: number;
  highScore: number;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({ score, highScore }) => {
  return (
    <div className="flex gap-4 justify-center items-center flex-wrap">
      {/* Score */}
      <div className="bg-gradient-to-br from-green-500 to-green-600 text-white px-4 py-3 rounded-xl shadow-lg flex items-center justify-between gap-3 w-[170px] flex-shrink-0">
        <Star className="w-5 h-5" fill="currentColor" />
        <div className="text-right">
          <div className="text-[11px] font-medium opacity-90 uppercase tracking-wide">
            Score
          </div>
          <div className="text-2xl font-bold leading-none">{score}</div>
        </div>
      </div>

      {/* Best */}
      <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-white px-4 py-3 rounded-xl shadow-lg flex items-center justify-between gap-3 w-[170px] flex-shrink-0">
        <Trophy className="w-5 h-5" fill="currentColor" />
        <div className="text-right">
          <div className="text-[11px] font-medium opacity-90 uppercase tracking-wide">
            Best
          </div>
          <div className="text-2xl font-bold leading-none">{highScore}</div>
        </div>
      </div>
    </div>
  );
};
